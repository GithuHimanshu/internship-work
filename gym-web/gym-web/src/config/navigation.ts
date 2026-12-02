import { Dumbbell, LayoutDashboard, Users, type LucideIcon } from "lucide-react";
import type { Role } from "@/types/role";

export interface NavItem { label: string; href: string; icon: LucideIcon }

export const NAVIGATION: Record<Role, NavItem[]> = {
  admin: [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Members", href: "/admin/members", icon: Users },
    { label: "Trainers", href: "/admin/trainers", icon: Dumbbell },
  ],
  trainer: [{ label: "Overview", href: "/trainer", icon: LayoutDashboard }],
  member: [{ label: "Overview", href: "/member", icon: LayoutDashboard }],
};
