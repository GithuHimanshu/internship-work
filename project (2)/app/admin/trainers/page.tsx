"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Dumbbell,
  Ellipsis,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings2,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";

type Trainer = {
  name: string;
  email: string;
  specialty: string;
  initials: string;
  status: string;
};
const initialTrainers: Trainer[] = [
  {
    name: "Alex Morgan",
    email: "alex.morgan@northstar.studio",
    specialty: "Strength & Conditioning",
    initials: "AM",
    status: "Active",
  },
  {
    name: "Maya Chen",
    email: "maya.chen@northstar.studio",
    specialty: "Yoga & Mobility",
    initials: "MC",
    status: "Active",
  },
  {
    name: "Sam Rivera",
    email: "sam.rivera@northstar.studio",
    specialty: "Indoor Cycling",
    initials: "SR",
    status: "Active",
  },
];

export default function TrainersAdminPage() {
  const [trainers, setTrainers] = useState(initialTrainers);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const addTrainer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "")
      .trim()
      .toLowerCase();
    const specialty = String(data.get("specialty") || "").trim();
    if (!name || !email || !specialty) return;
    if (trainers.some((trainer) => trainer.email.toLowerCase() === email)) {
      setNotice("A trainer with this email is already on the team.");
      return;
    }
    const initials = name
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
    setTrainers((current) => [
      ...current,
      { name, email, specialty, initials, status: "Draft" },
    ]);
    setNotice(
      `${name} added to this preview. No invitation was sent or saved.`,
    );
    setFormOpen(false);
    event.currentTarget.reset();
  };
  const filteredTrainers = trainers.filter((trainer) =>
    `${trainer.name} ${trainer.email} ${trainer.specialty}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <main
      id="main-content"
      className={`dashboard-shell ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}
    >
      <aside className="sidebar" aria-label="Owner navigation">
        <div className="brand-row">
          <Link className="brand" href="/" aria-label="Forme home">
            <span className="brand-mark">
              <Activity size={19} />
            </span>
            <span>
              forme<span className="brand-period">.</span>
            </span>
          </Link>
          <button
            className="sidebar-toggle"
            aria-label={
              sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
            aria-expanded={!sidebarCollapsed}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>
        </div>
        <div className="workspace-switcher">
          <div className="gym-avatar">N</div>
          <div className="workspace-copy">
            <strong>Northstar Studio</strong>
            <span>Gym owner</span>
          </div>
          <ChevronDown size={15} className="switch-chevron" />
        </div>
        <span className="nav-caption">WORKSPACE</span>
        <nav className="nav-list">
          <Link className="nav-link" href="/admin" aria-label="Overview">
            <Activity size={17} />
            <span>Overview</span>
          </Link>
          <Link className="nav-link" href="/admin" aria-label="Members">
            <Users size={17} />
            <span>Members</span>
            <span className="nav-count">11</span>
          </Link>
          <Link className="nav-link" href="/admin" aria-label="Classes">
            <Activity size={17} />
            <span>Classes</span>
          </Link>
          {/* <Link className="nav-link" href="/admin" aria-label="Payments">
            <Activity size={17} />
            <span>Payments</span>
          </Link> */}
          <Link
            className="nav-link is-active"
            href="/admin/trainers"
            aria-label="Trainers"
            aria-current="page"
          >
            <UserRoundPlus size={17} />
            <span>Trainers</span>
          </Link>
        </nav>
        <div
          className="role-preview-links"
          aria-label="Preview role dashboards"
        >
          <span className="nav-caption">ROLE PREVIEWS</span>
          <Link
            className="nav-link"
            href="/portal/member"
            aria-label="Member dashboard preview"
            title="Member dashboard preview"
          >
            <Users size={17} />
            <span>Member preview</span>
          </Link>
          <Link
            className="nav-link"
            href="/portal/trainer"
            aria-label="Trainer dashboard preview"
            title="Trainer dashboard preview"
          >
            <Dumbbell size={17} />
            <span>Trainer preview</span>
          </Link>
        </div>
        <div className="sidebar-bottom">
          {/* <div className="support-card">
            <div className="support-icon">
              <CircleHelp size={17} />
            </div>
            <div>
              <strong>Need a hand?</strong>
              <span>We&apos;re here to help.</span>
            </div>
            <ChevronRight size={15} />
          </div> */}
          {/* <button
            className="nav-link settings-link"
            aria-label="Settings"
            onClick={() => setNotice("Settings preview selected.")}
          >
            <Settings2 size={17} />
            <span>Settings</span>
          </button> */}
          {/* <div className="profile-row">
            <div className="profile-avatar">JM</div>
            <div className="profile-copy">
              <strong>Jordan Miles</strong>
              <span>Owner account</span>
            </div>
            <Ellipsis size={19} />
          </div> */}
        </div>
      </aside>
      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">
            <Link href="/admin">Owner workspace</Link>
            <ChevronRight size={14} />
            <strong>Trainers</strong>
          </div>
          <div className="top-actions">
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
              onClick={() => setNotice("You’re all caught up.")}
            >
              <Bell size={18} />
            </button>
            <div className="today-label">
              <span className="live-dot" />
              Friday, November 27, 2026
            </div>
          </div>
        </header>
        <div className="content-wrap">
          <div className="page-heading">
            <div>
              <h1>
                Meet your trainers<span>.</span>
              </h1>
              <p>Example trainer data. Changes are not saved.</p>
            </div>
            <button
              className="primary-button"
              onClick={() => setFormOpen(!formOpen)}
            >
              <Plus size={17} /> Add a trainer
            </button>
          </div>
          <div className="trainer-admin-stats">
            <article className="trainer-admin-stat">
              <Users size={18} />
              <span>On the team</span>
              <strong>{trainers.length}</strong>
              <small>coaches in this preview</small>
            </article>
            {/* <article className="trainer-admin-stat">
              <Activity size={18} />
              <span>Class coverage</span>
              <strong>28</strong>
              <small>weekly sessions</small>
            </article> */}
            <article className="trainer-admin-stat">
              <Check size={18} />
              <span>Ready to coach</span>
              <strong>
                {
                  trainers.filter((trainer) => trainer.status === "Active")
                    .length
                }
              </strong>
              <small>active profiles</small>
            </article>
          </div>
          {formOpen && (
            <section
              className="panel trainer-form-panel"
              aria-labelledby="add-trainer-title"
            >
              <div className="trainer-form-heading">
                <div>
                  <h2 id="add-trainer-title">New trainer details</h2>
                  <p>Preview mode. No account or invitation will be created.</p>
                </div>
                <button
                  className="icon-button"
                  aria-label="Close trainer form"
                  onClick={() => setFormOpen(false)}
                >
                  <X size={17} />
                </button>
              </div>
              <form className="trainer-form" onSubmit={addTrainer}>
                <label>
                  Full name
                  <input name="name" placeholder="e.g. Jamie Parker" required />
                </label>
                <label>
                  Work email
                  <input
                    type="email"
                    name="email"
                    placeholder="jamie@northstar.studio"
                    required
                  />
                </label>
                <label>
                  Specialty
                  <select name="specialty" defaultValue="" required>
                    <option value="" disabled>
                      Select a specialty
                    </option>
                    <option>Strength & Conditioning</option>
                    <option>Yoga & Mobility</option>
                    <option>Indoor Cycling</option>
                    <option>Personal Training</option>
                    <option>Group Fitness</option>
                  </select>
                </label>
                <div className="trainer-form-actions">
                  <button
                    type="button"
                    className="form-cancel"
                    onClick={() => setFormOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="primary-button">
                    <UserRoundPlus size={15} /> Add to preview
                  </button>
                </div>
              </form>
            </section>
          )}
          <section className="panel trainer-directory">
            <div className="table-heading">
              <div>
                <h2>Trainer directory</h2>
                <p>Class coverage, specialties, and team status.</p>
              </div>
              <label className="trainer-search">
                <Search size={15} />
                <span className="sr-only">Search trainers</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search trainers"
                />
              </label>
            </div>
            <div className="trainer-directory-table">
              <div className="trainer-directory-head">
                <span>Trainer</span>
                <span>Specialty</span>
                <span>Status</span>
                <span />
              </div>
              {filteredTrainers.map((trainer) => (
                <article className="trainer-directory-row" key={trainer.email}>
                  <div className="trainer-identity">
                    <span className="trainer-avatar">{trainer.initials}</span>
                    <span>
                      <strong>{trainer.name}</strong>
                      <small>{trainer.email}</small>
                    </span>
                  </div>
                  <span className="trainer-specialty">{trainer.specialty}</span>
                  <span
                    className={`trainer-status ${trainer.status === "Active" ? "active" : "draft"}`}
                  >
                    <i />
                    {trainer.status}
                  </span>
                  <button
                    className="row-more"
                    aria-label={`Actions for ${trainer.name}`}
                    onClick={() =>
                      setNotice(
                        `Trainer actions for ${trainer.name} are available after account setup.`,
                      )
                    }
                  >
                    <Ellipsis size={18} />
                  </button>
                </article>
              ))}
            </div>
            {filteredTrainers.length === 0 && (
              <p className="trainer-empty">No trainers match “{search}”.</p>
            )}
          </section>
          <aside className="preview-notice trainer-disclaimer">
            <Activity size={16} />
            <p>
              <strong>Preview mode:</strong> trainer details added here live
              only in this browser session. Connect authentication and a
              database to save accounts and send secure invitations.
            </p>
          </aside>
        </div>
      </section>
      {notice && (
        <div className="toast" role="status">
          <span>
            <Check size={15} />
          </span>
          {notice}
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={15} />
          </button>
        </div>
      )}
    </main>
  );
}
