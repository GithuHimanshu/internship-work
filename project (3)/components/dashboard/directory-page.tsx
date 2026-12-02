'use client'

import { useMemo, useState } from 'react'
import { AlertCircle, RefreshCw, Search, Users } from 'lucide-react'
import type { DirectoryEntry } from '@/lib/api/schemas'

type DirectoryPageProps = {
  title: string
  description: string
  kind: 'members' | 'trainers'
  entries?: DirectoryEntry[]
  isLoading: boolean
  error?: Error | null
  onRefresh: () => void
}

export function DirectoryPage({ title, description, kind, entries = [], isLoading, error, onRefresh }: DirectoryPageProps) {
  const [search, setSearch] = useState('')
  const visibleEntries = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query ? entries.filter((entry) => `${entry.name} ${entry.email} ${entry.plan} ${entry.status}`.toLowerCase().includes(query)) : entries
  }, [entries, search])
  const detailHeading = kind === 'members' ? 'Membership' : 'Specialty'

  return (
    <main id="main-content" className="directory-page">
      <header className="directory-heading">
        <div>
          <span className="directory-eyebrow">STUDIO DIRECTORY</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="directory-count"><Users aria-hidden="true" /><span>{entries.length}</span><small>{kind}</small></div>
      </header>

      <section className="directory-card" aria-labelledby="directory-table-title">
        <div className="directory-toolbar">
          <div><h2 id="directory-table-title">All {kind}</h2><p>Search and review your studio directory.</p></div>
          <label className="directory-search"><Search aria-hidden="true" /><span className="sr-only">Search {kind}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${kind.toLowerCase()}…`} /></label>
          <button className="directory-refresh" type="button" onClick={onRefresh} disabled={isLoading} aria-label={`Refresh ${kind}`}><RefreshCw aria-hidden="true" /> Refresh</button>
        </div>

        {error ? (
          <div className="directory-state directory-error" role="alert"><AlertCircle aria-hidden="true" /><div><strong>We couldn&apos;t load the {kind}.</strong><p>{error.message || 'Check that the API is running and allows requests from this preview.'}</p></div></div>
        ) : isLoading ? (
          <div className="directory-state" role="status"><span className="directory-spinner" />Loading {kind}…</div>
        ) : visibleEntries.length === 0 ? (
          <div className="directory-state"><Users aria-hidden="true" /><span>{search ? `No ${kind} match “${search}”.` : `No ${kind} found yet.`}</span></div>
        ) : (
          <div className="directory-table-wrap"><table className="directory-table"><thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">{detailHeading}</th><th scope="col">Status</th></tr></thead><tbody>{visibleEntries.map((entry) => <tr key={entry.id}><td><div className="directory-person"><span className="directory-avatar">{entry.initials}</span><strong>{entry.name}</strong></div></td><td>{entry.email || '—'}</td><td>{entry.plan}</td><td><span className={`directory-status ${entry.status.toLowerCase() === 'active' ? 'is-active' : ''}`}><i />{entry.status}</span></td></tr>)}</tbody></table></div>
        )}
        {!error && !isLoading && <footer className="directory-footer">Showing {visibleEntries.length} of {entries.length} {kind}</footer>}
      </section>
    </main>
  )
}
