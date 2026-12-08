import type { ReactNode } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { BottomNav, type AppNavItem } from "@/components/layout/bottom-nav"
import { PageContainer } from "@/components/layout/page-container"

export function AppShell({
  children,
  navigationItems,
  showBottomNav = true,
}: {
  children: ReactNode
  navigationItems?: AppNavItem[]
  showBottomNav?: boolean
}) {
  const showNavigation = showBottomNav && Boolean(navigationItems?.length)

  return (
    <div className="min-h-dvh bg-muted/50 px-0 sm:px-3 sm:py-3">
      <div className="mx-auto flex h-dvh w-full max-w-[480px] flex-col overflow-hidden border-x bg-background sm:h-[calc(100dvh-1.5rem)] sm:rounded-xl sm:border">
        <AppHeader />
        <main
          id="main-content"
          className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain"
          tabIndex={-1}
        >
          <PageContainer>{children}</PageContainer>
        </main>
        {showNavigation && <BottomNav items={navigationItems!} />}
      </div>
    </div>
  )
}
