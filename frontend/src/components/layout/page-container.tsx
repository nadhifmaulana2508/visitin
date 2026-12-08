import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[480px] px-4 pt-5 pb-5", className)}
    >
      {children}
    </div>
  )
}
