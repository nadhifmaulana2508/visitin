import { useTheme } from "@/components/theme-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AppHeader({ title = "Visitin" }: { title?: string }) {
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex min-h-14 shrink-0 items-center justify-between border-b bg-background px-4 pt-[env(safe-area-inset-top)]">
      <a
        href="#main-content"
        className="rounded-sm text-base font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {title}
      </a>
      <Select
        value={theme}
        onValueChange={(value) =>
          setTheme(value as "light" | "dark" | "system")
        }
      >
        <SelectTrigger
          className="min-h-11 w-[118px]"
          aria-label="Tema tampilan"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          <SelectItem value="system">Sistem</SelectItem>
          <SelectItem value="light">Terang</SelectItem>
          <SelectItem value="dark">Gelap</SelectItem>
        </SelectContent>
      </Select>
    </header>
  )
}
