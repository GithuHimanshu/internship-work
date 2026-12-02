import { PageHeader } from "@/components/layout/page-header";
import { UsersTable } from "@/features/users/components/users-table";

export default function MembersPage() {
  return (
    <>
      <PageHeader title="Members" description="Everyone who trains at your gym." />
      <UsersTable role="member" emptyText="No members yet. Add your first member to get started." />
    </>
  );
}
