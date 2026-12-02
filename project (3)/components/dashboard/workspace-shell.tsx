'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Activity, Bell, CalendarDays, Check, CreditCard, LayoutDashboard, UserRoundPlus, Users, X } from 'lucide-react'

const navigation = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Members', href: '/admin/members', icon: Users },
  { label: 'Trainers', href: '/admin/trainers', icon: UserRoundPlus },
  { label: 'Classes', href: '/admin/classes', icon: CalendarDays },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
]

export function WorkspaceShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname()
  const current = navigation.find((item) => item.href === pathname) ?? navigation[0]
  const [notice, setNotice] = useState(false)

  return (
    <div className="dashboard-shell workspace-shell">
      <aside className="sidebar workspace-sidebar" aria-label="Admin navigation">
        <Link className="brand" href="/" aria-label="Forme home"><span className="brand-mark"><Activity aria-hidden="true" /></span><span>forme<span className="brand-period">.</span></span></Link>
        <div className="workspace-switcher"><span className="gym-avatar">N</span><span className="workspace-copy"><strong>Northstar Studio</strong><small>Studio workspace</small></span></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="nav-list">{navigation.map(({ label, href, icon: Icon }) => <Link key={href} className={`nav-link ${pathname === href ? 'is-active' : ''}`} href={href} aria-label={label} aria-current={pathname === href ? 'page' : undefined}><Icon aria-hidden="true" /><span>{label}</span></Link>)}</nav>
        <div className="sidebar-bottom"><p className="nav-caption">ROLE PREVIEWS</p><Link className="nav-link" href="/portal/member" aria-label="Member portal"><Users aria-hidden="true" /><span>Member portal</span></Link><Link className="nav-link" href="/portal/trainer" aria-label="Trainer portal"><UserRoundPlus aria-hidden="true" /><span>Trainer portal</span></Link><div className="profile-row"><span className="profile-avatar">JM</span><span className="profile-copy"><strong>Jordan Miles</strong><small>Studio admin</small></span></div></div>
      </aside>
      <div className="main-area">
        <header className="topbar workspace-topbar"><div className="breadcrumbs"><span>Workspace</span><span aria-hidden="true">/</span><strong>{current.label}</strong></div><div className="top-actions"><span className="workspace-status"><i /> All systems operational</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice(true)}><Bell aria-hidden="true" /></button></div></header>
        <div className="content-wrap">{children}</div>
      </div>
      {notice && <div className="toast" role="status"><span><Check aria-hidden="true" /></span>You&apos;re all caught up.<button type="button" aria-label="Dismiss notification" onClick={() => setNotice(false)}><X aria-hidden="true" /></button></div>}
    </div>
  )
}
