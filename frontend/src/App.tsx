import { useState } from "react"
import { toast } from "sonner"
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom"
import { AppShell } from "@/components/layout/app-shell"
import { getRoleNavigation } from "@/components/layout/role-navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Toaster } from "@/components/ui/sonner"
import { AuthProvider, useAuth } from "@/features/auth/auth-context"
import type { AuthApi, AuthRoleCode } from "@/features/auth/auth-types"
import { LoginRoute } from "@/features/auth/login-route"
import {
  SessionErrorPage,
  SessionExpiredPage,
  SessionLoadingPage,
  UnauthorizedPage,
  UnauthorizedSessionPage,
} from "@/features/auth/auth-status-pages"
import { CurrencyText } from "@/components/shared/currency-text"
import {
  EmptyState,
  ErrorState,
  LoadingState,
  OfflineState,
  PermissionState,
} from "@/components/shared/feedback-states"
import { FilterBar } from "@/components/shared/filter-bar"
import { FormSection } from "@/components/shared/form-section"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { WorkflowStepper } from "@/components/shared/workflow-stepper"
import {
  ProfilePage,
  HomePage,
  MorePage,
  WorkspaceLayout,
  WorkspaceModulePage,
} from "@/features/workspace/workspace-pages"

function ComponentShowcase() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [filterOpen, setFilterOpen] = useState(false)

  return (
    <div className="space-y-7 pb-5" data-testid="component-showcase">
      <PageHeader
        title="Pratinjau komponen"
        description="Galeri pengembangan untuk menyamakan pola UI sebelum halaman fitur dibuat."
      />

      <section className="space-y-3" aria-labelledby="actions-heading">
        <SectionHeading id="actions-heading" title="Aksi" />
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => toast.success("Contoh aksi berhasil dijalankan.")}
          >
            Aksi utama
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast("Contoh aksi sekunder dijalankan.")}
          >
            Sekunder
          </Button>
          <Button
            variant="outline"
            onClick={() => toast("Contoh aksi outline dijalankan.")}
          >
            Outline
          </Button>
          <Button
            variant="ghost"
            onClick={() => toast("Contoh aksi tersier dijalankan.")}
          >
            Tersier
          </Button>
          <Button
            variant="destructive"
            onClick={() =>
              toast("Contoh aksi hapus dipicu; tidak ada data yang dihapus.")
            }
          >
            Hapus
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Buka dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Contoh dialog</DialogTitle>
                <DialogDescription>
                  Dialog dipakai untuk keputusan singkat yang perlu perhatian.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button
                    onClick={() => toast.success("Contoh dialog dikonfirmasi.")}
                  >
                    Mengerti
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetContent
              side="bottom"
              className="mx-auto max-w-[480px] rounded-t-2xl"
            >
              <SheetHeader>
                <SheetTitle>Filter daftar</SheetTitle>
                <SheetDescription>
                  Pola bottom sheet untuk tindakan di layar ponsel.
                </SheetDescription>
              </SheetHeader>
              <div className="px-4">
                <Label htmlFor="showcase-filter">Status</Label>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger id="showcase-filter" className="mt-2 w-full">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua status</SelectItem>
                    <SelectItem value="pending">Menunggu</SelectItem>
                    <SelectItem value="attention">Perlu perhatian</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button
                    onClick={() => toast.success("Filter contoh diterapkan.")}
                  >
                    Terapkan
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </section>

      <Separator />

      <section className="space-y-3" aria-labelledby="fields-heading">
        <SectionHeading id="fields-heading" title="Kolom isian" />
        <div className="space-y-2">
          <Label htmlFor="showcase-search">Pencarian dan filter</Label>
          <FilterBar
            id="showcase-search"
            value={search}
            onValueChange={setSearch}
            onOpenFilters={() => setFilterOpen(true)}
            placeholder="Cari nama atau nomor prospek"
          />
        </div>
        <FormSection
          title="Catatan"
          description="Label dan bantuan selalu berada dekat dengan kolomnya."
        >
          <Label htmlFor="showcase-notes">Catatan singkat</Label>
          <Textarea id="showcase-notes" placeholder="Tulis catatan di sini" />
          <p className="text-sm text-muted-foreground">
            Hindari memasukkan informasi sensitif ke pratinjau ini.
          </p>
        </FormSection>
      </section>

      <Separator />

      <section className="space-y-3" aria-labelledby="status-heading">
        <SectionHeading id="status-heading" title="Status dan alur" />
        <div className="flex flex-wrap gap-2">
          <StatusBadge variant="success">Selesai</StatusBadge>
          <StatusBadge variant="warning">Menunggu</StatusBadge>
          <StatusBadge variant="attention">Perlu perhatian</StatusBadge>
          <StatusBadge variant="neutral">Draf</StatusBadge>
        </div>
        <WorkflowStepper
          label="Contoh alur prospek"
          currentStep={2}
          steps={["Prospek", "Follow up", "RAC", "Pipeline", "Closing"]}
        />
      </section>

      <Separator />

      <section className="space-y-3" aria-labelledby="states-heading">
        <SectionHeading id="states-heading" title="Keadaan halaman" />
        <LoadingState label="Memuat daftar prospek" />
        <EmptyState
          title="Belum ada hasil"
          description="Coba ubah kata kunci atau filter untuk melihat hasil lain."
        />
        <ErrorState
          title="Daftar belum dapat dimuat"
          description="Periksa koneksi Anda, lalu coba lagi."
          onRetry={() => toast("Contoh pemuatan ulang dijalankan.")}
        />
        <OfflineState
          onRetry={() => toast("Contoh pemeriksaan koneksi dijalankan.")}
        />
        <PermissionState description="Anda tidak memiliki izin untuk melihat bagian ini." />
      </section>

      <Separator />

      <section className="space-y-3" aria-labelledby="format-heading">
        <SectionHeading id="format-heading" title="Format data" />
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Contoh format IDR</CardTitle>
            <CardDescription>
              Pratinjau formatter mata uang, bukan data operasional.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CurrencyText value={12500000} />
          </CardContent>
        </Card>
      </section>

      <div className="sr-only" aria-live="polite">
        Filter terpilih: {filter}; pencarian: {search || "kosong"}
      </div>
    </div>
  )
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="text-sm font-semibold tracking-tight">
      {title}
    </h2>
  )
}

function ProtectedArea() {
  const { state, retrySession } = useAuth()
  const location = useLocation()

  if (state.status === "loading") {
    return (
      <AppShell showBottomNav={false}>
        <SessionLoadingPage />
      </AppShell>
    )
  }
  if (state.status === "anonymous") {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: { pathname: location.pathname } }}
      />
    )
  }
  if (state.status === "expired") {
    return (
      <AppShell showBottomNav={false}>
        <SessionExpiredPage />
      </AppShell>
    )
  }
  if (state.status === "unauthorized") {
    return (
      <AppShell showBottomNav={false}>
        <UnauthorizedSessionPage />
      </AppShell>
    )
  }
  if (state.status === "error") {
    return (
      <AppShell showBottomNav={false}>
        <SessionErrorPage
          message={state.message}
          onRetry={() => void retrySession()}
        />
      </AppShell>
    )
  }

  return <Outlet />
}

function RequireRoles({ roles }: { roles: AuthRoleCode[] }) {
  const { state } = useAuth()
  if (state.status !== "authenticated") return null
  return roles.includes(state.user.role.code) ? (
    <Outlet />
  ) : (
    <UnauthorizedPage />
  )
}

function ComponentShowcaseRoute() {
  return (
    <AppShell navigationItems={getRoleNavigation("ao_kredit")}>
      <ComponentShowcase />
    </AppShell>
  )
}

export function App({ authApi }: { authApi?: AuthApi } = {}) {
  return (
    <AuthProvider api={authApi}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginRoute />} />
          <Route
            path="/__dev/components"
            element={
              import.meta.env.DEV ? (
                <ComponentShowcaseRoute />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route element={<ProtectedArea />}>
            <Route element={<WorkspaceLayout />}>
              <Route index element={<HomePage />} />
              <Route path="more" element={<MorePage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="unauthorized" element={<UnauthorizedPage />} />
              <Route
                element={<RequireRoles roles={["ao_kredit", "ao_remedial"]} />}
              >
                <Route
                  path="tasks"
                  element={
                    <WorkspaceModulePage
                      title="Tugas"
                      description="Daftar tugas akan muncul sesuai penugasan setelah API tersedia."
                    />
                  }
                />
                <Route
                  path="portfolio"
                  element={
                    <WorkspaceModulePage
                      title="Kelolaan"
                      description="Data kelolaan akan dibatasi sesuai penugasan yang diberikan kepada Anda."
                    />
                  }
                />
                <Route
                  path="visits"
                  element={
                    <WorkspaceModulePage
                      title="Kunjungan"
                      description="Kunjungan dan tindak lanjut yang berizin akan tersedia di sini."
                    />
                  }
                />
              </Route>
              <Route element={<RequireRoles roles={["ao_kredit"]} />}>
                <Route
                  path="prospects"
                  element={
                    <WorkspaceModulePage
                      title="Prospek"
                      description="Prospek yang menjadi milik atau penugasan Anda akan ditampilkan di sini."
                    />
                  }
                />
              </Route>
              <Route element={<RequireRoles roles={["administrator"]} />}>
                <Route
                  path="admin/products"
                  element={
                    <WorkspaceModulePage
                      title="Produk"
                      description="Konfigurasi produk dan aturan master akan tersedia di sini."
                    />
                  }
                />
                <Route
                  path="admin/access"
                  element={
                    <WorkspaceModulePage
                      title="Akses"
                      description="Pengelolaan akses dan peran tanpa akses otomatis ke data nasabah."
                    />
                  }
                />
                <Route
                  path="admin/integrations"
                  element={
                    <WorkspaceModulePage
                      title="Integrasi"
                      description="Status integrasi dan audit akan tersedia setelah API admin tersedia."
                    />
                  }
                />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-center" />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
