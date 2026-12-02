'use client'

import { DirectoryPage } from '@/components/dashboard/directory-page'
import { useTrainers } from '@/lib/queries/directories'

export default function AdminTrainersPage() {
  const query = useTrainers()
  return <DirectoryPage kind="trainers" title="Trainers" description="Meet the coaches who bring your studio&apos;s classes to life." entries={query.data} isLoading={query.isLoading} error={query.error} onRefresh={() => { void query.refetch() }} />
}
