import { Navigate } from "react-router-dom"
import { AppShell } from "@/components/layout/app-shell"
import { LoginPage } from "@/features/auth/login-page"
import { useAuth } from "@/features/auth/auth-context"

export function LoginRoute() {
  const { state } = useAuth()
  if (state.status === "authenticated") return <Navigate to="/" replace />

  return (
    <AppShell showBottomNav={false}>
      <LoginPage />
    </AppShell>
  )
}
