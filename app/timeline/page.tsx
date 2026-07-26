"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { TIMELINE, ageInMonths } from "@/lib/data";
import { Icon } from "@/components/Icon";

function Block({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <ul className="mt-1 space-y-1">
        {items.map((it) => (
          <li key={it} className="flex gap-2 text-sm text-ink/80">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Timeline() {
  const { child } = useApp();
  const months = ageInMonths(child.birthday);
  const currentIdx = TIMELINE.reduce((acc, n, i) => (n.months <= months ? i : acc), 0);
  const [open, setOpen] = useState<string | null>(TIMELINE[currentIdx].key);

  return (
    <div className="space-y-4">
      <header className="reveal-up pt-1">
        <p className="eyebrow">Development timeline</p>
        <h1 className="h-title text-2xl text-ink">{child.name}&apos;s roadmap</h1>
        <p className="mt-1 text-sm text-muted">Where she is now, and what&apos;s coming next.</p>
      </header>

      <div className="relative pl-7">
        <div className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-line" />
        <div className="space-y-3">
          {TIMELINE.map((n, i) => {
            const isCurrent = i === currentIdx;
            const isOpen = open === n.key;
            const past = n.months <= months;
            return (
              <div key={n.key} className="relative reveal-up">
                <span
                  className={clsx(
                    "absolute -left-7 top-4 grid h-6 w-6 place-items-center rounded-full ring-4 ring-bg",
                    past ? "bg-primary text-white" : "border border-line bg-card-2 text-muted"
                  )}
                >
                  {past ? <Icon name="Check" className="h-3.5 w-3.5" strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-muted" />}
                </span>
                <div className={clsx("card overflow-hidden", isCurrent && "ring-2 ring-primary")}>
                  <button onClick={() => setOpen(isOpen ? null : n.key)} className="flex w-full items-center justify-between p-4 text-left">
                    <div>
                      <p className="font-bold text-ink">{n.label}</p>
                      {isCurrent && <span className="chip mt-1 bg-primary/12 text-primary">📍 {child.name} is here</span>}
                    </div>
                    <Icon name="ChevronRight" className={clsx("h-5 w-5 text-muted transition-transform", isOpen && "rotate-90")} />
                  </button>
                  {isOpen && (
                    <div className="space-y-3 border-t border-line px-4 py-4">
                      <Block label="Expected developments" items={n.expected} />
                      <Block label="Activities to try" items={n.activities} />
                      <div className="rounded-2xl bg-card-2 p-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-amber">When to check in</p>
                        <ul className="mt-1 space-y-0.5">
                          {n.watch.map((w) => (
                            <li key={w} className="text-xs text-muted">• {w}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card reveal-up p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">About this content</p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          This roadmap reflects general, evidence-informed pediatric development guidelines — it&apos;s a reference, not a
          diagnosis. For physical or medical concerns, talk to your pediatrician; for social-emotional or behavioral
          questions, a child psychologist is often the better specialist.
        </p>
      </div>
    </div>
  );
}
