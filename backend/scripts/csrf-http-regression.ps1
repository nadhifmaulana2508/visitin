$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Net.Http

$backendRoot = Split-Path -Parent $PSScriptRoot
$phpCommand = Get-Command php -ErrorAction Stop
$phpExecutable = $phpCommand.Source
$frontendOrigin = 'http://localhost:5173'
$frontendHost = ([Uri] $frontendOrigin).Authority
$temporaryRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$workRoot = Join-Path $temporaryRoot ("visitin-csrf-regression-{0}" -f [Guid]::NewGuid().ToString('N'))
$serverProcess = $null
$serverPort = $null
$httpClient = $null
$httpHandler = $null
$failed = $false
$originalEnvironment = @{}
$environmentNames = @(
    'APP_ENV', 'APP_DEBUG', 'APP_KEY', 'APP_URL', 'DB_CONNECTION', 'DB_DATABASE', 'DB_URL',
    'DB_FOREIGN_KEYS', 'BCRYPT_ROUNDS', 'CACHE_STORE', 'SESSION_DRIVER', 'SESSION_COOKIE',
    'SESSION_SECURE_COOKIE', 'SESSION_HTTP_ONLY', 'SESSION_SAME_SITE', 'SESSION_DOMAIN',
    'SESSION_LIFETIME', 'FRONTEND_ORIGIN', 'SANCTUM_STATEFUL_DOMAINS', 'LOG_CHANNEL', 'LOG_LEVEL'
)

foreach ($name in $environmentNames) {
    $originalEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
}

function Set-ProcessEnvironment([string] $Name, [string] $Value) {
    Set-Item -Path "Env:$Name" -Value $Value
}

function New-ApiRequest(
    [string] $Method,
    [string] $Url,
    [AllowNull()][string] $XsrfToken = $null,
    [AllowNull()][string] $Body = $null
) {
    $request = [System.Net.Http.HttpRequestMessage]::new(
        [System.Net.Http.HttpMethod]::new($Method),
        [Uri] $Url
    )
    $request.Headers.Accept.ParseAdd('application/json')
    $request.Headers.TryAddWithoutValidation('Origin', $frontendOrigin) | Out-Null
    $request.Headers.TryAddWithoutValidation('Referer', "$frontendOrigin/") | Out-Null

    if ($null -ne $XsrfToken) {
        $request.Headers.TryAddWithoutValidation('X-XSRF-TOKEN', $XsrfToken) | Out-Null
    }

    if ($PSBoundParameters.ContainsKey('Body') -and $null -ne $Body) {
        $request.Content = [System.Net.Http.StringContent]::new(
            $Body,
            [Text.Encoding]::UTF8,
            'application/json'
        )
    }

    return $request
}

try {
    New-Item -ItemType Directory -Path $workRoot | Out-Null
    $databasePath = Join-Path $workRoot 'visitin.sqlite'
    New-Item -ItemType File -Path $databasePath | Out-Null

    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 0)
    $listener.Start()
    $port = ([Net.IPEndPoint] $listener.LocalEndpoint).Port
    $listener.Stop()

    $serverPort = $port
    $apiOrigin = "http://127.0.0.1:$port"
    Set-ProcessEnvironment 'APP_ENV' 'local'
    Set-ProcessEnvironment 'APP_DEBUG' 'false'
    Set-ProcessEnvironment 'APP_URL' $apiOrigin
    Set-ProcessEnvironment 'DB_CONNECTION' 'sqlite'
    Set-ProcessEnvironment 'DB_DATABASE' $databasePath
    Set-ProcessEnvironment 'DB_URL' ''
    Set-ProcessEnvironment 'DB_FOREIGN_KEYS' 'true'
    Set-ProcessEnvironment 'BCRYPT_ROUNDS' '4'
    Set-ProcessEnvironment 'CACHE_STORE' 'array'
    Set-ProcessEnvironment 'SESSION_DRIVER' 'database'
    Set-ProcessEnvironment 'SESSION_COOKIE' 'visitin_session'
    Set-ProcessEnvironment 'SESSION_SECURE_COOKIE' 'false'
    Set-ProcessEnvironment 'SESSION_HTTP_ONLY' 'true'
    Set-ProcessEnvironment 'SESSION_SAME_SITE' 'lax'
    Set-ProcessEnvironment 'SESSION_DOMAIN' ''
    Set-ProcessEnvironment 'SESSION_LIFETIME' '120'
    Set-ProcessEnvironment 'FRONTEND_ORIGIN' $frontendOrigin
    Set-ProcessEnvironment 'SANCTUM_STATEFUL_DOMAINS' "$frontendHost,127.0.0.1:$port"
    Set-ProcessEnvironment 'LOG_CHANNEL' 'stderr'
    Set-ProcessEnvironment 'LOG_LEVEL' 'warning'

    $keyBytes = New-Object byte[] 32
    $random = [Security.Cryptography.RandomNumberGenerator]::Create()
    $random.GetBytes($keyBytes)
    $random.Dispose()
    Set-ProcessEnvironment 'APP_KEY' ("base64:{0}" -f [Convert]::ToBase64String($keyBytes))

    Push-Location $backendRoot
    try {
        if (Test-Path -LiteralPath (Join-Path $backendRoot 'bootstrap/cache/config.php')) {
            throw 'A cached Laravel config is present. Run `php artisan config:clear` in backend, then rerun this script.'
        }

        & $phpExecutable artisan migrate --force --no-interaction
        if ($LASTEXITCODE -ne 0) { throw 'Isolated SQLite migrations failed.' }

        & $phpExecutable artisan db:seed --force --no-interaction
        if ($LASTEXITCODE -ne 0) { throw 'Synthetic fixture seeding failed.' }

        $serverProcess = Start-Process -FilePath $phpExecutable `
            -ArgumentList @('-S', "127.0.0.1:$port", '-t', 'public', 'public/index.php') `
            -WorkingDirectory $backendRoot `
            -PassThru `
            -WindowStyle Hidden `
            -RedirectStandardOutput (Join-Path $workRoot 'server.out.log') `
            -RedirectStandardError (Join-Path $workRoot 'server.err.log')

        $httpHandler = [System.Net.Http.HttpClientHandler]::new()
        $httpHandler.CookieContainer = [System.Net.CookieContainer]::new()
        $httpClient = [System.Net.Http.HttpClient]::new($httpHandler)

        $serverReady = $false
        for ($attempt = 0; $attempt -lt 40; $attempt++) {
            if ($serverProcess.HasExited) {
                throw 'Local PHP HTTP server stopped during startup.'
            }

            try {
                $healthResponse = $httpClient.GetAsync("$apiOrigin/up").GetAwaiter().GetResult()
                if ([int] $healthResponse.StatusCode -eq 200) {
                    $serverReady = $true
                    $healthResponse.Dispose()
                    break
                }
                $healthResponse.Dispose()
            }
            catch {
                Start-Sleep -Milliseconds 250
            }
        }

        if (-not $serverReady) { throw 'Local PHP HTTP server did not become ready.' }

        $csrfRequest = New-ApiRequest -Method 'GET' -Url "$apiOrigin/sanctum/csrf-cookie"
        $csrfResponse = $httpClient.SendAsync($csrfRequest).GetAwaiter().GetResult()
        $csrfStatus = [int] $csrfResponse.StatusCode
        $csrfRequest.Dispose()
        $csrfResponse.Dispose()
        if ($csrfStatus -ne 204) { throw "Expected CSRF-cookie HTTP 204, received $csrfStatus." }

        $cookies = $httpHandler.CookieContainer.GetCookies([Uri] $apiOrigin)
        $cookie = $cookies['XSRF-TOKEN']
        if ($null -eq $cookie) { throw 'CSRF endpoint did not set the XSRF-TOKEN cookie.' }

        $body = '{"user_id":"synthetic-ao-kredit"}'
        $invalidRequest = New-ApiRequest `
            -Method 'POST' `
            -Url "$apiOrigin/api/v1/auth/dummy-login" `
            -XsrfToken 'invalid-csrf-token' `
            -Body $body
        $invalidResponse = $httpClient.SendAsync($invalidRequest).GetAwaiter().GetResult()
        $invalidStatus = [int] $invalidResponse.StatusCode
        $invalidRequest.Dispose()
        $invalidResponse.Dispose()
        if ($invalidStatus -ne 419) { throw "Expected invalid CSRF token to return HTTP 419, received $invalidStatus." }

        $validXsrfToken = [Uri]::UnescapeDataString($cookie.Value)
        $validRequest = New-ApiRequest `
            -Method 'POST' `
            -Url "$apiOrigin/api/v1/auth/dummy-login" `
            -XsrfToken $validXsrfToken `
            -Body $body
        $validResponse = $httpClient.SendAsync($validRequest).GetAwaiter().GetResult()
        $validStatus = [int] $validResponse.StatusCode
        $validBody = $validResponse.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        $validRequest.Dispose()
        $validResponse.Dispose()
        if ($validStatus -ne 200) { throw "Expected valid CSRF login to return HTTP 200, received $validStatus." }

        $login = $validBody | ConvertFrom-Json
        if ($login.data.id -ne 'synthetic-ao-kredit') {
            throw 'Valid CSRF login returned an unexpected synthetic user.'
        }

        $meRequest = New-ApiRequest -Method 'GET' -Url "$apiOrigin/api/v1/auth/me"
        $meResponse = $httpClient.SendAsync($meRequest).GetAwaiter().GetResult()
        $meStatus = [int] $meResponse.StatusCode
        $meBody = $meResponse.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        $meRequest.Dispose()
        $meResponse.Dispose()
        if ($meStatus -ne 200 -or ($meBody | ConvertFrom-Json).data.id -ne 'synthetic-ao-kredit') {
            throw 'Authenticated /auth/me request did not retain the valid login session.'
        }

        Write-Output 'CSRF invalid token: HTTP 419 (expected)'
        Write-Output 'CSRF valid dummy login: HTTP 200 (synthetic-ao-kredit)'
        Write-Output 'Authenticated /auth/me: HTTP 200'
        Write-Output 'HTTP CSRF regression passed with APP_ENV=local and stateful CSRF middleware active.'
    }
    finally {
        Pop-Location
    }
}
catch {
    $failed = $true
    throw
}
finally {
    if ($null -ne $httpClient) { $httpClient.Dispose() }
    if ($null -ne $httpHandler) { $httpHandler.Dispose() }

    if ($null -ne $serverPort) {
        $serverPattern = [regex]::Escape("-S 127.0.0.1:$serverPort -t public public/index.php")
        $serverProcesses = Get-CimInstance Win32_Process -Filter "Name = 'php.exe'" |
            Where-Object { $_.CommandLine -match $serverPattern }

        foreach ($process in $serverProcesses) {
            Stop-Process -Id $process.ProcessId -Force -ErrorAction SilentlyContinue
        }
    }

    if ($null -ne $serverProcess) {
        if (-not $serverProcess.HasExited) {
            $serverProcess.Kill()
            if (-not $serverProcess.WaitForExit(5000)) {
                throw 'Local PHP HTTP server did not stop within five seconds.'
            }
        }
        $serverProcess.Dispose()
    }

    if ($null -ne $serverPort) {
        for ($attempt = 0; $attempt -lt 20; $attempt++) {
            $remainingServers = Get-CimInstance Win32_Process -Filter "Name = 'php.exe'" |
                Where-Object { $_.CommandLine -match $serverPattern }
            if ($null -eq $remainingServers) { break }
            Start-Sleep -Milliseconds 100
        }

        if ($null -ne $remainingServers) {
            throw 'Local PHP HTTP server process remains after cleanup.'
        }
    }

    foreach ($name in $environmentNames) {
        $oldValue = $originalEnvironment[$name]
        if ($null -eq $oldValue) {
            Remove-Item -Path "Env:$name" -ErrorAction SilentlyContinue
        }
        else {
            Set-Item -Path "Env:$name" -Value $oldValue
        }
    }

    if ($null -ne $workRoot -and (Test-Path -LiteralPath $workRoot)) {
        $resolvedTemporaryRoot = [IO.Path]::GetFullPath($temporaryRoot).TrimEnd('\', '/') + [IO.Path]::DirectorySeparatorChar
        $resolvedWorkRoot = [IO.Path]::GetFullPath($workRoot)
        $validTemporaryTarget = $resolvedWorkRoot.StartsWith($resolvedTemporaryRoot, [StringComparison]::OrdinalIgnoreCase)
        $validTemporaryName = (Split-Path -Leaf $resolvedWorkRoot).StartsWith('visitin-csrf-regression-', [StringComparison]::OrdinalIgnoreCase)

        if ($failed) {
            Write-Warning "Preserved isolated synthetic regression files at $resolvedWorkRoot"
        }
        elseif ($validTemporaryTarget -and $validTemporaryName) {
            Remove-Item -LiteralPath $resolvedWorkRoot -Recurse -Force
        }
        else {
            throw 'Refusing to remove a path outside the isolated CSRF regression temporary directory.'
        }
    }
}
