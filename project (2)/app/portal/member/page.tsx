"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Dumbbell,
  Heart,
  MapPin,
  MoreHorizontal,
  Sparkles,
  Users,
} from "lucide-react";

const sessions = [
  {
    day: "MON",
    date: "30",
    time: "9:30 AM",
    name: "Strength Foundations",
    coach: "Alex Morgan",
    room: "Studio A",
    spots: "6 spots left",
    icon: Dumbbell,
    tone: "sage",
  },
  {
    day: "TUE",
    date: "01",
    time: "5:30 PM",
    name: "Cycle: After Hours",
    coach: "Sam Rivera",
    room: "Ride Room",
    spots: "3 spots left",
    icon: Activity,
    tone: "peach",
  },
  {
    day: "WED",
    date: "02",
    time: "12:00 PM",
    name: "Slow Flow Yoga",
    coach: "Maya Chen",
    room: "Studio B",
    spots: "9 spots left",
    icon: Sparkles,
    tone: "lilac",
  },
];

export default function MemberPortalPage() {
  const [booked, setBooked] = useState<string[]>(["Strength Foundations"]);
  const [notice, setNotice] = useState("");
  const toggleBooking = (name: string) => {
    setBooked((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
    setNotice(
      booked.includes(name)
        ? `You’re off the list for ${name}.`
        : `You’re on the list for ${name}.`,
    );
  };
  return (
    <main id="main-content" className="member-portal">
      <header className="portal-app-topbar">
        <Link className="brand" href="/" aria-label="Forme home">
          <span className="brand-mark">
            <Activity size={19} />
          </span>
          <span>
            forme<span className="brand-period">.</span>
          </span>
        </Link>
        <nav aria-label="Member navigation">
          <a className="portal-nav-current" href="#overview">
            <Activity size={15} /> Overview
          </a>
          <a href="#schedule">
            <CalendarDays size={15} /> My classes
          </a>
          <a href="#community">
            <Heart size={15} /> Community
          </a>
        </nav>
        <button
          className="portal-bell"
          aria-label="Notifications"
          onClick={() => setNotice("You’re all caught up.")}
        >
          <Bell size={18} />
          <span />
        </button>
      </header>
      <section className="member-welcome" id="overview">
        <div>
          <Link className="portal-back" href="/portal">
            <ArrowLeft size={14} /> All portals
          </Link>
          <div className="eyebrow">
            <span className="live-dot" /> MEMBER PREVIEW · SAMPLE DATA
          </div>
          <h1>
            Good to see you,
            <br />
            <em>Olivia.</em>
          </h1>
          <p>Your next good hour is already waiting.</p>
        </div>
        <div className="member-plan-card">
          <span className="member-plan-icon">
            <Heart size={18} />
          </span>
          <div>
            <span>YOUR MEMBERSHIP</span>
            <strong>Northstar Performance</strong>
            <small>Renews November 30, 2026</small>
          </div>
          <ChevronRight size={16} />
        </div>
      </section>
      <div className="member-portal-grid">
        <section className="member-main-column">
          <article className="member-hero-card">
            <div className="member-card-meta">
              <span>YOUR WEEK, WELL SPENT</span>
              <span>WEEK 48</span>
            </div>
            <h2>
              You&apos;re building
              <br />a good rhythm.
            </h2>
            <p>Two sessions in. Keep showing up for you.</p>
            <div
              className="week-progress"
              aria-label="2 of 3 weekly sessions complete"
            >
              <i />
              <i />
              <i className="empty" />
              <i className="empty" />
              <i className="empty" />
              <span>2 / 3 sessions</span>
            </div>
            <div className="member-card-decoration" aria-hidden="true">
              <Activity size={76} strokeWidth={0.8} />
            </div>
          </article>
          <section className="member-schedule" id="schedule">
            <div className="portal-section-heading">
              <div>
                <span className="section-kicker">Make time for you</span>
                <h2>Coming up</h2>
              </div>
              <button
                className="portal-text-button"
                onClick={() => setNotice("Showing your full schedule preview.")}
              >
                Full schedule <ArrowRight size={14} />
              </button>
            </div>
            <div className="member-session-list">
              {sessions.map(
                ({
                  day,
                  date,
                  time,
                  name,
                  coach,
                  room,
                  spots,
                  icon: Icon,
                  tone,
                }) => {
                  const isBooked = booked.includes(name);
                  return (
                    <article className="member-session" key={name}>
                      <div className="session-date">
                        <span>{day}</span>
                        <strong>{date}</strong>
                      </div>
                      <div className={`session-icon ${tone}`}>
                        <Icon size={17} />
                      </div>
                      <div className="session-info">
                        <span>
                          {time} <i /> {room}
                        </span>
                        <strong>{name}</strong>
                        <small>
                          with {coach} · {spots}
                        </small>
                      </div>
                      <button
                        className={`session-action ${isBooked ? "booked" : ""}`}
                        onClick={() => toggleBooking(name)}
                        aria-label={`${isBooked ? "Cancel" : "Book"} ${name}`}
                      >
                        {isBooked ? (
                          <>
                            <Check size={14} />
                            <span>Booked</span>
                          </>
                        ) : (
                          <>
                            <PlusIcon />
                            <span>Book</span>
                          </>
                        )}
                      </button>
                    </article>
                  );
                },
              )}
            </div>
          </section>
        </section>
        <aside className="member-side-column">
          <article className="member-coach-card">
            <div className="section-kicker">A NOTE FROM YOUR COACH</div>
            <div className="coach-person">
              <div className="coach-avatar">AM</div>
              <div>
                <strong>Alex Morgan</strong>
                <span>Your strength coach</span>
              </div>
              <MoreHorizontal size={18} />
            </div>
            <p>
              “You showed up for yourself twice this week. That&apos;s how
              strength starts. See you Monday?”
            </p>
            <span className="coach-time">Yesterday · 4:42 PM</span>
          </article>
          <article className="member-stat-card">
            <span className="member-stat-icon">
              <Users size={17} />
            </span>
            <div>
              <span>YOUR COMMUNITY</span>
              <strong>12 workouts</strong>
              <small>with your Forme crew this month</small>
            </div>
            <div className="community-progress">
              <span style={{ width: "70%" }} />
            </div>
            <span className="community-foot">
              <span>Nice work, Olivia.</span>
              <span>+3 this month</span>
            </span>
          </article>
          <div className="member-help">
            <MapPin size={16} />
            <span>
              Need a hand?{" "}
              <a href="mailto:hello@forme.studio">Talk to your studio</a>
            </span>
          </div>
        </aside>
      </div>
      {notice && (
        <div className="toast" role="status">
          <span>
            <Check size={15} />
          </span>
          {notice}
          <button aria-label="Dismiss" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
      <footer className="portal-app-footer">
        <span>Made for the people who move people.</span>
        <Link href="/">Forme Studio</Link>
      </footer>
    </main>
  );
}

function PlusIcon() {
  return (
    <span className="plus-symbol" aria-hidden="true">
      +
    </span>
  );
}
