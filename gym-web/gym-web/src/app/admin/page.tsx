"use client";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/ui/card";
import { useUsers } from "@/features/users/hooks";

export default function AdminOverview() {
  const members = useUsers("member");
  const trainers = useUsers("trainer");
  const count = (q: typeof members) => (q.isPending ? "…" : q.isError ? "—" : q.data.length);
  return (
    <>
      <PageHeader title="Overview" description="Your gym at a glance." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Members" value={count(members)} />
        <StatCard label="Trainers" value={count(trainers)} />
      </div>
    </>
  );
}
