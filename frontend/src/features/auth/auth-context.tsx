import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { defaultAuthApi } from "@/features/auth/auth-api"
import {
  AUTH_SESSION_MARKER_KEY,
  AuthApiError,
  type AuthApi,
  type AuthUser,
} from "@/features/auth/auth-types"

export type AuthState =
  | { status: "loading" }
  | { status: "anonymous" }
  | { status: "authenticated"; user: AuthUser }
  | { status: "expired" }
  | { status: "unauthorized" }
  | { status: "error"; message: string }

type AuthContextValue = {
  state: AuthState
  login: (userId: string) => Promise<AuthUser>
  logout: () => Promise<void>
  listDummyUsers: () => Promise<AuthUser[]>
  retrySession: () => Promise<void>
  continueToLogin: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readSessionMarker(): boolean {
  try {
    return window.sessionStorage.getItem(AUTH_SESSION_MARKER_KEY) === "true"
  } catch {
    return false
  }
}

function writeSessionMarker(active: boolean): void {
  try {
    if (active) window.sessionStorage.setItem(AUTH_SESSION_MARKER_KEY, "true")
    else window.sessionStorage.removeItem(AUTH_SESSION_MARKER_KEY)
  } catch {
    // Authentication continues in memory when browser storage is unavailable.
  }
}

function errorMessage(error: unknown): string {
  if (error instanceof AuthApiError && error.status === 429)
    return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."
  if (error instanceof Error && error.message) return error.message
  return "Sesi belum dapat diperiksa. Periksa koneksi lalu coba lagi."
}

export function AuthProvider({
  children,
  api = defaultAuthApi,
}: {
  children: ReactNode
  api?: AuthApi
}) {
  const [state, setState] = useState<AuthState>({ status: "loading" })

  const checkSession = useCallback(async () => {
    try {
      const user = await api.me()
      writeSessionMarker(true)
      setState({ status: "authenticated", user })
    } catch (error) {
      if (error instanceof AuthApiError && error.status === 401) {
        setState({ status: readSessionMarker() ? "expired" : "anonymous" })
      } else if (error instanceof AuthApiError && error.status === 403) {
        setState({ status: "unauthorized" })
      } else {
        setState({ status: "error", message: errorMessage(error) })
      }
    }
  }, [api])

  const retrySession = useCallback(async () => {
    setState({ status: "loading" })
    await checkSession()
  }, [checkSession])

  useEffect(() => {
    void Promise.resolve().then(checkSession)
  }, [checkSession])

  const login = useCallback(
    async (userId: string) => {
      const user = await api.login(userId)
      writeSessionMarker(true)
      setState({ status: "authenticated", user })
      return user
    },
    [api]
  )

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } catch (error) {
      if (!(error instanceof AuthApiError && error.status === 401)) throw error
    }

    writeSessionMarker(false)
    setState({ status: "anonymous" })
  }, [api])

  const listDummyUsers = useCallback(() => api.listDummyUsers(), [api])
  const continueToLogin = useCallback(() => {
    writeSessionMarker(false)
    setState({ status: "anonymous" })
  }, [])

  const value = useMemo(
    () => ({
      state,
      login,
      logout,
      listDummyUsers,
      retrySession,
      continueToLogin,
    }),
    [state, login, logout, listDummyUsers, retrySession, continueToLogin]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
