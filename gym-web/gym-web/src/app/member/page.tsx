import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";

export default function MemberOverview() {
  return (
    <>
      <PageHeader title="Overview" description="Your membership and workouts." />
      <Card className="p-10 text-center text-sm text-muted">Your plan and workout schedule will appear here.</Card>
    </>
  );
}
