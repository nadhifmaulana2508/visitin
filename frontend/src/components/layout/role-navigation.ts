import {
  BriefcaseBusiness,
  Boxes,
  Cable,
  House,
  ListChecks,
  MapPin,
  MoreHorizontal,
  ShieldCheck,
  UsersRound,
} from "lucide-react"
import type { AppNavItem } from "@/components/layout/bottom-nav"
import type { AuthRoleCode } from "@/features/auth/auth-types"

const navigationByRole: Record<AuthRoleCode, AppNavItem[]> = {
  ao_kredit: [
    { to: "/", label: "Beranda", icon: House },
    { to: "/tasks", label: "Tugas", icon: ListChecks },
    { to: "/prospects", label: "Prospek", icon: UsersRound },
    { to: "/portfolio", label: "Kelolaan", icon: BriefcaseBusiness },
    { to: "/more", label: "Lainnya", icon: MoreHorizontal },
  ],
  ao_remedial: [
    { to: "/", label: "Beranda", icon: House },
    { to: "/tasks", label: "Tugas", icon: ListChecks },
    { to: "/visits", label: "Kunjungan", icon: MapPin },
    { to: "/portfolio", label: "Kelolaan", icon: BriefcaseBusiness },
    { to: "/more", label: "Lainnya", icon: MoreHorizontal },
  ],
  administrator: [
    { to: "/", label: "Beranda", icon: House },
    { to: "/admin/products", label: "Produk", icon: Boxes },
    { to: "/admin/access", label: "Akses", icon: ShieldCheck },
    { to: "/admin/integrations", label: "Integrasi", icon: Cable },
    { to: "/more", label: "Lainnya", icon: MoreHorizontal },
  ],
}

export function getRoleNavigation(role: AuthRoleCode): AppNavItem[] {
  return navigationByRole[role]
}
