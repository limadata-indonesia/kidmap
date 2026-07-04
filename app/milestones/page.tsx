"use client";

import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { catLabel, catColor } from "@/lib/data";
import { TINT } from "@/lib/colors";
import { Icon } from "@/components/Icon";
import { Ring } from "@/components/Ring";

export default function Milestones() {
  const { child, tracker, toggleMilestone } = useApp();
  const achieved = tracker.filter((m) => m.achieved).length;

  return (
    <div className="space-y-4">
      <header className="reveal-up pt-1">
        <p className="eyebrow">Milestone tracker</p>
        <h1 className="h-title text-2xl text-ink">{child.name}&apos;s journey</h1>
      </header>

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
                  <p className="text-xs text-muted">{catLabel(m.category)} · typically {m.typicalRange}</p>
                </div>
                <span className={clsx("chip", m.achieved ? TINT.green : TINT[c])}>{m.achieved ? "Done 🎉" : "Emerging"}</span>
              </div>
              {!m.achieved && (
                <p className="mt-3 rounded-2xl bg-card-2 px-4 py-3 text-xs leading-snug text-muted">
                  This milestone often develops over a wide range of ages. If you&apos;re wondering, your pediatrician is a great
                  person to ask.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
