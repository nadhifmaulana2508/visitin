import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  ErrorState,
  LoadingState,
  PermissionState,
} from "@/components/shared/feedback-states"
import { useAuth } from "@/features/auth/auth-context"

export function SessionLoadingPage() {
  return <LoadingState label="Memeriksa sesi Visitin" />
}

export function SessionErrorPage({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <ErrorState
      title="Sesi belum dapat diperiksa"
      description={message}
      onRetry={onRetry}
    />
  )
}

export function SessionExpiredPage() {
  const navigate = useNavigate()
  const { continueToLogin } = useAuth()

  function handleContinue() {
    continueToLogin()
    navigate("/login", { replace: true })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">Sesi berakhir</h1>
        <p className="text-sm leading-5 text-muted-foreground">
          Demi keamanan, masuk kembali sebelum membuka ruang kerja Visitin.
        </p>
      </div>
      <Button className="min-h-11 w-full" onClick={handleContinue}>
        Masuk kembali
      </Button>
    </div>
  )
}

export function UnauthorizedPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">
          Akses tidak tersedia
        </h1>
        <PermissionState description="Peran Anda tidak memiliki akses ke halaman ini. Jika akses diperlukan, hubungi administrator." />
      </div>
      <Button
        variant="outline"
        className="min-h-11 w-full"
        onClick={() => navigate("/", { replace: true })}
      >
        Kembali ke beranda
      </Button>
    </div>
  )
}

export function UnauthorizedSessionPage() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function handleLogout() {
    setError("")
    setPending(true)
    try {
      await logout()
      navigate("/login", { replace: true })
    } catch {
      setError("Sesi tidak dapat dikeluarkan. Periksa koneksi lalu coba lagi.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">
          Akses akun tidak tersedia
        </h1>
        <PermissionState description="Sesi ini tidak memiliki peran yang dapat membuka Visitin. Keluar untuk kembali ke login." />
      </div>
      {error && (
        <ErrorState title="Logout belum berhasil" description={error} />
      )}
      <Button
        variant="outline"
        className="min-h-11 w-full"
        onClick={() => void handleLogout()}
        disabled={pending}
      >
        {pending ? "Mengeluarkan sesi…" : "Keluar ke login"}
      </Button>
    </div>
  )
}
