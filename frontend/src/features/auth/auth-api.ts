import {
  AuthApiError,
  MOCK_AUTH_USER_KEY,
  parseUserList,
  parseUserResponse,
  syntheticUsers,
  type AuthApi,
  type AuthUser,
} from "@/features/auth/auth-types"

function getSessionStorageValue(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key)
  } catch {
    return null
  }
}

function setSessionStorageValue(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value)
  } catch {
    // The in-memory React session remains usable when browser storage is unavailable.
  }
}

function removeSessionStorageValue(key: string): void {
  try {
    window.sessionStorage.removeItem(key)
  } catch {
    // The in-memory React session remains usable when browser storage is unavailable.
  }
}

export class MockAuthApi implements AuthApi {
  async listDummyUsers(): Promise<AuthUser[]> {
    return syntheticUsers.map((user) => ({ ...user, role: { ...user.role } }))
  }

  async login(userId: string): Promise<AuthUser> {
    const user = syntheticUsers.find((candidate) => candidate.id === userId)
    if (!user) throw new AuthApiError(422, "Pilih pengguna uji yang tersedia.")

    setSessionStorageValue(MOCK_AUTH_USER_KEY, user.id)
    return { ...user, role: { ...user.role } }
  }

  async me(): Promise<AuthUser> {
    const userId = getSessionStorageValue(MOCK_AUTH_USER_KEY)
    const user = syntheticUsers.find((candidate) => candidate.id === userId)
    if (!user) throw new AuthApiError(401, "Sesi tidak ditemukan.")

    return { ...user, role: { ...user.role } }
  }

  async logout(): Promise<void> {
    removeSessionStorageValue(MOCK_AUTH_USER_KEY)
  }
}

type ErrorBody = { message?: unknown; errors?: unknown }

export class HttpAuthApi implements AuthApi {
  private readonly apiBaseUrl: string
  private readonly csrfCookieUrl: string

  constructor({
    apiBaseUrl,
    csrfCookieUrl,
  }: {
    apiBaseUrl: string
    csrfCookieUrl: string
  }) {
    this.apiBaseUrl = apiBaseUrl.replace(/\/$/, "")
    this.csrfCookieUrl = csrfCookieUrl
  }

  async listDummyUsers(): Promise<AuthUser[]> {
    const response = await this.request("/auth/dummy-users", { method: "GET" })
    return parseUserList(await this.readBody(response))
  }

  async login(userId: string): Promise<AuthUser> {
    await this.getCsrfCookie()
    const token = this.readCookie("XSRF-TOKEN")
    if (!token)
      throw new AuthApiError(
        419,
        "Token keamanan tidak ditemukan. Muat ulang halaman lalu coba lagi."
      )

    const response = await this.request("/auth/dummy-login", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-XSRF-TOKEN": token },
      body: JSON.stringify({ user_id: userId }),
    })

    return parseUserResponse(await this.readBody(response))
  }

  async me(): Promise<AuthUser> {
    const response = await this.request("/auth/me", { method: "GET" })
    return parseUserResponse(await this.readBody(response))
  }

  async logout(): Promise<void> {
    await this.getCsrfCookie()
    const token = this.readCookie("XSRF-TOKEN")
    if (!token)
      throw new AuthApiError(
        419,
        "Token keamanan tidak ditemukan. Muat ulang halaman lalu coba lagi."
      )

    const response = await fetch(this.apiBaseUrl + "/auth/logout", {
      method: "POST",
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json", "X-XSRF-TOKEN": token },
    })

    if (response.status === 401 || response.status === 204) return
    if (!response.ok) throw await this.toApiError(response)
  }

  private async getCsrfCookie(): Promise<void> {
    const response = await fetch(this.csrfCookieUrl, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" },
    })

    if (!response.ok && response.status !== 204)
      throw await this.toApiError(response)
  }

  private async request(path: string, init: RequestInit): Promise<Response> {
    const response = await fetch(this.apiBaseUrl + path, {
      ...init,
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json", ...init.headers },
    })

    if (!response.ok) throw await this.toApiError(response)
    return response
  }

  private async readBody(response: Response): Promise<unknown> {
    try {
      return await response.json()
    } catch {
      throw new AuthApiError(0, "Respons autentikasi tidak dapat dibaca.")
    }
  }

  private readCookie(name: string): string | null {
    const prefix = name + "="
    const entry = document.cookie
      .split(";")
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith(prefix))
    if (!entry) return null

    const value = entry.slice(prefix.length)
    try {
      return decodeURIComponent(value)
    } catch {
      return value
    }
  }

  private async toApiError(response: Response): Promise<AuthApiError> {
    let body: ErrorBody = {}
    try {
      body = (await response.json()) as ErrorBody
    } catch {
      // The status code still gives the UI enough information for a safe message.
    }

    const fieldErrors =
      body.errors && typeof body.errors === "object"
        ? (body.errors as Record<string, string[]>)
        : {}
    const message = typeof body.message === "string" ? body.message : ""
    return new AuthApiError(response.status, message, fieldErrors)
  }
}

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1"
const csrfCookieUrl =
  import.meta.env.VITE_CSRF_COOKIE_URL ||
  "http://localhost:8000/sanctum/csrf-cookie"
const shouldUseMockApi =
  import.meta.env.DEV && import.meta.env.VITE_AUTH_MODE !== "api"

export const defaultAuthApi: AuthApi = shouldUseMockApi
  ? new MockAuthApi()
  : new HttpAuthApi({ apiBaseUrl, csrfCookieUrl })
