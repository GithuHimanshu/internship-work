"use client";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { QueryState } from "@/components/ui/query-state";
import { formatDate } from "@/lib/utils";
import type { Role } from "@/types/role";
import { useUsers } from "../hooks";

export function UsersTable({ role, emptyText }: { role: Role; emptyText: string }) {
  const query = useUsers(role);
  return (
    <QueryState query={query} isEmpty={(d) => d.length === 0} emptyText={emptyText}>
      {(users) => (
        <DataTable
          rows={users}
          rowKey={(u) => u.id}
          columns={[
            { header: "Name", cell: (u) => <span className="font-medium text-ink">{u.full_name}</span> },
            { header: "Email", cell: (u) => u.email },
            { header: "Phone", cell: (u) => u.phone || "—" },
            { header: "Joined", cell: (u) => formatDate(u.created_at) },
            { header: "Status", cell: (u) => <Badge tone={u.is_active ? "ok" : "muted"}>{u.is_active ? "Active" : "Inactive"}</Badge> },
          ]}
        />
      )}
    </QueryState>
  );
}
