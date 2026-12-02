'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, Clock3, Heart, Users } from 'lucide-react'
import { PortalHeader } from '@/components/dashboard/portal-header'
import { useMembers } from '@/lib/queries/directories'

type PortalSubpageProps = { role: 'member' | 'trainer'; section: 'classes' | 'membership' | 'sessions' | 'members' }

const sessions = [
  { time: '9:30 AM', name: 'Strength & Conditioning', place: 'Studio A', coach: 'Alex Morgan' },
  { time: '12:00 PM', name: 'Slow Flow Yoga', place: 'Studio B', coach: 'Maya Chen' },
  { time: '5:30 PM', name: 'Cycle: After Hours', place: 'Ride Room', coach: 'Sam Rivera' },
]

export function PortalSubpage({ role, section }: PortalSubpageProps) {
  const [notice, setNotice] = useState('')
  const membersQuery = useMembers(role === 'trainer' && section === 'members')
  const memberDirectory = membersQuery.data ?? []
  const title = section === 'classes' ? 'Your classes' : section === 'membership' ? 'Your membership' : section === 'sessions' ? 'Your sessions' : 'Your members'
  const description = role === 'member' ? 'Everything you need to keep your routine feeling good.' : 'Your coaching day, with the people you support.'

  return <main id="main-content" className="portal-subpage"><PortalHeader role={role} onNotify={() => setNotice('You’re all caught up.')} />{notice && <p className="portal-state" role="status">{notice}</p>}<header className="portal-subpage-heading"><span className="directory-eyebrow">{role === 'member' ? 'MEMBER SPACE' : 'COACH SPACE'}</span><h1>{title}</h1><p>{description}</p></header>
    {section === 'members' ? <section className="portal-subpage-card"><div className="portal-subpage-card-heading"><div><h2>Member roster</h2><p>Names loaded from the studio member directory.</p></div><Users aria-hidden="true" /></div>{membersQuery.isLoading ? <p className="portal-state" role="status">Loading members…</p> : membersQuery.isError ? <p className="portal-state" role="alert">Members could not be loaded. Check the API connection.</p> : memberDirectory.length ? <ul className="portal-member-list">{memberDirectory.map((member) => <li key={member.id}><span className="directory-avatar">{member.initials}</span><span><strong>{member.name}</strong><small>{member.email || 'Member'}</small></span><span className="directory-status is-active"><i />{member.status}</span></li>)}</ul> : <p className="portal-state">No members found yet.</p>}</section> : section === 'membership' ? <section className="portal-subpage-card membership-summary"><span className="membership-mark"><Heart aria-hidden="true" /></span><span className="directory-eyebrow">YOUR CURRENT PLAN</span><h2>Northstar Performance</h2><p>Unlimited studio access with classes and recovery sessions included.</p><div><span>Next renewal</span><strong>November 30, 2026</strong></div><div><span>Membership status</span><strong className="membership-active"><Check aria-hidden="true" /> Active</strong></div></section> : <section className="portal-subpage-card"><div className="portal-subpage-card-heading"><div><h2>{role === 'member' ? 'Upcoming classes' : 'Today at the studio'}</h2><p>Friday, November 27 · Three sessions</p></div><CalendarDays aria-hidden="true" /></div><ul className="portal-session-list">{sessions.map((session) => <li key={session.name}><span className="portal-session-time"><Clock3 aria-hidden="true" />{session.time}</span><span><strong>{session.name}</strong><small>{role === 'member' ? `Coach ${session.coach} · ${session.place}` : `${session.place} · ${session.coach}`}</small></span>{role === 'member' && <button type="button" className="portal-session-action" aria-label={`View ${session.name}`}><ArrowUpRight aria-hidden="true" /></button>}</li>)}</ul></section>}
    <Link className="portal-subpage-back" href={role === 'member' ? '/portal/member' : '/portal/trainer'}>Back to {role === 'member' ? 'member' : 'trainer'} overview</Link>
  </main>
}
