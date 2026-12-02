import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function TrainerLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell role="trainer">{children}</DashboardShell>;
}
