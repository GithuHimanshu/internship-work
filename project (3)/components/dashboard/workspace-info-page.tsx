import Link from 'next/link'
import { ArrowUpRight, CalendarDays, CreditCard } from 'lucide-react'

const pageContent = {
  classes: { icon: CalendarDays, eyebrow: 'STUDIO SCHEDULE', title: 'Classes', description: 'Keep your weekly schedule clear and easy to scan.', note: 'Class schedule data is not connected yet.' },
  payments: { icon: CreditCard, eyebrow: 'BILLING OVERVIEW', title: 'Payments', description: 'A focused place for membership billing and studio revenue.', note: 'Payment data is not connected yet.' },
}

type WorkspaceInfoPageProps = { section: keyof typeof pageContent }

export function WorkspaceInfoPage({ section }: WorkspaceInfoPageProps) {
  const content = pageContent[section]
  const Icon = content.icon
  return <main id="main-content" className="directory-page"><header className="directory-heading"><div><span className="directory-eyebrow">{content.eyebrow}</span><h1>{content.title}</h1><p>{content.description}</p></div><span className="overview-stat-icon"><Icon aria-hidden="true" /></span></header><section className="directory-card workspace-placeholder"><span className="overview-stat-icon"><Icon aria-hidden="true" /></span><h2>{content.title} will live here.</h2><p>{content.note} Connect the relevant studio service to populate this page with live information.</p><Link href="/admin">Back to overview <ArrowUpRight aria-hidden="true" /></Link></section></main>
}
