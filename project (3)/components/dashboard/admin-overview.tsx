'use client'

import Link from 'next/link'
import { ArrowUpRight, CalendarDays, CreditCard, Users, UserRoundPlus } from 'lucide-react'
import { useMembers, useTrainers } from '@/lib/queries/directories'

export function AdminOverview() {
  const members = useMembers()
  const trainers = useTrainers()
  const activeMembers = members.data?.filter((entry) => entry.status.toLowerCase() === 'active').length
  const cards = [
    { label: 'Members', value: members.data?.length, icon: Users, href: '/admin/members', caption: 'Open member directory', error: members.isError },
    { label: 'Active memberships', value: activeMembers, icon: CreditCard, href: '/admin/members', caption: 'Currently active', error: members.isError },
    { label: 'Trainers', value: trainers.data?.length, icon: UserRoundPlus, href: '/admin/trainers', caption: 'Open trainer directory', error: trainers.isError },
  ]

  return (
    <main id="main-content" className="admin-overview">
      <header className="page-heading"><div><span className="directory-eyebrow">NORTHSTAR STUDIO</span><h1>Your studio, at a glance.</h1><p>A calmer view of the people and plans that keep your studio moving.</p></div><span className="workspace-date">OWNER WORKSPACE</span></header>
      <section className="overview-stats" aria-label="Studio directory summary">{cards.map(({ label, value, icon: Icon, href, caption, error }) => <Link className="overview-stat" href={href} key={label}><span className="overview-stat-icon"><Icon aria-hidden="true" /></span><span className="overview-stat-copy"><small>{label}</small><strong>{error ? '—' : value ?? '…'}</strong><span>{error ? 'API unavailable' : caption}</span></span><ArrowUpRight className="overview-stat-arrow" aria-hidden="true" /></Link>)}</section>
      <section className="overview-panels"><article className="overview-panel overview-welcome"><div><span className="directory-eyebrow">THE DAILY VIEW</span><h2>Make space for good work.</h2><p>Review your member directory, keep trainer details current, and stay close to today&apos;s schedule.</p></div><div className="welcome-mark" aria-hidden="true">N</div></article><article className="overview-panel quick-links"><span className="directory-eyebrow">QUICK ACCESS</span><Link href="/admin/members"><Users aria-hidden="true" /><span><strong>Member directory</strong><small>Plans, statuses, and contact details</small></span><ArrowUpRight aria-hidden="true" /></Link><Link href="/admin/trainers"><UserRoundPlus aria-hidden="true" /><span><strong>Trainer directory</strong><small>Coaches and specialties</small></span><ArrowUpRight aria-hidden="true" /></Link><Link href="/admin/classes"><CalendarDays aria-hidden="true" /><span><strong>Class schedule</strong><small>Weekly studio timetable</small></span><ArrowUpRight aria-hidden="true" /></Link></article></section>
      <p className="overview-note">Directory totals reflect the connected API. Schedule and payment summaries will appear when those services are connected.</p>
    </main>
  )
}
