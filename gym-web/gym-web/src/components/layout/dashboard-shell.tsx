"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { NAVIGATION } from "@/config/navigation";
import { useLogout } from "@/features/auth/hooks";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/role";

export function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
  const pathname = usePathname();
  const logout = useLogout();
  const items = NAVIGATION[role];

  return (
    <div className="min-h-screen md:grid md:grid-cols-[232px_1fr]">
      <aside className="border-b border-line bg-surface p-4 md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r">
        <div className="mb-4 flex items-center justify-between md:mb-8 md:px-2">
          <span className="text-lg font-semibold tracking-tight">Gym</span>
          <span className="text-xs capitalize text-muted">{role}</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Main">
          {items.map(({ href, label, icon: Icon }) => {
            const active = href === `/${role}` ? pathname === href : pathname.startsWith(href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                  active ? "bg-accent-soft text-accent" : "text-muted hover:bg-canvas hover:text-ink")}>
                <Icon className="size-4" aria-hidden />{label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted hover:bg-canvas hover:text-ink md:absolute md:bottom-4 md:left-4 md:right-4 md:mt-0">
          <LogOut className="size-4" aria-hidden />Sign out
        </button>
      </aside>
      <main className="mx-auto w-full max-w-6xl p-5 md:p-10">{children}</main>
    </div>
  );
}
