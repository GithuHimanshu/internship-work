'use client'

import { DirectoryPage } from '@/components/dashboard/directory-page'
import { useMembers } from '@/lib/queries/directories'

export default function AdminMembersPage() {
  const query = useMembers()
  return <DirectoryPage kind="members" title="Members" description="A clear view of every member and their current membership." entries={query.data} isLoading={query.isLoading} error={query.error} onRefresh={() => { void query.refetch() }} />
}
