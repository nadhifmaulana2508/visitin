import { useState } from "react"
import { Link, Outlet, useNavigate } from "react-router-dom"
import { AppShell } from "@/components/layout/app-shell"
import { getRoleNavigation } from "@/components/layout/role-navigation"
import { EmptyState } from "@/components/shared/feedback-states"
import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ErrorState } from "@/components/shared/feedback-states"
import { useAuth } from "@/features/auth/auth-context"

export function WorkspaceLayout() {
  const { state } = useAuth()
  if (state.status !== "authenticated") return null

  return (
    <AppShell navigationItems={getRoleNavigation(state.user.role.code)}>
      <Outlet />
    </AppShell>
  )
}

export function HomePage() {
  const { state } = useAuth()
  if (state.status !== "authenticated") return null

  return (
    <div className="space-y-5">
      <PageHeader
        title="Ruang kerja Visitin"
        description={`Halo, ${state.user.name}.`}
      />
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Masuk sebagai</CardDescription>
          <CardTitle className="text-base">{state.user.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <Badge variant="secondary">{state.user.role.label}</Badge>
        </CardContent>
      </Card>
      <EmptyState
        title="Modul operasional belum tersedia"
        description="Navigasi sudah disesuaikan dengan peran. Fitur kerja akan ditambahkan setelah API tersedia."
      />
    </div>
  )
}

export function WorkspaceModulePage({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="space-y-5">
      <PageHeader title={title} />
      <EmptyState title="Fitur belum tersedia" description={description} />
      <Badge variant="outline">Dalam pengembangan</Badge>
    </div>
  )
}

export function MorePage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Lainnya"
        description="Pengaturan akun dan informasi ruang kerja."
      />
      <Card>
        <CardContent className="p-0">
          <Link
            to="/profile"
            className="flex min-h-14 items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span>Profil dan sesi</span>
            <span className="text-muted-foreground" aria-hidden="true">
              ›
            </span>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}

export function ProfilePage() {
  const { state, logout } = useAuth()
  const navigate = useNavigate()
  const [pending, setPending] = useState(false)
  const [logoutError, setLogoutError] = useState("")

  if (state.status !== "authenticated") return null

  async function handleLogout() {
    setPending(true)
    setLogoutError("")
    try {
      await logout()
      navigate("/login", { replace: true })
    } catch {
      setLogoutError(
        "Sesi belum dapat diakhiri. Periksa koneksi lalu coba lagi."
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Profil"
        description="Informasi akun yang sedang digunakan."
      />
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Nama</CardDescription>
          <CardTitle className="text-base">{state.user.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">Peran</p>
          <Badge variant="secondary">{state.user.role.label}</Badge>
        </CardContent>
      </Card>
      {logoutError && (
        <ErrorState title="Logout belum berhasil" description={logoutError} />
      )}
      <Button
        variant="outline"
        className="min-h-11 w-full"
        onClick={() => void handleLogout()}
        disabled={pending}
      >
        {pending ? "Mengakhiri sesi…" : "Logout"}
      </Button>
    </div>
  )
}
