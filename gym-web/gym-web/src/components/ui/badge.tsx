import { cn } from "@/lib/utils";

export function Badge({ tone = "muted", children }: { tone?: "ok" | "muted"; children: React.ReactNode }) {
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", tone === "ok" ? "bg-accent-soft text-accent" : "bg-line text-muted")}>
      {children}
    </span>
  );
}
