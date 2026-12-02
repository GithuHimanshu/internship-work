import Link from "next/link";
import { ArrowDownRight, ArrowRight, CalendarDays, Check, Clock3, Dumbbell, Mail, Phone, Users } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import MemberTrainerAssignments from "@/components/dashboard/MemberTrainerAssignments";

type Role = "admin" | "trainer" | "member";
type Section = "overview" | "members" | "trainers" | "classes" | "membership" | "profile";
type RecordView = { title: string; description: string; headings: string[]; values: string[][] };

type DashboardContent = { heading: string; subheading: string; metrics: { label: string; value: string; note: string }[] };
const content: Record<Role, DashboardContent> = {
  admin: { heading: "Your gym, at a glance.", subheading: "A simple overview of members, trainers, and today’s activity.", metrics: [{ label: "Active members", value: "248", note: "Across memberships" }, { label: "Trainers", value: "12", note: "Your coaching team" }, { label: "Sessions today", value: "18", note: "Across 3 class types" }] },
  trainer: { heading: "Your coaching day.", subheading: "See who’s training and what’s coming up next.", metrics: [{ label: "My members", value: "24", note: "Current roster" }, { label: "Sessions today", value: "4", note: "Next at 10:30 AM" }, { label: "This week", value: "16", note: "Coaching sessions" }] },
  member: { heading: "Your week, at a glance.", subheading: "Check your membership and find your next session.", metrics: [{ label: "Membership", value: "Active", note: "Your plan is up to date" }, { label: "Check-ins", value: "12", note: "This month" }, { label: "Next class", value: "Today", note: "Strength · 5:30 PM" }] },
};

const records: Record<Role, Partial<Record<Section, RecordView>>> = {
  admin: {
    members: { title: "Members", description: "Member records at a glance, including contact and account status.", headings: ["Member", "Contact", "Joined", "Status"], values: [["Maya Chen", "maya@example.com · (555) 010-2431", "May 12, 2026", "Active"], ["Noah Williams", "noah@example.com · (555) 010-1140", "Apr 28, 2026", "Active"], ["Ava Patel", "ava@example.com · (555) 010-8382", "Mar 09, 2026", "Pending"]] },
    trainers: { title: "Trainers", description: "Your coaching team, with the specialties they bring to the gym.", headings: ["Trainer", "Specialization", "Experience"], values: [["Alex Thompson", "Strength training", "5 years"], ["Riley James", "Mobility", "8 years"], ["Jordan Lee", "Conditioning", "3 years"]] },
  },
  trainer: {
    members: { title: "My members", description: "A focused view of the members assigned to your coaching workspace.", headings: ["Member", "Next session", "Status"], values: [["Maya Chen", "Today · 10:30 AM", "On track"], ["Noah Williams", "Today · 12:00 PM", "On track"], ["Ava Patel", "Tomorrow · 9:00 AM", "Check in"]] },
    classes: { title: "My classes", description: "Upcoming coaching sessions for the week.", headings: ["Session", "Time", "Roster"], values: [["Strength fundamentals", "Today · 10:30 AM", "8 members"], ["Mobility & recovery", "Today · 1:00 PM", "6 members"], ["Small group training", "Tomorrow · 9:00 AM", "5 members"]] },
  },
  member: {
    membership: { title: "My membership", description: "The key details for your membership, together in one place.", headings: ["Plan", "Renewal", "Status"], values: [["Northstar monthly", "June 14", "Active"]] },
    classes: { title: "My classes", description: "Your upcoming classes and training sessions.", headings: ["Class", "When", "Coach"], values: [["Strength fundamentals", "Today · 5:30 PM", "Alex T."], ["Mobility & recovery", "Thursday · 6:00 PM", "Riley J."], ["Small group training", "Saturday · 9:00 AM", "Jordan L."]] },
  },
};

const sessions = [
  { name: "Strength fundamentals", detail: "Today · 5:30 PM", coach: "Alex T.", status: "Upcoming" },
  { name: "Mobility & recovery", detail: "Thursday · 6:00 PM", coach: "Riley J.", status: "Upcoming" },
  { name: "Small group training", detail: "Saturday · 9:00 AM", coach: "Jordan L.", status: "Upcoming" },
];

function PageHeading({ title, description }: { title: string; description: string }) {
  return <div className="mb-7"><p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#b4f179]">Good to see you</p><h1 className="text-3xl font-semibold tracking-[-.055em] sm:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-white/50 sm:text-base">{description}</p></div>;
}

function PreviewNotice() {
  return <div className="mb-6 flex items-start gap-3 rounded-xl border border-white/[.08] bg-white/[.025] px-4 py-3 text-xs leading-5 text-white/45 sm:text-sm"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#b4f179]" /><span>Preview information only. Live member and gym records will appear when the API is connected.</span></div>;
}

const memberProfile = {
  fullName: "Sam Morgan",
  phone: "(555) 010-0248",
  email: "sam@example.com",
  gender: "Prefer not to say",
  dateOfBirth: "Aug 18, 1997",
  address: "48 North Hill Rd, Austin, TX",
  emergencyContact: "Taylor Morgan · (555) 010-6684",
  joinedAt: "May 19, 2025",
  isActive: true,
  trainer: "Alex Thompson",
};

function MemberProfileDetails() {
  const groups = [
    { title: "Personal details", fields: [["Full name", memberProfile.fullName], ["Date of birth", memberProfile.dateOfBirth], ["Gender", memberProfile.gender]] },
    { title: "Contact details", fields: [["Email", memberProfile.email], ["Phone", memberProfile.phone], ["Address", memberProfile.address]] },
    { title: "Emergency contact", fields: [["Contact", memberProfile.emergencyContact]] },
    { title: "Gym details", fields: [["Member since", memberProfile.joinedAt], ["Account status", memberProfile.isActive ? "Active" : "Inactive"], ["Trainer", memberProfile.trainer]] },
  ];

  return <><PageHeading title="My profile" description="Your member information, organized in one easy-to-review place." /><PreviewNotice /><div className="grid gap-4 md:grid-cols-2">{groups.map((group) => <section key={group.title} className="rounded-2xl border border-white/[.08] bg-[#101512] p-5 sm:p-6"><h2 className="text-sm font-semibold">{group.title}</h2><dl className="mt-5 flex flex-col gap-4">{group.fields.map(([label, value]) => <div key={label} className="flex flex-col gap-1 border-b border-white/[.055] pb-3 last:border-0 last:pb-0"><dt className="text-xs text-white/40">{label}</dt><dd className="break-words text-sm text-white/80">{value || "Not added"}</dd></div>)}</dl></section>)}</div><p className="mt-4 text-xs text-white/35">Only profile details relevant to your membership are shown here. Example details are sample data.</p></>;
}

function RecordTable({ role, section }: { role: Role; section: Section }) {
  const detail = records[role][section];
  if (!detail) return null;

  return (
    <>
      <PageHeading title={detail.title} description={detail.description} />
      <PreviewNotice />
      <section className="overflow-hidden rounded-2xl border border-white/[.08] bg-[#101512]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-6"><div><h2 className="font-semibold">{detail.title}</h2><p className="mt-1 text-xs text-white/40">{detail.values.length} sample records</p></div>{role === "admin" && section === "trainers" && <Link href="/admin/trainers/new" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#b4f179] px-4 text-sm font-semibold text-[#10170c] transition hover:bg-[#c5f59a]"><span aria-hidden="true">+</span>Add trainer</Link>}</div>
        <div className="hidden overflow-x-auto sm:block"><table className="w-full min-w-[560px] text-left text-sm"><thead className="border-y border-white/[.06] bg-white/[.025] text-xs text-white/45"><tr>{detail.headings.map((heading) => <th key={heading} scope="col" className="px-5 py-3 font-medium sm:px-6">{heading}</th>)}</tr></thead><tbody className="divide-y divide-white/[.06]">{detail.values.map((row) => <tr key={row[0]} className="transition-colors hover:bg-white/[.025]">{row.map((value, index) => <td key={`${row[0]}-${index}`} className="px-5 py-4 text-white/55 sm:px-6">{index === 0 ? <span className="font-medium text-white/85">{value}</span> : index === row.length - 1 ? <span className="inline-flex items-center gap-2"><span className={`size-1.5 rounded-full ${value === "Pending" || value === "Check in" ? "bg-amber-300" : "bg-[#b4f179]"}`} />{value}</span> : value}</td>)}</tr>)}</tbody></table></div>
        <ul className="divide-y divide-white/[.06] sm:hidden">{detail.values.map((row) => <li key={`mobile-${row[0]}`} className="px-5 py-4"><p className="font-medium text-white/85">{row[0]}</p><dl className="mt-3 flex flex-col gap-2">{row.slice(1).map((value, index) => <div key={`${row[0]}-${index}`} className="flex justify-between gap-4 text-xs"><dt className="text-white/40">{detail.headings[index + 1]}</dt><dd className="text-right text-white/65">{value}</dd></div>)}</dl></li>)}</ul>
      </section>
    </>
  );
}

function SummaryCards({ metrics }: { metrics: DashboardContent["metrics"] }) {
  return <section aria-label="Summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{metrics.map((metric, index) => <article key={metric.label} className="rounded-2xl border border-white/[.08] bg-[#101512] p-5 transition duration-200 hover:border-white/[.14] sm:p-6"><div className="flex items-center justify-between"><p className="text-sm text-white/50">{metric.label}</p><span className="grid size-9 place-items-center rounded-xl bg-[#b4f179]/10 text-[#b4f179]">{index === 0 ? <Users size={17} /> : index === 1 ? <Dumbbell size={17} /> : <CalendarDays size={17} />}</span></div><p className="mt-5 text-3xl font-semibold tracking-[-.055em]">{metric.value}</p><p className="mt-1 text-xs text-white/40">{metric.note}</p></article>)}</section>;
}

function MemberProfileCard() {
  return <section className="rounded-2xl border border-white/[.08] bg-[#101512] p-5 sm:p-6"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.13em] text-[#b4f179]">Your details</p><h2 className="mt-2 text-lg font-semibold">Member profile</h2></div><span className="grid size-10 place-items-center rounded-xl bg-[#b4f179]/10 text-[#b4f179]"><Users size={17} /></span></div><dl className="mt-5 flex flex-col gap-4"><div><dt className="text-[11px] text-white/40">Full name</dt><dd className="mt-1 text-sm text-white/80">Sam Morgan</dd></div><div className="grid gap-4 sm:grid-cols-2"><div><dt className="flex items-center gap-1.5 text-[11px] text-white/40"><Mail size={12} /> Email</dt><dd className="mt-1 break-all text-sm text-white/70">sam@example.com</dd></div><div><dt className="flex items-center gap-1.5 text-[11px] text-white/40"><Phone size={12} /> Phone</dt><dd className="mt-1 text-sm text-white/70">(555) 010-0248</dd></div></div><div className="flex items-center justify-between border-t border-white/[.07] pt-4"><dt className="text-xs text-white/40">Account status</dt><dd className="inline-flex items-center gap-1.5 rounded-full bg-[#b4f179]/10 px-2.5 py-1 text-xs text-[#c5f59a]"><Check size={13} /> Active</dd></div></dl><p className="mt-4 text-[11px] text-white/30">Sample profile · private details are kept out of the overview.</p></section>;
}

function SessionList({ role }: { role: Role }) {
  const title = role === "admin" ? "Today at your gym" : role === "trainer" ? "Your next sessions" : "Your upcoming classes";
  const items = role === "admin" ? [{ name: "Strength · Maya Chen", detail: "8:30 AM · Checked in", coach: "Studio 1" }, { name: "Personal training · Noah Williams", detail: "9:15 AM · Upcoming", coach: "Studio 2" }, { name: "Mobility · Ava Patel", detail: "10:00 AM · Upcoming", coach: "Studio 1" }] : role === "trainer" ? [{ name: "Strength fundamentals", detail: "Today · 10:30 AM", coach: "8 members" }, { name: "Mobility & recovery", detail: "Today · 1:00 PM", coach: "6 members" }, { name: "Small group training", detail: "Tomorrow · 9:00 AM", coach: "5 members" }] : sessions;
  const moreHref = role === "admin" ? "/admin/members" : role === "trainer" ? "/trainer/classes" : "/member/classes";

  return <section className="overflow-hidden rounded-2xl border border-white/[.08] bg-[#101512]"><div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6"><div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-xs text-white/40">A quick look at what’s next</p></div><Link href={moreHref} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c5f59a] transition hover:gap-2.5">View all <ArrowRight size={14} /></Link></div><div className="divide-y divide-white/[.06]">{items.map((item, index) => <div key={item.name} className="flex items-center gap-3 px-5 py-3.5 sm:px-6"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#b4f179]/10 text-[#b4f179]"><CalendarDays size={16} /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white/85">{item.name}</p><p className="mt-1 truncate text-xs text-white/40">{item.detail}</p></div><span className="hidden items-center gap-1.5 text-[11px] text-white/40 sm:flex"><Clock3 size={13} />{item.coach}</span></div>)}</div><p className="border-t border-white/[.06] px-5 py-3 text-[11px] text-white/30 sm:px-6">Example schedule · sample data only</p></section>;
}

function QuickActions({ role }: { role: Role }) {
  const primary = role === "admin" ? { href: "/admin/members", label: "View members" } : role === "trainer" ? { href: "/trainer/classes", label: "View my classes" } : { href: "/member/classes", label: "Browse classes" };
  const secondary = role === "admin" ? { href: "/admin/trainers/new", label: "Add a trainer" } : role === "trainer" ? { href: "/trainer/members", label: "View my members" } : { href: "/member/membership", label: "View membership" };
  return <div className="flex flex-wrap gap-2"><Link href={primary.href} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#b4f179] px-4 text-sm font-semibold text-[#10170c] transition hover:bg-[#c5f59a]">{primary.label} <ArrowRight size={15} /></Link><Link href={secondary.href} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-4 text-sm font-medium text-white/70 transition hover:border-white/20 hover:bg-white/[.04] hover:text-white">{secondary.label} <ArrowDownRight size={15} /></Link></div>;
}

function NextStepCard({ role }: { role: Role }) {
  const href = role === "admin" ? "/admin/trainers" : role === "trainer" ? "/trainer/members" : "/member/membership";
  const label = role === "admin" ? "Review your team" : role === "trainer" ? "Check your members" : "See your membership";
  return <section className="flex flex-col justify-between rounded-2xl border border-[#b4f179]/15 bg-[#b4f179]/[.055] p-5 sm:p-6"><div><span className="grid size-10 place-items-center rounded-xl bg-[#b4f179]/10 text-[#b4f179]"><CalendarDays size={18} /></span><h2 className="mt-5 text-lg font-semibold tracking-[-.035em]">Keep the next step simple.</h2><p className="mt-2 text-sm leading-6 text-white/50">Your schedule and gym details are easy to find when you need them.</p></div><Link href={href} className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#c5f59a]">{label}<ArrowDownRight size={16} /></Link></section>;
}

export default function DashboardView({ role, section = "overview" }: { role: Role; section?: Section }) {
  const data = content[role];
  if (role === "admin" && section === "members") return <DashboardLayout role={role}><MemberTrainerAssignments /></DashboardLayout>;
  if (role === "member" && section === "profile") return <DashboardLayout role={role}><MemberProfileDetails /></DashboardLayout>;
  if (section !== "overview") return <DashboardLayout role={role}><RecordTable role={role} section={section} /></DashboardLayout>;

  return <DashboardLayout role={role}>
    <PageHeading title={data.heading} description={data.subheading} />
    <PreviewNotice />
    <SummaryCards metrics={data.metrics} />
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(280px,.8fr)]">
      <div className="flex flex-col gap-5"><QuickActions role={role} /><SessionList role={role} /></div>
      {role === "member" ? <MemberProfileCard /> : <NextStepCard role={role} />}
    </div>
  </DashboardLayout>;
}
