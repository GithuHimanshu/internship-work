"use client";

import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Dumbbell,
  Ellipsis,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings2,
  UserRoundPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";

type Member = {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: string;
  initials: string;
  color: string;
};
type ApiMember = Record<string, unknown>;

const memberColors = ["peach", "blue", "lilac", "sage"];
const membersFetcher = async (url: string): Promise<Member[]> => {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    throw new Error(`Members request failed (${response.status})`);
  const payload: unknown = await response.json();
  const records = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
      ? ((payload as Record<string, unknown>).results ??
        (payload as Record<string, unknown>).data ??
        (payload as Record<string, unknown>).members ??
        [])
      : [];
  if (!Array.isArray(records))
    throw new Error("Members API returned an unsupported response format");

  return records
    .filter(
      (record): record is ApiMember =>
        Boolean(record) && typeof record === "object",
    )
    .map((record, index) => {
      const firstName = String(
        record.first_name ?? record.firstName ?? "",
      ).trim();
      const lastName = String(record.last_name ?? record.lastName ?? "").trim();
      const name =
        String(
          record.name ??
            record.full_name ??
            record.fullName ??
            [firstName, lastName].filter(Boolean).join(" ") ??
            "",
        ).trim() || "Unnamed member";
      const email = String(
        record.email ?? record.email_address ?? record.emailAddress ?? "",
      ).trim();
      const plan = String(
        record.plan ??
          record.membership_plan ??
          record.membershipPlan ??
          record.membership_type ??
          record.membershipType ??
          "—",
      );
      const status = String(
        record.status ??
          record.membership_status ??
          record.membershipStatus ??
          "Active",
      );
      const initials =
        name
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase() || "M";
      return {
        id: String(record.id ?? record.uuid ?? email ?? index),
        name,
        email,
        plan,
        status,
        initials,
        color: memberColors[index % memberColors.length],
      };
    });
};

const membersApiUrl = "http://127.0.0.1:8000/api/v1/members/";
const checkInPeriods = {
  "This week": {
    max: 300,
    ticks: [0, 100, 200, 300],
    days: [
      { day: "Mon", current: 130, previous: 110 },
      { day: "Tue", current: 180, previous: 165 },
      { day: "Wed", current: 240, previous: 210 },
      { day: "Thu", current: 150, previous: 135 },
      { day: "Fri", current: 220, previous: 200 },
      { day: "Sat", current: 200, previous: 180 },
      { day: "Sun", current: 128, previous: 130 },
    ],
  },
  "Last week": {
    max: 300,
    ticks: [0, 100, 200, 300],
    days: [
      { day: "Mon", current: 120, previous: 110 },
      { day: "Tue", current: 160, previous: 150 },
      { day: "Wed", current: 220, previous: 205 },
      { day: "Thu", current: 140, previous: 130 },
      { day: "Fri", current: 175, previous: 165 },
      { day: "Sat", current: 160, previous: 150 },
      { day: "Sun", current: 109, previous: 105 },
    ],
  },
  "This month": {
    max: 800,
    ticks: [0, 200, 400, 600, 800],
    days: [
      { day: "Mon", current: 580, previous: 540 },
      { day: "Tue", current: 620, previous: 585 },
      { day: "Wed", current: 680, previous: 640 },
      { day: "Thu", current: 570, previous: 545 },
      { day: "Fri", current: 660, previous: 620 },
      { day: "Sat", current: 630, previous: 600 },
      { day: "Sun", current: 528, previous: 440 },
    ],
  },
};

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Members", icon: Users },
  // { label: "Classes", icon: CalendarDays },
  { label: "Payments", icon: CreditCard },
];

export default function AdminOverviewPage() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [period, setPeriod] =
    useState<keyof typeof checkInPeriods>("This week");
  const [showAll, setShowAll] = useState(false);
  const checkInData = checkInPeriods[period];
  const currentVisits = checkInData.days.reduce(
    (total, day) => total + day.current,
    0,
  );
  const previousVisits = checkInData.days.reduce(
    (total, day) => total + day.previous,
    0,
  );
  const changePercent = (
    ((currentVisits - previousVisits) / previousVisits) *
    100
  ).toFixed(1);
  const busiestDay = checkInData.days.reduce(
    (busiest, day) => (day.current > busiest.current ? day : busiest),
    checkInData.days[0],
  );
  const [notice, setNotice] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const {
    data: members = [],
    error: membersError,
    isLoading: membersLoading,
  } = useSWR<Member[]>(membersApiUrl, membersFetcher, {
    revalidateOnFocus: true,
  });
  const filteredMembers = members.filter((member) =>
    `${member.name} ${member.email}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );
  const visibleMembers = showAll
    ? filteredMembers
    : filteredMembers.slice(0, 4);

  const announce = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  };

  return (
    <main
      id="main-content"
      className={`dashboard-shell ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}
    >
      <aside className="sidebar" aria-label="Owner navigation">
        <div className="brand-row">
          <Link className="brand" href="/" aria-label="Forme home">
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
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              aria-label={label}
              onClick={() => {
                setActiveNav(label);
                if (label !== "Overview") announce(`${label} preview selected`);
              }}
              className={`nav-link ${activeNav === label ? "is-active" : ""}`}
              aria-current={activeNav === label ? "page" : undefined}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Members" && (
                <span className="nav-count">{members.length}</span>
              )}
            </button>
          ))}
          <Link
            className="nav-link"
            href="/admin/trainers"
            aria-label="Trainers"
            title="Trainers"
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
            onClick={() => announce("Settings preview selected")}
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

      <section className="main-area" id="overview">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Owner workspace</span>
            <ChevronRight size={14} />
            <strong>{activeNav}</strong>
          </div>
          <div className="top-actions">
            {searchOpen && (
              <label className="search-box">
                <span className="sr-only">Search members by name or email</span>
                <input
                  autoFocus
                  value={searchQuery}
                  placeholder="Name or email…"
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }
                  }}
                />
              </label>
            )}
            <button
              className="icon-button"
              aria-label={searchOpen ? "Close member search" : "Search members"}
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (searchOpen) setSearchQuery("");
              }}
            >
              <Search size={18} />
            </button>
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
              onClick={() => announce("You’re all caught up")}
            >
              <Bell size={18} />
              <span />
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
                Good morning, Jordan<span>.</span>
              </h1>
              <p>
                Here&apos;s what&apos;s happening at Northstar Studio today.
              </p>
            </div>
            <button
              className="primary-button"
              onClick={() =>
                announce(
                  "Member invitations need an authentication connection to send.",
                )
              }
            >
              <Plus size={17} /> Add a member
            </button>
          </div>
          <div className="stats-grid" aria-label="Gym business performance">
            {/* <article className="stat-card">
              <div className="stat-top">
                <span>Monthly revenue</span>
                <span className="stat-icon green">
                  <Wallet size={17} />
                </span>
              </div>
              <div className="stat-value">
                <span className="metric-value">$18,420</span>
                <span className="trend positive">
                  <ArrowUpRight size={14} /> 12.8%
                </span>
              </div>
              <div className="stat-foot">vs. $16,325 last month</div>
              <div className="mini-bars" aria-hidden="true">
                {[28, 39, 32, 48, 35, 56, 43, 63, 52, 72, 58, 84].map(
                  (height, i) => (
                    <i key={i} style={{ height: `${height}%` }} />
                  ),
                )}
              </div>
            </article> */}
            <article className="stat-card">
              <div className="stat-top">
                <span>Active members</span>
                <span className="stat-icon blue">
                  <Users size={17} />
                </span>
              </div>
              <div className="stat-value">
                <span className="metric-value">
                  {/* keep this code more readable and maintainable */}
                  {members.length === 0 && !membersLoading && !membersError
                    ? ""
                    : members.length}
                  {/* {membersLoading
                    ? "Loading members from the member directory…"
                    : membersError
                      ? "Could not connect to the members API."
                      : `${members.length}`} */}
                </span>
                {/* <span className="trend positive">
                  <ArrowUpRight size={14} /> 8.2%
                </span> */}
              </div>
              {/* <div className="stat-foot"></div> */}
              <div
                className="stat-avatars"
                aria-label="Recently joined members"
              >
                {/* show only 5 avatar */}

                <span className="avatar peach">OR</span>
                <span className="avatar lilac">LS</span>
                <span className="avatar blue">PB</span>
                <span className="avatar sage">+16</span>
                <span className="avatar-plus">New faces, new energy</span>
              </div>
            </article>
            {/* <article className="stat-card">
              <div className="stat-top">
                <span>Attendance rate</span>
                <span className="stat-icon violet">
                  <Dumbbell size={17} />
                </span>
              </div>
              <div className="stat-value">
                <span className="metric-value">84.6%</span>
                <span className="trend positive">
                  <ArrowUpRight size={14} /> 3.1%
                </span>
              </div>
              <div className="stat-foot">Your members are showing up</div>
              <div className="attendance-line">
                <span style={{ width: "84.6%" }} />
              </div>
              <div className="attendance-label">
                <span>0%</span>
                <span>Target 80%</span>
                <span>100%</span>
              </div>
            </article> */}
          </div>
          {/* <section
            className="panel attendance-panel"
            aria-labelledby="attendance-title"
          >
            <div className="panel-heading">
              <div>
                <h2 id="attendance-title">Studio activity</h2>
                <p>
                  Check-ins by day, with the previous period for comparison.
                </p>
              </div>
              <div className="panel-controls">
                <div className="legend" aria-label="Chart series">
                  <span>
                    <i />
                    Current period
                  </span>
                  <span>
                    <i className="legend-previous" />
                    Previous period
                  </span>
                </div>
                <label className="period-select">
                  <span className="sr-only">Activity date range</span>
                  <select
                    value={period}
                    onChange={(event) =>
                      setPeriod(
                        event.target.value as keyof typeof checkInPeriods,
                      )
                    }
                  >
                    <option>This week</option>
                    <option>Last week</option>
                    <option>This month</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
              </div>
            </div>
            <div className="chart-summary">
              <strong>{currentVisits.toLocaleString("en-US")}</strong>
              <span>
                visits{" "}
                <b className="trend positive">
                  <ArrowUpRight size={13} /> {changePercent}%
                </b>
              </span>
              <span className="summary-period">
                Compared to{" "}
                {period === "This week"
                  ? "last week"
                  : period === "Last week"
                    ? "the prior week"
                    : "last month"}
              </span>
            </div>
            <div className="chart">
              <svg
                role="img"
                aria-label={`Check-ins by day for ${period.toLowerCase()}, totaling ${currentVisits.toLocaleString("en-US")}; ${busiestDay.day} is busiest.`}
                viewBox="0 0 700 180"
                preserveAspectRatio="none"
              >
                {checkInData.ticks.map((tick) => {
                  const y = 148 - (tick / checkInData.max) * 120;
                  return (
                    <g key={tick}>
                      <line
                        x1="48"
                        y1={y}
                        x2="680"
                        y2={y}
                        stroke="#e8ece8"
                        strokeDasharray="2 3"
                      />
                      <text x="36" y={y + 4} textAnchor="end">
                        {tick}
                      </text>
                    </g>
                  );
                })}
                {checkInData.days.map((day, index) => {
                  const center = 82 + index * 88;
                  const currentHeight = (day.current / checkInData.max) * 120;
                  const previousHeight = (day.previous / checkInData.max) * 120;
                  return (
                    <g key={day.day}>
                      <rect
                        x={center - 18}
                        y={148 - previousHeight}
                        width="14"
                        height={previousHeight}
                        fill="#dce3de"
                      />
                      <rect
                        x={center + 3}
                        y={148 - currentHeight}
                        width="14"
                        height={currentHeight}
                        fill="#285744"
                      />
                      <text x={center} y="171" textAnchor="middle">
                        {day.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="chart-foot">
              <span>
                <i className="chart-dot" />
                Peak check-in <strong>Wednesday, 6:00 PM</strong>
              </span>
              <span>
                Average visit duration <strong>58 min</strong>
              </span>
            </div>
          </section> */}
          <section className="bottom-grid">
            <div className="panel members-panel">
              <div className="table-heading">
                <div>
                  <h2>{showAll ? "All members" : "Recent members"}</h2>
                  <p>
                    {membersLoading
                      ? "Loading members from the member directory…"
                      : membersError
                        ? "Could not connect to the members API."
                        : `${members.length} members in the directory.`}
                  </p>
                </div>
                <button
                  className="text-button"
                  onClick={() => {
                    setActiveNav("Members");
                    setShowAll(!showAll);
                  }}
                >
                  {showAll ? "Show recent" : "View all members"}
                  <ChevronRight size={15} />
                </button>
              </div>
              <div className="member-table" aria-busy={membersLoading}>
                <div className="table-head">
                  <span>Member</span>
                  <span>Plan</span>
                  <span>Status</span>
                  <span />
                </div>
                {membersLoading ? (
                  <p className="member-empty-state" role="status">
                    Fetching members…
                  </p>
                ) : membersError ? (
                  <p className="member-empty-state" role="alert">
                    Unable to load members. Check that the API is running and
                    allows requests from this preview.
                  </p>
                ) : visibleMembers.length === 0 ? (
                  <p className="member-empty-state" role="status">
                    {searchQuery
                      ? `No members match “${searchQuery}”.`
                      : "No members were returned by the API."}
                  </p>
                ) : (
                  visibleMembers.map((member) => (
                    <div className="member-row" key={member.id}>
                      <div className="member-identity">
                        <span className={`avatar ${member.color}`}>
                          {member.initials}
                        </span>
                        <span>
                          <strong>{member.name}</strong>
                          <small>{member.email || "No email provided"}</small>
                        </span>
                      </div>
                      <span className="plan-label">{member.plan}</span>
                      <span
                        className={`status ${member.status.toLowerCase() === "active" ? "status-active" : "status-due"}`}
                      >
                        <i />
                        {member.status}
                      </span>

                      <button
                        className="row-more"
                        aria-label={`More options for ${member.name}`}
                        onClick={() =>
                          announce(`Member options for ${member.name}`)
                        }
                      >
                        <Ellipsis size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
            {/* <aside className="panel schedule-panel">
              <div className="schedule-title">
                <div>
                  <h2>Today&apos;s classes</h2>
                </div>
                <span className="date-chip">Nov 27</span>
              </div>
              <div className="class-list">
                <article className="class-item">
                  <div className="class-time">
                    <strong>9:30</strong>
                    <span>AM</span>
                  </div>
                  <div className="class-rule" />
                  <div className="class-details">
                    <strong>Strength &amp; Conditioning</strong>
                    <span>with Alex Morgan · Studio A</span>
                    <div className="class-capacity">
                      <div>
                        <i style={{ width: "76%" }} />
                      </div>
                      <small>19 / 25</small>
                    </div>
                  </div>
                </article>
                <article className="class-item">
                  <div className="class-time">
                    <strong>12:00</strong>
                    <span>PM</span>
                  </div>
                  <div className="class-rule lavender" />
                  <div className="class-details">
                    <strong>Slow Flow Yoga</strong>
                    <span>with Maya Chen · Studio B</span>
                    <div className="class-capacity">
                      <div>
                        <i style={{ width: "56%" }} />
                      </div>
                      <small>14 / 25</small>
                    </div>
                  </div>
                </article>
                <article className="class-item">
                  <div className="class-time">
                    <strong>5:30</strong>
                    <span>PM</span>
                  </div>
                  <div className="class-rule blue-rule" />
                  <div className="class-details">
                    <strong>Cycle: After Hours</strong>
                    <span>with Sam Rivera · Ride Room</span>
                    <div className="class-capacity">
                      <div>
                        <i style={{ width: "92%" }} />
                      </div>
                      <small>23 / 25</small>
                    </div>
                  </div>
                </article>
              </div>
              <button
                className="schedule-link"
                onClick={() => {
                  setActiveNav("Classes");
                  announce("Full class schedule selected");
                }}
              >
                Open class schedule
                <ChevronRight size={15} />
              </button>
            </aside> */}
          </section>
          <footer className="footer-note">
            <span>Member directory data loads from the connected API.</span>
            <span>
              Forme Studio Management <span className="footer-dot">·</span>{" "}
              Preview
            </span>
          </footer>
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
