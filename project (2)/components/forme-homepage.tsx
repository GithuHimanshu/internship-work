import Image from 'next/image'
import Link from 'next/link'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Dumbbell,
  Users,
} from 'lucide-react'

const roles = [
  {
    label: '01 / OWNER',
    title: 'See the whole studio.',
    detail: 'Check attendance, keep an eye on your roster, and know what is happening today.',
    href: '/admin',
    action: 'Explore owner view',
    icon: Activity,
  },
  {
    label: '02 / TRAINER',
    title: 'Make class time count.',
    detail: 'Keep your daily sessions and member check-ins close at hand.',
    href: '/portal/trainer',
    action: 'Explore trainer view',
    icon: Dumbbell,
  },
  {
    label: '03 / MEMBER',
    title: 'Keep the routine going.',
    detail: 'Find upcoming sessions and manage a training week in one simple view.',
    href: '/portal/member',
    action: 'Explore member view',
    icon: Users,
  },
]

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Forme home">
      <span className="brand-mark"><Activity size={18} strokeWidth={2.3} /></span>
      <span>forme<span className="brand-period">.</span></span>
    </Link>
  )
}

function WorkspacePreview() {
  return (
    <figure className="home-workspace-preview">
      <Image
        className="workspace-preview-image"
        src="/images/owner-workspace-preview.jpg"
        alt="Forme owner dashboard preview showing studio activity, member records, and today’s classes"
        width={1440}
        height={900}
        priority
        sizes="(max-width: 900px) 100vw, 58vw"
      />
      <figcaption>Example dashboard data. Explore the interactive preview.</figcaption>
    </figure>
  )
}

function RoleLinks() {
  return (
    <div className="role-preview-grid">
      {roles.map(({ label, title, detail, href, action, icon: Icon }) => (
        <article className="role-preview-item" key={label}>
          <div className="role-preview-topline">
            <span className="role-preview-icon"><Icon size={17} strokeWidth={1.8} /></span>
            <span>{label}</span>
          </div>
          <h3>{title}</h3>
          <p>{detail}</p>
          <Link href={href}>{action}<ArrowUpRight size={15} /></Link>
        </article>
      ))}
    </div>
  )
}

export function FormeHomepage() {
  return (
    <main id="main-content" className="home-landing">
      <header className="home-header">
        <Brand />
        <nav aria-label="Main navigation" className="home-nav">
          <a href="#workspace">Workspace</a>
          <a href="#roles">For every role</a>
        </nav>
        <div className="home-header-actions">
          <Link className="home-signin" href="/portal">Portal previews</Link>
          <Link className="home-button home-button-small" href="/admin">Explore the workspace<ArrowRight size={15} /></Link>
        </div>
        <Link className="home-mobile-link" href="/portal" aria-label="Open portal previews"><ArrowUpRight size={19} /></Link>
      </header>

      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <div className="home-overline"><span />STUDIO OPERATIONS, MADE CLEAR</div>
          <h1 id="home-title">A whole studio,<br />in one <em>clear view.</em></h1>
          <p>Keep memberships, class schedules, attendance, and trainer rosters in one calm workspace built around the way a gym runs.</p>
          <div className="home-hero-actions">
            <Link className="home-button" href="/admin">Explore the owner view<ArrowRight size={16} /></Link>
            <Link className="home-text-link" href="#roles">Find your portal<ArrowDownRight size={16} /></Link>
          </div>
          <div className="home-hero-note"><span className="note-rule" />A working product preview, with sample studio data.</div>
        </div>
        <div className="home-hero-art" id="workspace"><WorkspacePreview /></div>
      </section>

      <div className="home-role-ribbon" aria-label="Forme workspace roles">
        <span>ONE STUDIO</span><i />
        <span>OWNER</span><i />
        <span>TRAINER</span><i />
        <span>MEMBER</span><i />
        <span>ONE CLEARER DAY</span>
      </div>

      <section className="home-workflow-section" aria-labelledby="workflow-title">
        <div className="home-section-heading">
          <span className="home-section-label">THE DAILY WORK</span>
          <h2 id="workflow-title">Less switching.<br /><em>More time on the floor.</em></h2>
          <p>Studio operations touch everyone. Give each part of the day a clear place to land.</p>
        </div>
        <div className="home-workflow-list">
          <article><span>01</span><CalendarDays size={20} /><div><h3>Keep classes in view</h3><p>See the schedule, coach, room, and capacity without losing the shape of the day.</p></div><ArrowUpRight size={17} /></article>
          <article><span>02</span><Users size={20} /><div><h3>Know your people</h3><p>Keep member details and trainer rosters easy to scan when the studio gets busy.</p></div><ArrowUpRight size={17} /></article>
          <article><span>03</span><Activity size={20} /><div><h3>Read the room</h3><p>Use attendance and studio activity to understand how the week is moving.</p></div><ArrowUpRight size={17} /></article>
        </div>
      </section>

      <section className="home-people-section" aria-labelledby="people-title">
        <div className="home-people-image-wrap">
          <Image
            src="/images/forme-studio-hero.png"
            alt="An inviting neighborhood training studio, ready for a coached strength session"
            width={1200}
            height={900}
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <span>THE SPACE IS FOR PEOPLE</span>
        </div>
        <div className="home-people-copy">
          <span className="home-section-label">ONE STUDIO, EVERY ROLE</span>
          <h2 id="people-title">The details change.<br /><em>The day stays connected.</em></h2>
          <p>Owners, trainers, and members each need a different starting point. Forme gives every role a dedicated view, while keeping the studio experience familiar.</p>
          <Link className="home-text-link" href="/portal">See all portal previews<ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="home-roles-section" id="roles" aria-labelledby="roles-title">
        <div className="home-roles-heading">
          <div><span className="home-section-label">STEP INSIDE</span><h2 id="roles-title">Choose your point of view.</h2></div>
          <p>These interactive previews use sample information. No account or studio data is saved.</p>
        </div>
        <RoleLinks />
      </section>

      <section className="home-closeout">
        <div><span className="home-section-label">A CLEARER PLACE TO START</span><h2>Take a look around.</h2></div>
        <Link className="home-button home-button-light" href="/admin">Open the owner workspace<ArrowRight size={16} /></Link>
      </section>

      <footer className="home-footer">
        <Brand />
        <p>Studio operations, with people at the center.</p>
        <div><Link href="/admin">Owner view</Link><Link href="/portal/trainer">Trainer view</Link><Link href="/portal/member">Member view</Link><Link href="/portal">All previews</Link></div>
        <span>Forme · Product preview</span>
      </footer>
    </main>
  )
}
