"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { seedChild, type Child, JOURNAL_SEED, type JournalEntry, TRACKER, type TrackerMilestone } from "./data";

type AppState = {
  child: Child;
  setChild: (c: Child) => void;
  journal: JournalEntry[];
  addJournal: (e: JournalEntry) => void;
  tracker: TrackerMilestone[];
  toggleMilestone: (id: string) => void;
  addMilestone: (label: string, category: TrackerMilestone["category"]) => void;
  doneActivities: string[];
  toggleActivityDone: (id: string) => void;
  mood?: string;
  setMood: (m: string) => void;
  goal?: string;
  setGoal: (g: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  hydrated: boolean;
};

const Ctx = createContext<AppState | null>(null);
export const useApp = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp must be used within AppProvider");
  return c;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [child, setChildState] = useState<Child>(seedChild);
  const [journal, setJournal] = useState<JournalEntry[]>(JOURNAL_SEED);
  const [tracker, setTracker] = useState<TrackerMilestone[]>(TRACKER);
  const [doneActivities, setDoneActivities] = useState<string[]>([]);
  const [mood, setMoodState] = useState<string | undefined>();
  const [goal, setGoalState] = useState<string | undefined>();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("kidmap");
      if (raw) {
        const s = JSON.parse(raw);
        if (s.child) setChildState(s.child);
        if (s.journal) setJournal(s.journal);
        if (s.tracker) setTracker(s.tracker);
        if (s.doneActivities) setDoneActivities(s.doneActivities);
        if (s.mood) setMoodState(s.mood);
        if (s.goal) setGoalState(s.goal);
      }
      const t = localStorage.getItem("kidmap-theme") as "light" | "dark" | null;
      const initial = t ?? (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      setTheme(initial);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("kidmap", JSON.stringify({ child, journal, tracker, doneActivities, mood, goal }));
    } catch {}
  }, [child, journal, tracker, doneActivities, mood, goal, hydrated]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("kidmap-theme", theme);
    } catch {}
  }, [theme]);

  const value: AppState = {
    child,
    setChild: setChildState,
    journal,
    addJournal: (e) => setJournal((j) => [e, ...j]),
    tracker,
    toggleMilestone: (id) => setTracker((t) => t.map((m) => (m.id === id ? { ...m, achieved: !m.achieved } : m))),
    addMilestone: (label, category) =>
      setTracker((t) => [
        ...t,
        { id: `custom-${Date.now()}`, label, category, typicalRange: "Added by you", achieved: false, custom: true },
      ]),
    doneActivities,
    toggleActivityDone: (id) =>
      setDoneActivities((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id])),
    mood,
    setMood: setMoodState,
    goal,
    setGoal: setGoalState,
    theme,
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    hydrated,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
