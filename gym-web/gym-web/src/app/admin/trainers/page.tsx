import { PageHeader } from "@/components/layout/page-header";
import { UsersTable } from "@/features/users/components/users-table";

export default function TrainersPage() {
  return (
    <>
      <PageHeader title="Trainers" description="The coaches on your team." />
      <UsersTable role="trainer" emptyText="No trainers yet. Add a trainer to start assigning members." />
    </>
  );
}
