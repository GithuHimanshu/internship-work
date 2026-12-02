'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, Bell, CalendarDays, Heart, Users } from 'lucide-react'

type PortalHeaderProps = { role: 'member' | 'trainer'; onNotify: () => void }

const portalNavigation = {
  member: [
    { label: 'Overview', href: '/portal/member', icon: Activity },
    { label: 'My classes', href: '/portal/member/classes', icon: CalendarDays },
    { label: 'Membership', href: '/portal/member/membership', icon: Heart },
  ],
  trainer: [
    { label: 'My day', href: '/portal/trainer', icon: Activity },
    { label: 'Sessions', href: '/portal/trainer/sessions', icon: CalendarDays },
    { label: 'My members', href: '/portal/trainer/members', icon: Users },
  ],
}

export function PortalNavigation({ role }: Pick<PortalHeaderProps, 'role'>) {
  const pathname = usePathname()
  return <nav aria-label={`${role} navigation`}>{portalNavigation[role].map(({ label, href, icon: Icon }) => <Link href={href} key={href} className={pathname === href ? 'portal-nav-current' : undefined} aria-current={pathname === href ? 'page' : undefined}><Icon aria-hidden="true" />{label}</Link>)}</nav>
}

export function PortalHeader({ role, onNotify }: PortalHeaderProps) {
  return <header className="portal-app-topbar"><Link className="brand" href="/" aria-label="Forme home"><span className="brand-mark"><Activity aria-hidden="true" /></span><span>forme<span className="brand-period">.</span></span></Link><PortalNavigation role={role} /><button className="portal-bell" type="button" aria-label="Notifications" onClick={onNotify}><Bell aria-hidden="true" /><span /></button></header>
}
