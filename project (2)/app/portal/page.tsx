import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Dumbbell,
  ShieldCheck,
  Users,
} from "lucide-react";

const roles = [
  {
    name: "Member",
    eyebrow: "YOUR MEMBERSHIP",
    title: "Your training, in one place.",
    body: "See your upcoming classes, keep your routine close, and stay connected to your coaches.",
    href: "/portal/member",
    icon: Users,
    color: "sage",
  },
  {
    name: "Trainer",
    eyebrow: "YOUR COACH DESK",
    title: "A smoother day on the floor.",
    body: "Review your sessions, get to know your roster, and keep every class moving.",
    href: "/portal/trainer",
    icon: Dumbbell,
    color: "blue",
  },
];

export default function PortalGatewayPage() {
  return (
    <main id="main-content" className="portal-gateway">
      <header className="portal-topbar">
        <Link className="brand" href="/" aria-label="Return to Forme home">
          <span className="brand-mark">
            <Activity size={19} />
          </span>
          <span>
            forme<span className="brand-period">.</span>
          </span>
        </Link>
        <Link className="back-home" href="/">
          <ArrowLeft size={15} /> Back to studio
        </Link>
      </header>
      <section className="portal-intro">
        <span className="eyebrow">
          <span className="live-dot" /> NORTHSTAR STUDIO
        </span>
        <h1>
          Your Forme,
          <br />
          <em>your way.</em>
        </h1>
        <p>Choose the space made for you.</p>
      </section>
      <section className="role-grid" aria-label="Choose a portal">
        {roles.map(
          ({ name, eyebrow, title, body, href, icon: Icon, color }) => (
            <article className="role-card" key={name}>
              <div className={`role-icon ${color}`}>
                <Icon size={20} />
              </div>
              <span className="role-eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
              <p>{body}</p>
              <Link className="role-link" href={href}>
                Explore {name.toLowerCase()} preview <ArrowRight size={16} />
              </Link>
            </article>
          ),
        )}
      </section>
      <div className="portal-owner-link">
        <span>Running the studio?</span>
        <Link href="/admin">
          Open the owner dashboard <ArrowRight size={14} />
        </Link>
      </div>
      <aside className="preview-notice">
        <ShieldCheck size={16} />
        <p>
          <strong>Portal preview.</strong> These role-specific screens are
          interactive design previews. Secure sign-in and saved member or
          trainer accounts are not connected.
        </p>
      </aside>
      <div className="gateway-footer">
        <span>Northstar Studio · Sample workspace</span>
        <Link href="/">Forme home</Link>
      </div>
    </main>
  );
}
