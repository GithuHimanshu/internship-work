"use client";

import { useState, type FormEvent } from "react";
import { Activity, CalendarDays, Check, Mail, MapPin, PencilLine, Phone, Save, ShieldCheck, UserRound, X } from "lucide-react";
import type { ReactNode } from "react";

type Profile = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  emergencyContact: string;
};

const initialProfile: Profile = {
  fullName: "Sam Morgan",
  dateOfBirth: "1997-08-18",
  gender: "Prefer not to say",
  email: "sam@example.com",
  phone: "(555) 010-0248",
  address: "48 North Hill Rd, Austin, TX",
  emergencyContact: "Taylor Morgan · (555) 010-6684",
};

const fieldClassName = "mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#0b100d] px-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b4f179]/60 focus:ring-2 focus:ring-[#b4f179]/10";

function formatDate(value: string) {
  if (!value) return "Not added";
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

function DetailCard({ title, icon: Icon, children }: { title: string; icon: typeof UserRound; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/[.08] bg-[#101512] p-5 sm:p-6">
      <div className="flex items-center gap-3 border-b border-white/[.06] pb-4">
        <span className="grid size-9 place-items-center rounded-xl bg-[#b4f179]/10 text-[#b4f179]"><Icon size={16} /></span>
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-white/40">{label}</dt>
      <dd className="mt-1 break-words text-sm text-white/85">{value || "Not added"}</dd>
    </div>
  );
}

export default function MemberProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  function updateField(field: keyof Profile, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setSaved(false);
  }

  function startEditing() {
    setDraft(profile);
    setSaved(false);
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraft(profile);
    setIsEditing(false);
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfile(draft);
    setIsEditing(false);
    setSaved(true);
  }

  return (
    <div>
      <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#b4f179]">Your account</p>
          <h1 className="text-3xl font-semibold tracking-[-.055em] sm:text-4xl">My profile</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50 sm:text-base">Keep your personal and contact details up to date.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isEditing ? (
            <>
              <button type="button" onClick={cancelEditing} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 text-sm font-medium text-white/70 transition hover:bg-white/[.05] hover:text-white"><X size={15} />Cancel</button>
              <button type="submit" form="member-profile-form" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#b4f179] px-4 text-sm font-semibold text-[#10170c] transition hover:bg-[#c5f59a]"><Save size={15} />Save changes</button>
            </>
          ) : (
            <button type="button" onClick={startEditing} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#b4f179] px-4 text-sm font-semibold text-[#10170c] transition hover:bg-[#c5f59a]"><PencilLine size={15} />Edit profile</button>
          )}
        </div>
      </div>

      <section className="mb-5 flex flex-col gap-4 rounded-2xl border border-white/[.08] bg-gradient-to-br from-[#151d17] to-[#101512] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-[#b4f179]/20 bg-[#b4f179]/10 text-lg font-semibold text-[#c5f59a]">{profile.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</div>
          <div className="min-w-0"><p className="truncate text-lg font-semibold">{profile.fullName}</p><p className="mt-1 truncate text-sm text-white/45">{profile.email}</p></div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b4f179]/15 bg-[#b4f179]/[.08] px-3 py-1.5 text-xs font-medium text-[#c5f59a]"><Check size={13} />Active member</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[.08] px-3 py-1.5 text-xs text-white/55"><ShieldCheck size={13} />Member since May 2025</span>
        </div>
      </section>

      {saved && <p role="status" aria-live="polite" className="mb-4 rounded-xl border border-[#b4f179]/20 bg-[#b4f179]/[.07] px-4 py-3 text-sm text-[#c5f59a]">Profile updated in this preview.</p>}

      {isEditing ? (
        <form id="member-profile-form" onSubmit={saveProfile} className="grid gap-4 md:grid-cols-2">
          <DetailCard title="Personal details" icon={UserRound}>
            <label className="block text-xs text-white/55">Full name<input required maxLength={80} autoComplete="name" value={draft.fullName} onChange={(event) => updateField("fullName", event.target.value)} className={fieldClassName} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs text-white/55">Date of birth<input type="date" value={draft.dateOfBirth} onChange={(event) => updateField("dateOfBirth", event.target.value)} className={fieldClassName} /></label>
              <label className="block text-xs text-white/55">Gender<select value={draft.gender} onChange={(event) => updateField("gender", event.target.value)} className={fieldClassName}><option>Prefer not to say</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Self-describe</option></select></label>
            </div>
          </DetailCard>
          <DetailCard title="Contact details" icon={Mail}>
            <label className="block text-xs text-white/55">Email address<input required type="email" autoComplete="email" value={draft.email} onChange={(event) => updateField("email", event.target.value)} className={fieldClassName} /></label>
            <label className="block text-xs text-white/55">Phone number<input type="tel" autoComplete="tel" value={draft.phone} onChange={(event) => updateField("phone", event.target.value)} className={fieldClassName} /></label>
            <label className="block text-xs text-white/55">Home address<textarea rows={2} autoComplete="street-address" value={draft.address} onChange={(event) => updateField("address", event.target.value)} className={`${fieldClassName} resize-y py-3`} /></label>
          </DetailCard>
          <DetailCard title="Emergency contact" icon={Phone}>
            <label className="block text-xs text-white/55">Name and phone<input value={draft.emergencyContact} onChange={(event) => updateField("emergencyContact", event.target.value)} className={fieldClassName} /></label>
            <p className="text-xs leading-5 text-white/35">This contact is only used if the gym needs to reach someone on your behalf.</p>
          </DetailCard>
          <DetailCard title="Membership details" icon={Activity}>
            <ReadOnlyField label="Member since" value="May 19, 2025" />
            <ReadOnlyField label="Assigned trainer" value="Alex Thompson" />
            <p className="text-xs leading-5 text-white/35">For membership or trainer changes, please contact the gym team.</p>
          </DetailCard>
        </form>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <DetailCard title="Personal details" icon={UserRound}>
            <ReadOnlyField label="Full name" value={profile.fullName} />
            <div className="grid gap-4 sm:grid-cols-2"><ReadOnlyField label="Date of birth" value={formatDate(profile.dateOfBirth)} /><ReadOnlyField label="Gender" value={profile.gender} /></div>
          </DetailCard>
          <DetailCard title="Contact details" icon={Mail}>
            <ReadOnlyField label="Email address" value={profile.email} />
            <div className="grid gap-4 sm:grid-cols-2"><ReadOnlyField label="Phone number" value={profile.phone} /><ReadOnlyField label="Home address" value={profile.address} /></div>
          </DetailCard>
          <DetailCard title="Emergency contact" icon={Phone}>
            <ReadOnlyField label="Name and phone" value={profile.emergencyContact} />
            <p className="text-xs leading-5 text-white/35">This contact is only used if the gym needs to reach someone on your behalf.</p>
          </DetailCard>
          <DetailCard title="Membership details" icon={CalendarDays}>
            <ReadOnlyField label="Member since" value="May 19, 2025" />
            <div className="flex items-start gap-2 text-xs leading-5 text-white/40"><MapPin size={14} className="mt-0.5 shrink-0" />Assigned trainer: Alex Thompson</div>
          </DetailCard>
        </div>
      )}
      <p className="mt-5 text-xs leading-5 text-white/35">Demo profile with sample details. Updates are temporary in this preview and reset when you reload.</p>
    </div>
  );
}
