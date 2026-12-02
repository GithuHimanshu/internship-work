"use client";

import { useState } from "react";
import useSWR from "swr";
import { Check, ChevronDown, Dumbbell, UserRound } from "lucide-react";
import { assignTrainer, getMembers, getTrainers, type Member, type Trainer } from "@/lib/members-api";

function getMessage(error: unknown) {
  return error instanceof Error ? error.message : "Kuchh galat ho gaya. Dobara try karein.";
}

function PageHeading() {
  return (
    <div className="mb-7">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#b4f179]">Member management</p>
      <h1 className="text-3xl font-semibold tracking-[-.055em] sm:text-4xl">Members</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50 sm:text-base">Assign each member a trainer and keep their coaching relationship up to date.</p>
    </div>
  );
}

function TrainerSelect({
  member,
  trainers,
  selectedTrainerId,
  saving,
  loadingTrainers,
  onSelect,
  onAssign,
}: {
  member: Member;
  trainers: Trainer[];
  selectedTrainerId: string;
  saving: boolean;
  loadingTrainers: boolean;
  onSelect: (trainerId: string) => void;
  onAssign: () => void;
}) {
  return (
    <div className="flex gap-2">
      <label className="relative min-w-0 flex-1 md:flex-none">
        <span className="sr-only">Choose trainer for {member.full_name}</span>
        <select
          value={selectedTrainerId}
          onChange={(event) => onSelect(event.target.value)}
          disabled={saving || loadingTrainers || trainers.length === 0}
          className="min-h-10 w-full appearance-none rounded-xl border border-white/10 bg-[#151b17] py-2 pl-3 pr-8 text-xs text-white/75 outline-none focus-visible:border-[#b4f179]/60 focus-visible:ring-2 focus-visible:ring-[#b4f179]/20 md:w-40"
        >
          <option value="">Choose trainer</option>
          {trainers.map((trainer) => <option key={trainer.id} value={trainer.id}>{trainer.full_name}</option>)}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40" size={14} />
      </label>
      <button
        type="button"
        onClick={onAssign}
        disabled={!selectedTrainerId || selectedTrainerId === member.trainer_id || saving}
        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#b4f179] px-3 text-xs font-semibold text-[#10170c] transition hover:bg-[#c5f59a] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Check size={14} />{saving ? "Saving..." : "Assign"}
      </button>
    </div>
  );
}

export default function MemberTrainerAssignments() {
  const { data: members = [], error, isLoading, mutate } = useSWR("/api/v1/members/", getMembers);
  const { data: trainers = [], error: trainersError, isLoading: isLoadingTrainers, mutate: reloadTrainers } = useSWR("/api/v1/trainers/", getTrainers);
  const [selectedTrainers, setSelectedTrainers] = useState<Record<string, string>>({});
  const [savingMemberId, setSavingMemberId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState("");

  const assignedCount = members.filter((member) => member.trainer_id).length;

  async function handleAssign(member: Member) {
    const trainerId = selectedTrainers[member.id] ?? member.trainer_id ?? "";
    if (!trainerId) return;

    setSavingMemberId(member.id);
    setActionMessage("");
    try {
      await assignTrainer(member.id, trainerId);
      setActionMessage(`${member.full_name} ke trainer assignment save ho gaya.`);
      await mutate();
    } catch (saveError) {
      setActionMessage(getMessage(saveError));
    } finally {
      setSavingMemberId(null);
    }
  }

  return (
    <>
      <PageHeading />
      <section aria-label="Member assignment summary" className="mb-5 grid gap-3 sm:grid-cols-2">
        <article className="rounded-2xl border border-white/[.08] bg-[#101512] p-5">
          <p className="text-sm text-white/50">Members with a trainer</p>
          <p className="mt-3 text-3xl font-semibold tracking-[-.055em]">{isLoading ? "—" : assignedCount}<span className="ml-2 text-base font-normal text-white/35">/ {isLoading ? "—" : members.length}</span></p>
        </article>
        <article className="rounded-2xl border border-white/[.08] bg-[#101512] p-5">
          <p className="text-sm text-white/50">Available trainers</p>
          <p className="mt-3 flex items-center gap-2 text-3xl font-semibold tracking-[-.055em]"><Dumbbell className="text-[#b4f179]" size={22} />{isLoadingTrainers ? "—" : trainers.length}</p>
        </article>
      </section>

      {error && <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/15 bg-amber-200/[.04] px-4 py-3 text-sm text-amber-100/80"><span>{getMessage(error)} API URL aur CORS settings check karein.</span><button type="button" onClick={() => mutate()} className="font-medium text-[#c5f59a] underline underline-offset-4">Retry</button></div>}
      {trainersError && <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/15 bg-amber-200/[.04] px-4 py-3 text-sm text-amber-100/80"><span>{getMessage(trainersError)} Trainer list load nahi hui; API URL aur CORS settings check karein.</span><button type="button" onClick={() => reloadTrainers()} className="font-medium text-[#c5f59a] underline underline-offset-4">Retry</button></div>}
      {actionMessage && <p aria-live="polite" className="mb-5 text-sm text-white/65">{actionMessage}</p>}

      <section className="overflow-hidden rounded-2xl border border-white/[.08] bg-[#101512]">
        <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
          <div><h2 className="font-semibold">Trainer assignments</h2><p className="mt-1 text-xs text-white/40">Choose a trainer for each member</p></div>
          <span className="rounded-full bg-[#b4f179]/10 px-3 py-1 text-xs font-medium text-[#c5f59a]">{isLoading ? "Loading..." : `${members.length} members`}</span>
        </div>
        {isLoading && <p role="status" className="border-t border-white/[.06] px-5 py-8 text-center text-sm text-white/45">Members load ho rahe hain...</p>}
        {!isLoading && !error && members.length === 0 && <p className="border-t border-white/[.06] px-5 py-8 text-center text-sm text-white/45">Abhi koi member nahi mila.</p>}
        {!isLoading && !error && members.length > 0 && <>
          {isLoadingTrainers && <p role="status" className="border-t border-white/[.06] px-5 py-3 text-xs text-white/45">Trainer list load ho rahi hai...</p>}
          {!isLoadingTrainers && !trainersError && trainers.length === 0 && <p className="border-t border-white/[.06] px-5 py-3 text-xs text-amber-100/70">Abhi koi trainer nahi mila, isliye assignment possible nahi hai.</p>}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-y border-white/[.06] bg-white/[.025] text-xs text-white/45"><tr><th scope="col" className="px-5 py-3 font-medium sm:px-6">Member</th><th scope="col" className="px-5 py-3 font-medium sm:px-6">Joined</th><th scope="col" className="px-5 py-3 font-medium sm:px-6">Status</th><th scope="col" className="px-5 py-3 font-medium sm:px-6">Assigned trainer</th><th scope="col" className="px-5 py-3 font-medium sm:px-6"><span className="sr-only">Assignment action</span></th></tr></thead>
              <tbody className="divide-y divide-white/[.06]">{members.map((member) => <tr key={member.id} className="transition-colors hover:bg-white/[.025]">
                <td className="px-5 py-4 sm:px-6"><p className="font-medium text-white/85">{member.full_name}</p><p className="mt-1 text-xs text-white/40">{member.email}</p></td>
                <td className="px-5 py-4 text-white/55 sm:px-6">{member.joined_at}</td>
                <td className="px-5 py-4 sm:px-6"><span className="inline-flex items-center gap-2 text-white/65"><span className={`size-1.5 rounded-full ${member.is_active ? "bg-[#b4f179]" : "bg-amber-300"}`} />{member.is_active ? "Active" : "Inactive"}</span></td>
                <td className="px-5 py-4 sm:px-6">{member.trainer ? <span className="inline-flex items-center gap-2 text-white/75"><span className="grid size-7 place-items-center rounded-full bg-[#b4f179]/10 text-[#b4f179]"><UserRound size={14} /></span>{member.trainer.full_name}</span> : <span className="text-xs text-amber-200/80">Not assigned</span>}</td>
                <td className="px-5 py-4 sm:px-6"><TrainerSelect member={member} trainers={trainers} selectedTrainerId={selectedTrainers[member.id] ?? member.trainer_id ?? ""} saving={savingMemberId === member.id} loadingTrainers={isLoadingTrainers || Boolean(trainersError)} onSelect={(trainerId) => setSelectedTrainers((current) => ({ ...current, [member.id]: trainerId }))} onAssign={() => handleAssign(member)} /></td>
              </tr>)}</tbody>
            </table>
          </div>
          <ul className="divide-y divide-white/[.06] md:hidden">{members.map((member) => <li key={`mobile-${member.id}`} className="px-5 py-4">
            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="font-medium text-white/85">{member.full_name}</p><p className="mt-1 break-all text-xs text-white/40">{member.email}</p></div><span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-white/60"><span className={`size-1.5 rounded-full ${member.is_active ? "bg-[#b4f179]" : "bg-amber-300"}`} />{member.is_active ? "Active" : "Inactive"}</span></div>
            <p className="mt-4 text-xs text-white/40">Current trainer</p><p className="mt-1 text-sm text-white/75">{member.trainer?.full_name || <span className="text-amber-200/80">Not assigned</span>}</p>
            <div className="mt-3"><TrainerSelect member={member} trainers={trainers} selectedTrainerId={selectedTrainers[member.id] ?? member.trainer_id ?? ""} saving={savingMemberId === member.id} loadingTrainers={isLoadingTrainers || Boolean(trainersError)} onSelect={(trainerId) => setSelectedTrainers((current) => ({ ...current, [member.id]: trainerId }))} onAssign={() => handleAssign(member)} /></div>
          </li>)}</ul>
        </>}
      </section>
    </>
  );
}
