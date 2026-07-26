"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { ageInMonths, formatAge, stageLabel, todayContent, catLabel, catColor, ROUTINE } from "@/lib/data";
import { TINT } from "@/lib/colors";
import { Icon } from "@/components/Icon";
import { Ring } from "@/components/Ring";
import { HelpSheet, HelpButton } from "@/components/HelpSheet";

const MOODS = [
  { key: "great", icon: "Laugh", label: "Great", color: "green" },
  { key: "good", icon: "Smile", label: "Good", color: "blue" },
  { key: "ok", icon: "Meh", label: "Okay", color: "amber" },
  { key: "tough", icon: "Frown", label: "Tough", color: "orange" },
];

const GOAL_PRESETS = [
  "Track milestones with confidence",
  "Get daily activity ideas",
  "Understand my child better",
  "Feel less anxious about parenting",
];

function GoalCard({
  goal,
  setGoal,
  childName,
  streak,
  achieved,
  memories,
}: {
  goal?: string;
  setGoal: (g: string) => void;
  childName: string;
  streak: number;
  achieved: number;
  memories: number;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(goal ?? "");

  function save(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setGoal(trimmed);
    setEditing(false);
  }

  if (!goal || editing) {
    return (
      <section className="card reveal-up p-5" style={{ animationDelay: "0.02s" }}>
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon name="Compass" className="h-4 w-4" />
          </span>
          <p className="text-sm font-bold text-ink">Why are you using KidMap?</p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Setting a purpose helps KidMap — and you — know what progress with {childName} should actually look like.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {GOAL_PRESETS.map((g) => (
            <button key={g} onClick={() => save(g)} className="chip border border-line bg-card-2 text-ink">
              {g}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Or write your own..."
            className="flex-1 rounded-2xl border border-line bg-card-2 px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button onClick={() => save(draft)} disabled={!draft.trim()} className="btn-primary !px-4 !py-2.5 text-xs disabled:opacity-40">
            Save
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card reveal-up p-5" style={{ animationDelay: "0.02s" }}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon name="Compass" className="h-4 w-4" />
          </span>
          <div>
            <p className="eyebrow">Your purpose</p>
            <p className="mt-0.5 text-sm font-bold text-ink">{goal}</p>
          </div>
        </div>
        <button
          onClick={() => {
            setDraft(goal);
            setEditing(true);
          }}
          aria-label="Edit goal"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-card-2 text-muted"
        >
          <Icon name="Pencil" className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        In the last week: <b className="text-ink">{achieved} milestones</b> celebrated, a{" "}
        <b className="text-ink">{streak}-day</b> streak, and <b className="text-ink">{memories} memories</b> saved. Real
        momentum toward your goal — not a race, just steady progress.
      </p>
    </section>
  );
}

function StatPill({ icon, color, value, label }: { icon: string; color: string; value: string; label: string }) {
  return (
    <div className="card flex flex-col items-center gap-1 p-3 text-center">
      <span className={clsx("grid h-8 w-8 place-items-center rounded-xl", TINT[color])}>
        <Icon name={icon} className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="text-base font-extrabold text-ink">{value}</span>
      <span className="text-[10px] text-muted">{label}</span>
    </div>
  );
}

function TipCard({ color, icon, label, text, delay }: { color: string; icon: string; label: string; text: string; delay: number }) {
  return (
    <div className="card reveal-up flex flex-col p-4" style={{ animationDelay: `${delay}s` }}>
      <span className={clsx("grid h-9 w-9 place-items-center rounded-xl", TINT[color])}>
        <Icon name={icon} className="h-[18px] w-[18px]" strokeWidth={2} />
      </span>
      <p className="mt-3 text-sm font-bold text-ink">{label}</p>
      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export default function Home() {
  const { child, mood, setMood, journal, tracker, goal, setGoal, theme, toggleTheme } = useApp();
  const months = ageInMonths(child.birthday);
  const achieved = tracker.filter((m) => m.achieved).length;
  const t = useMemo(() => todayContent(child), [child]);
  const [greeting, setGreeting] = useState("Hello");
  const [showHelp, setShowHelp] = useState(false);
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
  }, []);

  const act = t.activity;
  const ac = catColor(act.category);

  return (
    <div className="space-y-4">
      {/* header */}
      <header className="reveal-up flex items-center justify-between pt-1">
        <div>
          <p className="text-sm text-muted">{greeting} 👋</p>
          <h1 className="h-title text-[25px] leading-tight text-ink">{child.name} is {formatAge(months)}</h1>
          <p className="mt-0.5 text-xs text-muted">{stageLabel(months)} · today</p>
        </div>
        <div className="flex items-center gap-2">
          <HelpButton onClick={() => setShowHelp(true)} />
          <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink">
            <Icon name="Bell" className="h-[18px] w-[18px]" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-coral ring-2 ring-card" />
          </button>
          <button onClick={toggleTheme} aria-label="Toggle theme" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink">
            <Icon name={theme === "dark" ? "Sun" : "Moon"} className="h-[18px] w-[18px]" />
          </button>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/15 text-lg font-bold text-primary">
            {child.name[0]}
          </span>
        </div>
      </header>

      <HelpSheet
        open={showHelp}
        onClose={() => setShowHelp(false)}
        title="What this page is for"
        subtitle={`Your daily development snapshot for ${child.name}.`}
        sections={[
          {
            icon: "Home",
            label: "What this is",
            text: `A fresh set of recommendations every day, built around ${child.name}'s exact age and stage — the goal is one clear thing to focus on, not a wall of information.`,
          },
          {
            icon: "Sparkles",
            label: "What to expect",
            text: "A few minutes a day: one development focus, one 10-minute activity, and a quick check-in — not homework, just a gentle daily guide.",
          },
          {
            icon: "LineChart",
            label: "What's covered here",
            text: "Your purpose for using KidMap, today's development focus & brain-growth note, a 10-minute activity, your growth stats (milestones, streak, memories), the daily routine, and quick tips on learning, nutrition, sleep, and parenting.",
          },
          {
            icon: "Check",
            label: "How to use it",
            text: "Tap the activity card to try it, log your mood in the check-in below, and add milestones or journal memories as they happen — the page updates itself each day, nothing to fill in by hand.",
          },
          {
            icon: "Brain",
            label: "Reading the numbers",
            text: "The ring shows progress on today's brain-development focus. The three stats below it are milestones reached so far, your daily-use streak, and memories saved in the journal.",
          },
        ]}
        footerHref="/coach"
        footerLabel="Have a question about your child? Ask KidMap Coach"
      />

      {/* purpose / goal — background context for everything below */}
      <GoalCard
        goal={goal}
        setGoal={setGoal}
        childName={child.name}
        streak={7}
        achieved={achieved}
        memories={journal.length}
      />

      {/* today focus */}
      <section className="card reveal-up p-5" style={{ animationDelay: "0.04s" }}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="eyebrow">Today's development</p>
            <h2 className="h-title mt-1.5 text-xl text-ink">{t.development.focus}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.development.body}</p>
          </div>
          <Ring value={t.brain.pct} size={74} stroke={7} color="primary">
            <span className="leading-none">
              <span className="block text-center text-lg font-extrabold text-ink">{t.brain.pct}%</span>
              <span className="block text-center text-[9px] text-muted">brain</span>
            </span>
          </Ring>
        </div>
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-primary/10 px-4 py-3">
          <Icon name="Brain" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-xs leading-snug text-ink/80">{t.brain.text}</p>
        </div>
      </section>

      {/* Ask AI */}
      <Link href="/coach" className="reveal-up flex items-center gap-3 rounded-3xl bg-primary p-4 text-white shadow-card active:scale-[0.99]" style={{ animationDelay: "0.08s" }}>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white/20">
          <Icon name="MessageSquareHeart" className="h-5 w-5" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-bold">Ask KidMap AI</span>
          <span className="block text-xs text-white/80">Anything about {child.name} — get a personalized answer</span>
        </span>
        <Icon name="ChevronRight" className="h-5 w-5 text-white/80" />
      </Link>

      {/* today's activity */}
      <Link href="/activities" className="card reveal-up block overflow-hidden p-0" style={{ animationDelay: "0.1s" }}>
        <div className={clsx("flex items-center gap-2 px-5 pt-4 text-xs font-semibold", `text-${ac}`)}>
          <span className={clsx("grid h-8 w-8 place-items-center rounded-lg", TINT[ac])}>
            <Icon name="Sparkles" className="h-4 w-4" />
          </span>
          Today's 10-minute activity
        </div>
        <div className="px-5 pb-5 pt-3">
          <h3 className="h-title text-lg text-ink">{act.title}</h3>
          <p className="mt-1 text-sm text-muted">{act.summary}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={clsx("chip", TINT[ac])}>{catLabel(act.category)}</span>
            <span className="chip bg-card-2 text-muted"><Icon name="Clock" className="h-3.5 w-3.5" /> {act.minutes} min</span>
            <span className="chip bg-card-2 text-muted">{act.difficulty}</span>
          </div>
        </div>
      </Link>

      {/* growth summary — glanceable */}
      <div className="reveal-up grid grid-cols-3 gap-3" style={{ animationDelay: "0.11s" }}>
        <StatPill icon="Award" color="green" value={`${achieved}/${tracker.length}`} label="Milestones" />
        <StatPill icon="Sparkles" color="orange" value="7" label="Day streak" />
        <StatPill icon="BookOpen" color="blue" value={String(journal.length)} label="Memories" />
      </div>

      {/* today's routine */}
      <section className="reveal-up" style={{ animationDelay: "0.12s" }}>
        <h2 className="t-h3 mb-2 px-1 text-ink">Today&apos;s routine</h2>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {ROUTINE.map((r) => (
            <div key={r.id} className="card flex min-w-[86px] flex-col items-center gap-2 p-3">
              <span className={clsx("grid h-10 w-10 place-items-center rounded-2xl", TINT[r.color])}>
                <Icon name={r.icon} className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="text-center text-[11px] font-semibold leading-tight text-ink">{r.label}</span>
              <span className="text-[10px] text-muted">{r.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* tips grid */}
      <div className="grid grid-cols-2 gap-3">
        <TipCard color="blue" icon="MessageCircle" label="Learning goal" text={t.learning} delay={0.12} />
        <TipCard color="orange" icon="Utensils" label="Nutrition tip" text={t.nutrition} delay={0.14} />
        <TipCard color="indigo" icon="Moon" label="Sleep tip" text={t.sleep} delay={0.16} />
        <TipCard color="pink" icon="Heart" label="Parenting insight" text={t.insight} delay={0.18} />
      </div>

      {/* mood check */}
      <section className="card reveal-up p-5" style={{ animationDelay: "0.2s" }}>
        <p className="text-sm font-bold text-ink">How are you doing today?</p>
        <p className="mt-0.5 text-xs text-muted">Parenting is hard. Checking in helps.</p>
        <div className="mt-4 flex justify-between gap-2">
          {MOODS.map((m) => {
            const on = mood === m.key;
            return (
              <button
                key={m.key}
                onClick={() => setMood(m.key)}
                className={clsx(
                  "flex flex-1 flex-col items-center gap-1.5 rounded-2xl py-3 transition-all",
                  on ? TINT[m.color] : "bg-card-2 text-muted"
                )}
              >
                <Icon name={m.icon} className="h-6 w-6" strokeWidth={on ? 2.2 : 1.8} />
                <span className="text-[11px] font-semibold">{m.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* recent milestones */}
      <section className="reveal-up" style={{ animationDelay: "0.22s" }}>
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-base font-bold text-ink">Recent milestones</h2>
          <Link href="/journal" className="text-xs font-semibold text-primary">See all</Link>
        </div>
        <div className="card divide-y divide-line">
          {journal.slice(0, 3).map((j) => (
            <div key={j.id} className="flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card-2 text-xl">{j.emoji}</span>
              <p className="flex-1 text-sm text-ink">{j.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
