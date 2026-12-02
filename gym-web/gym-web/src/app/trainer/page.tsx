import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";

export default function TrainerOverview() {
  return (
    <>
      <PageHeader title="Overview" description="Your members and sessions." />
      <Card className="p-10 text-center text-sm text-muted">Assigned members will appear here once the admin links them to you.</Card>
    </>
  );
}
