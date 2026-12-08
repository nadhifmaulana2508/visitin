import type { ReactNode } from "react"

export function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <fieldset className="space-y-3 border-0 p-0">
      <legend className="font-medium">{title}</legend>
      {description ? (
        <p className="-mt-2 text-sm leading-5 text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="space-y-2">{children}</div>
    </fieldset>
  )
}
