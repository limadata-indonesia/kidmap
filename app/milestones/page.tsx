"use client";

import Link from "next/link";
import { useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { CATEGORIES, catLabel, catColor, type CategoryKey } from "@/lib/data";
import { TINT } from "@/lib/colors";
import { Icon } from "@/components/Icon";
import { Ring } from "@/components/Ring";

export default function Milestones() {
  const { child, tracker, toggleMilestone, addMilestone } = useApp();
  const achieved = tracker.filter((m) => m.achieved).length;
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState<CategoryKey>("social");

  function save() {
    const trimmed = label.trim();
    if (!trimmed) return;
    addMilestone(trimmed, category);
    setLabel("");
    setAdding(false);
  }

  return (
    <div className="space-y-4">
      <header className="reveal-up flex items-start justify-between gap-3 pt-1">
        <div>
          <p className="eyebrow">Milestone tracker</p>
          <h1 className="h-title text-2xl text-ink">{child.name}&apos;s journey</h1>
        </div>
        <button onClick={() => setAdding((a) => !a)} className="btn-soft shrink-0 !px-4 !py-2.5 text-xs">
          <Icon name="Plus" className="h-4 w-4" /> Add
        </button>
      </header>

      {adding ? (
        <div className="card reveal-up space-y-3 p-4">
          <p className="text-xs leading-relaxed text-muted">
            Don&apos;t see something {child.name} just did? Add your own milestone — pick the area it fits best (like{" "}
            <b className="text-ink">Social</b> for things like sharing or playing with other kids).
          </p>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={`e.g. "Said hi to a new friend"`}
            className="w-full rounded-2xl border border-line bg-card-2 px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={clsx("chip shrink-0 border", category === c.key ? TINT[c.color] + " border-transparent" : "border-line bg-card text-muted")}
              >
                {c.label}
              </button>
            ))}
          </div>
          <button onClick={save} disabled={!label.trim()} className="btn-primary w-full disabled:opacity-40">
            Save milestone
          </button>
        </div>
      ) : null}

      <div className="card reveal-up flex items-center gap-4 p-5">
        <Ring value={(achieved / tracker.length) * 100} size={64} stroke={7} color="primary">
          <span className="text-sm font-extrabold text-ink">{achieved}/{tracker.length}</span>
        </Ring>
        <div>
          <p className="font-bold text-ink">{achieved} milestones celebrated 🎉</p>
          <p className="mt-0.5 text-xs leading-snug text-muted">
            Every child grows on their own timeline. This is a celebration of {child.name}&apos;s journey — never a test.
          </p>
        </div>
      </div>

      <Link href="/summary" className="reveal-up flex items-center gap-3 rounded-3xl border border-line bg-card p-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon name="LineChart" className="h-[18px] w-[18px]" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-bold text-ink">View weekly summary</span>
          <span className="block text-xs text-muted">Coverage across every area, plus suggestions</span>
        </span>
        <Icon name="ChevronRight" className="h-5 w-5 text-muted" />
      </Link>

      <div className="space-y-3">
        {tracker.map((m) => {
          const c = catColor(m.category);
          return (
            <div key={m.id} className="card reveal-up p-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleMilestone(m.id)}
                  aria-label={m.achieved ? "Mark not yet" : "Mark achieved"}
                  className={clsx(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 transition-colors",
                    m.achieved ? "border-green bg-green text-white" : "border-line text-transparent"
                  )}
                >
                  <Icon name="Check" className="h-5 w-5" strokeWidth={3} />
                </button>
                <div className="flex-1">
                  <p className="font-bold text-ink">{m.label}</p>
                  <p className="text-xs text-muted">{catLabel(m.category)} · {m.custom ? m.typicalRange : `typically ${m.typicalRange}`}</p>
                </div>
                <span className={clsx("chip", m.achieved ? TINT.green : TINT[c])}>{m.achieved ? "Done 🎉" : "Emerging"}</span>
              </div>
              {!m.achieved && !m.custom && (
                <p className="mt-3 rounded-2xl bg-card-2 px-4 py-3 text-xs leading-snug text-muted">
                  This milestone often develops over a wide range of ages. If you&apos;re wondering,{" "}
                  {m.category === "social" || m.category === "emotional"
                    ? "a child psychologist can offer specialized guidance on social and emotional development."
                    : "your pediatrician is a great person to ask."}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="card reveal-up p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">About this content</p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          These ranges reflect general, evidence-informed pediatric development guidelines — they&apos;re a reference, not a
          diagnosis. For physical or medical concerns, talk to your pediatrician; for social-emotional or behavioral
          questions, a child psychologist is often the better specialist.
        </p>
      </div>
    </div>
  );
}
