import type { Metadata } from 'next'
import { QueryProvider } from '@/components/providers/query-provider'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function DashboardRoutesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <QueryProvider>{children}</QueryProvider>
}
