import { NavLink } from "react-router-dom"
import type { LucideIcon } from "lucide-react"

export type AppNavItem = {
  to: string
  label: string
  icon: LucideIcon
}

export function BottomNav({ items }: { items: AppNavItem[] }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="shrink-0 border-t bg-background px-1 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <ul className="flex items-stretch justify-between">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to} className="min-w-0 flex-1">
            <NavLink
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-lg px-1 text-[0.7rem] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${isActive ? "text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`
              }
              aria-label={label}
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex size-8 items-center justify-center rounded-md ${isActive ? "bg-secondary text-secondary-foreground" : ""}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={isActive ? 2.25 : 1.8}
                    />
                  </span>
                  <span
                    className={`max-w-full truncate leading-none ${isActive ? "font-semibold" : "font-medium"}`}
                  >
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
