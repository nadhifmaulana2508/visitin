<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureDummyAuthEnabled
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_unless(in_array(config('app.env'), config('dummy-users.enabled_environments', []), true), 404);

        return $next($request);
    }
}
