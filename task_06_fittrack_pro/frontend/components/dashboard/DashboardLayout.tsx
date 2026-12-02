"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

import {
  Activity,
  Bell,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Users,
} from "lucide-react";
import LocalDateLabel from "./LocalDateLabel";

type DashboardRole = "admin" | "trainer" | "member";

interface DashboardLayoutProps {
  role: DashboardRole;
  children: ReactNode;
}

const roleLabels: Record<DashboardRole, string> = {
  admin: "Gym owner",
  trainer: "Trainer",
  member: "Member",
};

const navigation = {
  admin: [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Members", href: "/admin/members", icon: Users },
    { label: "Trainers", href: "/admin/trainers", icon: Dumbbell },
  ],
  trainer: [
    { label: "Overview", href: "/trainer", icon: LayoutDashboard },
    { label: "My Members", href: "/trainer/members", icon: Users },
    { label: "My Classes", href: "/trainer/classes", icon: Dumbbell },
  ],
  member: [
    { label: "Overview", href: "/member", icon: LayoutDashboard },
    { label: "My Membership", href: "/member/membership", icon: Users },
    { label: "My Classes", href: "/member/classes", icon: Dumbbell },
  ],
};

export default function DashboardLayout({
  role,
  children,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = navigation[role];

  return (
    <main
      id="main-content"
      className={`dashboard-shell ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      {/* Sidebar */}
      <aside className="sidebar" aria-label={`${role} navigation`}>
        <div className="brand-row">
          <Link className="brand" href={`/${role}`}>
            <span className="brand-mark">
              <Activity size={19} strokeWidth={2.4} />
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
            onClick={() => setSidebarCollapsed((value) => !value)}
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
            <span>{roleLabels[role]}</span>
          </div>

          <ChevronDown size={15} className="switch-chevron" />
        </div>

        <span className="nav-caption">WORKSPACE</span>

        <nav className="nav-list">
          {navItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-label={label}
              title={label}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom" />
      </aside>

      {/* Main content */}
      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>{roleLabels[role]} workspace</span>
            <ChevronRight size={14} />
            <strong>Overview</strong>
          </div>

          <div className="top-actions">
            {/* {searchOpen && (
              <label className="search-box">
                <span className="sr-only">Search</span>
                <input
                  autoFocus
                  value={searchQuery}
                  placeholder="Search..."
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }
                  }}
                />
              </label>
            )} */}

            {/* <button
              className="icon-button"
              aria-label={searchOpen ? "Close search" : "Open search"}
              onClick={() => {
                setSearchOpen((value) => !value);
                setSearchQuery("");
              }}
            >
              <Search size={18} />
            </button> */}

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span />
            </button>

            <div className="today-label">
              <span className="live-dot" />
              <LocalDateLabel />
              {/* {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })} */}
            </div>
          </div>
        </header>

        {/* Role-specific page content */}
        <div className="content-wrap">{children}</div>
      </section>
    </main>
  );
}
