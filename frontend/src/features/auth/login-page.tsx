import { useCallback, useEffect, useState, type FormEvent } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/shared/feedback-states"
import { AuthApiError, type AuthUser } from "@/features/auth/auth-types"
import { useAuth } from "@/features/auth/auth-context"

type UserListStatus = "loading" | "ready" | "error" | "unavailable"

function messageForLoginError(error: unknown): string {
  if (error instanceof AuthApiError) {
    if (error.status === 404)
      return "Pengguna demo tidak tersedia di lingkungan ini."
    if (error.status === 419)
      return "Sesi keamanan perlu diperbarui. Muat ulang halaman lalu coba lagi."
    if (error.status === 422)
      return "Pilihan pengguna tidak valid. Pilih ulang pengguna uji."
    if (error.status === 429)
      return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."
  }

  return error instanceof Error && error.message
    ? error.message
    : "Login belum berhasil. Periksa koneksi lalu coba lagi."
}

export function LoginPage() {
  const { state, login, listDummyUsers, retrySession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [users, setUsers] = useState<AuthUser[]>([])
  const [userListStatus, setUserListStatus] = useState<UserListStatus>(
    import.meta.env.DEV ? "loading" : "unavailable"
  )
  const [selectedUserId, setSelectedUserId] = useState("")
  const [loginError, setLoginError] = useState("")
  const [pending, setPending] = useState(false)

  const loadUsers = useCallback(async () => {
    if (!import.meta.env.DEV) return
    try {
      const availableUsers = await listDummyUsers()
      setUsers(availableUsers)
      setSelectedUserId((current) => current || availableUsers[0]?.id || "")
      setUserListStatus("ready")
    } catch {
      setUsers([])
      setUserListStatus("error")
    }
  }, [listDummyUsers])

  useEffect(() => {
    void Promise.resolve().then(loadUsers)
  }, [loadUsers])

  useEffect(() => {
    if (state.status === "authenticated") {
      const from = (location.state as { from?: { pathname?: string } } | null)
        ?.from?.pathname
      navigate(from || "/", { replace: true })
    }
  }, [location.state, navigate, state.status])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginError("")
    setPending(true)
    try {
      await login(selectedUserId)
      const from = (location.state as { from?: { pathname?: string } } | null)
        ?.from?.pathname
      navigate(from || "/", { replace: true })
    } catch (error) {
      setLoginError(messageForLoginError(error))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Badge variant="outline">Visitin V2</Badge>
        <h1 className="text-2xl font-semibold tracking-tight">
          Masuk ke Visitin
        </h1>
        <p className="text-sm leading-5 text-muted-foreground">
          Gunakan akun yang disediakan untuk membuka ruang kerja sesuai peran
          Anda.
        </p>
      </div>

      {state.status === "expired" && (
        <div
          className="rounded-lg border border-warning/30 bg-warning/5 px-3 py-2 text-sm text-warning-foreground"
          role="status"
        >
          Sesi sebelumnya sudah berakhir. Masuk kembali untuk melanjutkan.
        </div>
      )}
      {state.status === "error" && (
        <ErrorState
          title="Sesi belum dapat diperiksa"
          description={state.message}
          onRetry={() => void retrySession()}
        />
      )}
      {loginError && (
        <ErrorState title="Login belum berhasil" description={loginError} />
      )}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Autentikasi</CardTitle>
          <CardDescription>
            {import.meta.env.DEV
              ? "Pilih pengguna sintetis untuk menguji akses dan navigasi."
              : "Metode login produksi akan tersedia setelah endpoint autentikasi diterbitkan."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {import.meta.env.DEV ? (
            <form className="space-y-4" onSubmit={handleSubmit}>
              {userListStatus === "loading" && (
                <LoadingState label="Memuat pengguna uji" />
              )}
              {userListStatus === "error" && (
                <ErrorState
                  title="Pengguna uji belum dapat dimuat"
                  description="Periksa koneksi API lalu coba lagi."
                  onRetry={() => {
                    setUserListStatus("loading")
                    void loadUsers()
                  }}
                />
              )}
              {userListStatus === "ready" && (
                <div className="space-y-2">
                  <Label htmlFor="dummy-user">Pengguna uji</Label>
                  <Select
                    value={selectedUserId}
                    onValueChange={setSelectedUserId}
                  >
                    <SelectTrigger id="dummy-user" className="min-h-11 w-full">
                      <SelectValue placeholder="Pilih peran untuk dicoba" />
                    </SelectTrigger>
                    <SelectContent>
                      {users.map((user) => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.name} · {user.role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Pengguna dan data ini hanya untuk pengembangan. Backend
                    tetap memeriksa hak akses.
                  </p>
                </div>
              )}
              {userListStatus === "unavailable" && (
                <EmptyState
                  title="Login belum tersedia"
                  description="Akun uji hanya ditampilkan pada build pengembangan."
                />
              )}
              <Button
                className="min-h-11 w-full"
                type="submit"
                disabled={
                  userListStatus !== "ready" || !selectedUserId || pending
                }
              >
                {pending ? "Memproses…" : "Masuk sebagai pengguna uji"}
              </Button>
            </form>
          ) : (
            <EmptyState
              title="Metode login belum diaktifkan"
              description="Endpoint autentikasi produksi belum menjadi bagian dari kontrak Auth v1."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
