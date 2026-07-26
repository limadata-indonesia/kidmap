"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ACTIVITIES, CATEGORIES, catLabel, catColor } from "@/lib/data";
import { TINT } from "@/lib/colors";
import { Icon } from "@/components/Icon";
import { useApp } from "@/lib/store";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-0.5 text-ink/80">{children}</p>
    </div>
  );
}

export default function Activities() {
  const { doneActivities, toggleActivityDone } = useApp();
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<string | null>(ACTIVITIES[0].id);
  const list = cat === "all" ? ACTIVITIES : ACTIVITIES.filter((a) => a.category === cat);

  return (
    <div className="space-y-4">
      <header className="reveal-up pt-1">
        <p className="eyebrow">Daily activities</p>
        <h1 className="h-title text-2xl text-ink">10-minute activities</h1>
        <p className="mt-1 text-sm text-muted">Personalized, science-backed play — pick one and go.</p>
      </header>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {[{ key: "all", label: "All", color: "primary" }, ...CATEGORIES].map((c) => {
          const active = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={clsx("chip shrink-0 border", active ? TINT[c.color] + " border-transparent" : "border-line bg-card text-muted")}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {list.map((a) => {
          const ac = catColor(a.category);
          const isOpen = open === a.id;
          const icon = CATEGORIES.find((c) => c.key === a.category)?.icon ?? "Sparkles";
          return (
            <div key={a.id} className="card reveal-up overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : a.id)} className="flex w-full items-center gap-3 p-4 text-left">
                <span className={clsx("grid h-11 w-11 shrink-0 place-items-center rounded-xl", TINT[ac])}>
                  <Icon name={icon} className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-bold text-ink">{a.title}</span>
                    {doneActivities.includes(a.id) && <Icon name="CircleCheck" className="h-4 w-4 text-green" />}
                  </span>
                  <span className="block text-xs text-muted">{catLabel(a.category)} · {a.minutes} min · {a.difficulty}</span>
                </span>
                <Icon name="ChevronRight" className={clsx("h-5 w-5 shrink-0 text-muted transition-transform", isOpen && "rotate-90")} />
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-line px-4 py-4 text-sm">
                  <p className="text-muted">{a.summary}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <Detail label="Age">{a.ageRange}</Detail>
                    <Detail label="Materials">{a.materials.join(", ")}</Detail>
                  </div>
                  <Detail label="Prep">{a.prep}</Detail>
                  <div className="rounded-2xl bg-primary/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary">Why it works</p>
                    <p className="mt-1 text-ink/80">{a.science}</p>
                  </div>
                  <Detail label="Expected outcome">{a.outcome}</Detail>
                  <button
                    onClick={() => toggleActivityDone(a.id)}
                    className={clsx("w-full", doneActivities.includes(a.id) ? "btn-soft" : "btn-primary")}
                  >
                    {doneActivities.includes(a.id) ? "Completed ✓" : "Mark as done"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
