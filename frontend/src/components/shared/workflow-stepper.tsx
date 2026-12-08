export function WorkflowStepper({
  label,
  steps,
  currentStep,
}: {
  label: string
  steps: string[]
  currentStep: number
}) {
  return (
    <ol aria-label={label} className="flex items-start">
      {steps.map((step, index) => {
        const complete = index < currentStep
        const current = index === currentStep
        return (
          <li
            key={step}
            className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center last:flex-none"
          >
            <span className="flex w-full items-center" aria-hidden="true">
              {index > 0 ? (
                <span
                  className={`h-px flex-1 ${complete ? "bg-foreground" : "bg-border"}`}
                />
              ) : (
                <span className="flex-1" />
              )}
              <span
                className={`size-2.5 shrink-0 rounded-full border ${complete ? "border-foreground bg-foreground" : current ? "border-foreground bg-background ring-2 ring-foreground/15" : "border-border bg-background"}`}
              />
              {index < steps.length - 1 ? (
                <span
                  className={`h-px flex-1 ${complete ? "bg-foreground" : "bg-border"}`}
                />
              ) : (
                <span className="flex-1" />
              )}
            </span>
            <span
              className={`max-w-full truncate text-[0.65rem] leading-4 ${current ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              aria-current={current ? "step" : undefined}
            >
              {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
