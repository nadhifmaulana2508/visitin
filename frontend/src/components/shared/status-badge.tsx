import { Badge } from "@/components/ui/badge"

type StatusVariant = "success" | "warning" | "attention" | "neutral"

const statusStyles: Record<StatusVariant, string> = {
  success: "border-success/25 bg-success/10 text-success-foreground",
  warning: "border-warning/30 bg-warning/10 text-warning-foreground",
  attention: "border-destructive/25 bg-destructive/10 text-destructive",
  neutral: "border-border bg-muted text-muted-foreground",
}

export function StatusBadge({
  variant,
  children,
}: {
  variant: StatusVariant
  children: string
}) {
  return (
    <Badge variant="outline" className={statusStyles[variant]}>
      {children}
    </Badge>
  )
}
