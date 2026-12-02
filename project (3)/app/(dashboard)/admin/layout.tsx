import type { Metadata } from 'next'
import { WorkspaceShell } from '@/components/dashboard/workspace-shell'

export const metadata: Metadata = {
  title: { default: 'Studio workspace', template: '%s | Forme' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <WorkspaceShell>{children}</WorkspaceShell>
}
