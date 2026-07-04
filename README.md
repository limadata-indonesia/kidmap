# KidMap 🧭

**The Development Companion for Modern Parents** — a personalized GPS for raising a child.

KidMap remembers everything about *one* child and answers a single question every day:
**“What does MY child need today?”** Every recommendation is personalized to the child’s
age, stage, temperament, routine, and history — the opposite of a generic parenting blog.

Design language: **Apple Health × Headspace** — calm, minimal, rounded cards, soft colors,
generous whitespace, beautiful typography, dark mode. Built for exhausted parents: one
primary action per screen.

---

## 1. Product architecture

```
                    ┌──────────────────────────────┐
                    │        KidMap PWA (Next.js)   │
                    │  App Router · RSC + Client     │
                    └───────────────┬───────────────┘
        ┌───────────────────────────┼────────────────────────────┐
        │                           │                            │
  Presentation                 Domain layer                  Data / AI
  app/* screens          lib/data.ts  (age math,          Supabase (Postgres,
  components/*           personalized "today",             Auth, Storage, RLS)
  (Ring, Nav, Icon)      timeline, activities)             + Prisma schema
                         lib/ai.ts   (coach abstraction) → OpenAI / Claude
                         lib/store.tsx (state + cache)
```

- **Personalization engine** (`lib/data.ts`): pure functions derive the child’s age in months,
  developmental stage, and a **day-stable** set of “today” recommendations (development focus,
  brain-growth note, activity, learning goal, nutrition, sleep, insight). Swap the pools for
  AI-generated content without touching the UI.
- **AI Coach** (`lib/ai.ts`): a provider-agnostic `coachReply(child, question, history)`.
  The MVP ships a deterministic, evidence-informed responder (works with **no API key**);
  production swaps the body for an OpenAI/Claude call with the child profile + memory as context.
- **State** (`lib/store.tsx`): React Context seeded with a demo child (Emma, 2y7m), persisted to
  `localStorage`, plus theme. Replaceable with React Query + Supabase.

## 2. Folder structure

```
kidmap/
├─ app/
│  ├─ layout.tsx          # fonts, mobile frame, providers, bottom nav
│  ├─ globals.css         # design tokens (light/dark), component classes
│  ├─ page.tsx            # 🏠 Home dashboard (the centerpiece)
│  ├─ activities/page.tsx # 🎯 Daily 10-minute activities (categorized, science)
│  ├─ coach/page.tsx      # 💬 AI Parenting Coach (chat)
│  ├─ milestones/page.tsx # 🏅 Milestone tracker (supportive, never shaming)
│  ├─ journal/page.tsx    # 📖 Growth journal (memory timeline)
│  └─ timeline/page.tsx   # 🗺️ Development timeline (roadmap)
├─ components/
│  ├─ BottomNav.tsx       # floating bottom navigation + center FAB
│  ├─ Ring.tsx            # SVG progress ring
│  └─ Icon.tsx            # lucide icon resolver by name
├─ lib/
│  ├─ data.ts             # domain model + personalized mock data + seed child
│  ├─ ai.ts               # AI coach abstraction (swap-in point)
│  ├─ store.tsx           # app state (child, journal, tracker, mood, theme)
│  └─ colors.ts           # static Tailwind color-class maps
├─ prisma/schema.prisma   # full relational schema (Supabase/Postgres)
└─ tailwind.config.ts     # calm palette + radii + shadows
```

## 3. Database schema

See `prisma/schema.prisma`. Tables: **User, Family, FamilyMember, Child, Milestone,
Activity, ActivityLog, JournalEntry, Report, GrowthMetric, RoutineItem, AIConversation,
AIMessage, MemoryFact, Notification, ParentAchievement, Bookmark.**

Key ideas:
- A **Family** owns **Children**; **FamilyMember** links users (parents, grandparents,
  babysitters, teachers, therapists) with a `Role`. This enables shared caregiving.
- **MemoryFact** is the AI’s long-term memory — distilled preferences, current challenges,
  favorites, and advice already given — fed into every coach prompt.
- Every child-scoped table should be protected by **Supabase Row-Level Security** scoping rows
  to the requesting user’s family.

## 4. API design

REST-ish route handlers (or Supabase client calls). Representative surface:

| Method | Path                            | Purpose                                   |
|-------:|---------------------------------|-------------------------------------------|
| POST   | `/api/auth/*`                   | Supabase Auth (magic link / OAuth)        |
| GET    | `/api/children/:id`             | Full child profile                        |
| POST   | `/api/children`                 | Create child (onboarding)                 |
| GET    | `/api/children/:id/today`       | Personalized “today” payload (Home)       |
| GET    | `/api/children/:id/timeline`    | Development timeline nodes                 |
| GET    | `/api/activities?age=&cat=`     | Filtered activity catalog                 |
| POST   | `/api/children/:id/activity-log`| Mark activity done                        |
| GET/PATCH | `/api/children/:id/milestones`| Read / toggle milestones                  |
| GET/POST  | `/api/children/:id/journal`  | Read / add memories                       |
| POST   | `/api/children/:id/coach`       | Ask the AI coach (streams reply)          |
| POST   | `/api/children/:id/reports`     | Generate weekly/monthly report (PDF)      |
| GET    | `/api/library?q=`               | Search knowledge library                  |

**Coach request** → server builds a system prompt from the child profile + `MemoryFact`s +
recent `AIMessage`s, calls the provider, streams tokens back, then distills new memory facts.

## 5. Screens & component hierarchy (MVP built)

```
RootLayout (fonts, frame, AppProvider)
├─ Home            → Header · TodayFocus(Ring) · AskAI · TodayActivity · TipCard×4 · MoodCheck · RecentMilestones
├─ Activities      → Header · CategoryFilter · ActivityCard[] (expand → materials/why/outcome)
├─ Coach           → Header · MessageBubble[] · TypingDots · SuggestedPrompts · InputDock
├─ Milestones      → Header · ProgressRing · MilestoneRow[] (toggle + supportive note)
├─ Journal         → Header · Composer(emoji+text) · MemoryTimeline
├─ Timeline        → Header · TimelineNode[] ("child is here", expand → expected/try/watch)
└─ BottomNav       → Home · Activities · Coach(FAB) · Growth · Journal
```

## 6. Getting started

```bash
npm install
npm run dev        # http://localhost:3006
```

The app runs **fully offline with seed data** (child “Emma”). No keys required.

### Plugging in the real backend

1. **Supabase**: create a project, run `prisma/schema.prisma` (or translate to SQL), enable RLS.
   Set `DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   Replace the `localStorage` in `lib/store.tsx` with Supabase queries via React Query.
2. **AI**: set `OPENAI_API_KEY` (or `ANTHROPIC_API_KEY`) and replace the body of
   `coachReply` in `lib/ai.ts` with a provider call + streaming. The system prompt should
   include the child profile and `MemoryFact`s. The same layer can generate the daily
   `/today` content and weekly reports.

## 7. Status

**Built (MVP):** design system + dark mode · Home dashboard · Daily Activities · AI Coach
(deterministic) · Milestone Tracker · Growth Journal · Development Timeline · bottom nav ·
personalized-by-age data layer · Prisma schema · seed data.

**Next:** onboarding flow (create-child form with Zod + RHF) · Routine Planner · Development
Reports (PDF export) · Achievements · Notifications (push) · Knowledge Library search ·
real Supabase Auth + persistence · real AI provider + streaming + memory distillation · PWA
manifest + service worker + offline cache · growth charts (WHO percentiles).

## 8. Principles

Every design decision must **reduce parental anxiety, increase confidence, and encourage
daily engagement**. Never compare children. Never shame. Celebrate the *parent*. Be
evidence-informed and always point to a pediatrician when appropriate.
