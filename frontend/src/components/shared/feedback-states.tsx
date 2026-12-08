import { AlertCircle, Inbox, ShieldAlert, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export function LoadingState({ label }: { label: string }) {
  return (
    <div
      aria-label={label}
      aria-busy="true"
      className="space-y-3 rounded-lg border p-4"
    >
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
    </div>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: { label: string; onClick: () => void }
}) {
  return (
    <div
      className="flex flex-col items-start gap-2 rounded-lg border border-dashed p-4"
      role="status"
    >
      <Inbox aria-hidden="true" className="size-5 text-muted-foreground" />
      <div className="space-y-1">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm leading-5 text-muted-foreground">{description}</p>
      </div>
      {action ? (
        <Button variant="outline" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  )
}

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title: string
  description: string
  onRetry?: () => void
}) {
  return (
    <div
      className="flex flex-col items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-4"
      role="alert"
    >
      <AlertCircle aria-hidden="true" className="size-5 text-destructive" />
      <div className="space-y-1">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm leading-5 text-muted-foreground">{description}</p>
      </div>
      {onRetry ? (
        <Button variant="outline" onClick={onRetry}>
          Coba lagi
        </Button>
      ) : null}
    </div>
  )
}

export function OfflineState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div
      className="flex flex-col items-start gap-2 rounded-lg border p-4"
      role="status"
    >
      <WifiOff aria-hidden="true" className="size-5 text-muted-foreground" />
      <div className="space-y-1">
        <h3 className="font-medium">Tidak ada koneksi</h3>
        <p className="text-sm leading-5 text-muted-foreground">
          Data operasional memerlukan koneksi internet. Aset aplikasi saja yang
          tersedia offline.
        </p>
      </div>
      {onRetry ? (
        <Button variant="outline" onClick={onRetry}>
          Coba lagi
        </Button>
      ) : null}
    </div>
  )
}

export function PermissionState({ description }: { description: string }) {
  return (
    <div
      className="flex flex-col items-start gap-2 rounded-lg border p-4"
      role="status"
    >
      <ShieldAlert
        aria-hidden="true"
        className="size-5 text-muted-foreground"
      />
      <div className="space-y-1">
        <h3 className="font-medium">Akses tidak tersedia</h3>
        <p className="text-sm leading-5 text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
