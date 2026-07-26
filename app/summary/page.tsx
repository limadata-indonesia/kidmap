"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { ACTIVITIES, CATEGORIES, catLabel, catColor, formatAge, ageInMonths, type CategoryKey } from "@/lib/data";
import { TINT, BAR } from "@/lib/colors";
import { Icon } from "@/components/Icon";
import { Ring } from "@/components/Ring";
import { HelpSheet, HelpButton } from "@/components/HelpSheet";

export default function Summary() {
  const { child, tracker, doneActivities, journal, mood, goal } = useApp();
  const [showHelp, setShowHelp] = useState(false);
  const months = ageInMonths(child.birthday);

  const achieved = tracker.filter((m) => m.achieved);
  const notAchieved = tracker.filter((m) => !m.achieved);

  // coverage per category = milestones achieved + activities done, used to spot gaps.
  const coverage = useMemo(() => {
    return CATEGORIES.map((c) => {
      const milestoneCount = tracker.filter((m) => m.category === c.key && m.achieved).length;
      const activityCount = ACTIVITIES.filter((a) => a.category === c.key && doneActivities.includes(a.id)).length;
      return { ...c, count: milestoneCount + activityCount };
    });
  }, [tracker, doneActivities]);

  const weakest = useMemo(() => coverage.reduce((min, c) => (c.count < min.count ? c : min), coverage[0]), [coverage]);
  const nextActivity = useMemo(
    () => ACTIVITIES.find((a) => a.category === weakest.key && !doneActivities.includes(a.id)),
    [weakest, doneActivities]
  );

  const suggestions: { icon: string; color: string; title: string; text: string; href: string; cta: string }[] = [];

  if (nextActivity) {
    suggestions.push({
      icon: weakest.icon,
      color: weakest.color,
      title: `Try more ${weakest.label.toLowerCase()} play`,
      text: `${weakest.label} has the least activity so far. "${nextActivity.title}" is a good next 10-minute pick.`,
      href: "/activities",
      cta: "Open activities",
    });
  }

  if (mood === "tough") {
    suggestions.push({
      icon: "HeartHandshake",
      color: "pink",
      title: "You checked in as having a tough day",
      text: "Parenting is hard — that's not a reflection of how you're doing. If you want to talk it through, KidMap Coach is here.",
      href: "/coach",
      cta: "Talk to Coach",
    });
  }

  if (!goal) {
    suggestions.push({
      icon: "Compass",
      color: "teal",
      title: "You haven't set a purpose yet",
      text: "Setting a goal on the Home screen helps this summary tell you whether things are actually on track.",
      href: "/",
      cta: "Set your purpose",
    });
  }

  if (notAchieved.length > 0) {
    const next = notAchieved[0];
    suggestions.push({
      icon: "Award",
      color: catColor(next.category),
      title: `Keep an eye on "${next.label}"`,
      text: `Typically ${next.typicalRange}. Every child's timeline is different — this is just something to watch for, not a deadline.`,
      href: "/milestones",
      cta: "View milestones",
    });
  }

  return (
    <div className="space-y-4">
      <header className="reveal-up flex items-start justify-between gap-3 pt-1">
        <div>
          <p className="eyebrow">Summary</p>
          <h1 className="h-title text-2xl text-ink">This week with {child.name}</h1>
          <p className="mt-0.5 text-xs text-muted">{formatAge(months)} · a step back from the day-to-day</p>
        </div>
        <HelpButton onClick={() => setShowHelp(true)} />
      </header>

      <HelpSheet
        open={showHelp}
        onClose={() => setShowHelp(false)}
        title="What this page is for"
        subtitle="The bigger picture, not just today."
        sections={[
          {
            icon: "LineChart",
            label: "What this is",
            text: "A step back from daily recommendations: how milestones, activities, and mood have added up, and where there might be a gap.",
          },
          {
            icon: "Compass",
            label: "How it connects to your purpose",
            text: "If you've set a goal on Home, this page is where you can actually check whether you're moving toward it.",
          },
          {
            icon: "Sparkles",
            label: "Suggestions",
            text: "The suggestions below are generated from your own data — the area with the least activity, your last mood check-in, and any milestone still emerging. Nothing here is a diagnosis.",
          },
        ]}
        footerHref="/coach"
        footerLabel="Have a question about your child? Ask KidMap Coach"
      />

      {goal ? (
        <section className="card reveal-up flex items-start gap-3 p-5">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon name="Compass" className="h-4 w-4" />
          </span>
          <div>
            <p className="eyebrow">Your purpose</p>
            <p className="mt-0.5 text-sm font-bold text-ink">{goal}</p>
          </div>
        </section>
      ) : null}

      {/* overview stats */}
      <div className="reveal-up grid grid-cols-3 gap-3">
        <div className="card flex flex-col items-center gap-1 p-3 text-center">
          <span className="text-lg font-extrabold text-ink">{achieved.length}/{tracker.length}</span>
          <span className="text-[10px] text-muted">Milestones</span>
        </div>
        <div className="card flex flex-col items-center gap-1 p-3 text-center">
          <span className="text-lg font-extrabold text-ink">{doneActivities.length}</span>
          <span className="text-[10px] text-muted">Activities done</span>
        </div>
        <div className="card flex flex-col items-center gap-1 p-3 text-center">
          <span className="text-lg font-extrabold text-ink">{journal.length}</span>
          <span className="text-[10px] text-muted">Memories saved</span>
        </div>
      </div>

      {/* coverage by area */}
      <section className="reveal-up">
        <h2 className="t-h3 mb-2 px-1 text-ink">Coverage by area</h2>
        <div className="card space-y-3 p-4">
          {coverage.map((c) => {
            const max = Math.max(...coverage.map((x) => x.count), 1);
            const pct = Math.round((c.count / max) * 100);
            return (
              <div key={c.key} className="flex items-center gap-3">
                <span className={clsx("grid h-8 w-8 shrink-0 place-items-center rounded-lg", TINT[c.color])}>
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">{c.label}</span>
                    <span className="text-muted">{c.count}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-card-2">
                    <div className={clsx("h-full rounded-full", BAR[c.color])} style={{ width: `${Math.max(pct, 6)}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* suggestions */}
      <section className="reveal-up">
        <h2 className="t-h3 mb-2 px-1 text-ink">Suggestions — what to do next</h2>
        <div className="space-y-3">
          {suggestions.length === 0 ? (
            <div className="card p-5 text-sm text-muted">
              Nothing urgent — {child.name} has good coverage across every area right now. 🎉
            </div>
          ) : (
            suggestions.map((s, i) => (
              <div key={i} className="card reveal-up p-4" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-start gap-3">
                  <span className={clsx("grid h-9 w-9 shrink-0 place-items-center rounded-xl", TINT[s.color])}>
                    <Icon name={s.icon} className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink">{s.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
                <Link href={s.href} className="btn-soft mt-3 w-full !py-2.5 text-xs">
                  {s.cta} <Icon name="ChevronRight" className="h-4 w-4" />
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
