// ─────────────────────────────────────────────────────────────
// KidMap domain model + personalized mock data.
// In production these arrays are served from Supabase and the
// "today" content + coach replies come from the AI layer (lib/ai.ts).
// Everything here is age-personalized and deterministic-per-day.
// ─────────────────────────────────────────────────────────────

export type Child = {
  id: string;
  name: string;
  birthday: string; // ISO date
  gender: "girl" | "boy" | "other";
  heightCm?: number;
  weightKg?: number;
  languages: string[];
  country: string;
  timezone: string;
  premature?: boolean;
  daycare?: boolean;
  temperament?: string;
  favorites: string[];
  allergies: string[];
  medicalNotes?: string;
};

export const seedChild: Child = {
  id: "emma",
  name: "Emma",
  birthday: "2023-12-04",
  gender: "girl",
  heightCm: 92,
  weightKg: 13.2,
  languages: ["English", "Indonesian"],
  country: "Indonesia",
  timezone: "Asia/Jakarta",
  premature: false,
  daycare: true,
  temperament: "Curious & sensitive",
  favorites: ["blocks", "singing", "the color blue", "her stuffed rabbit"],
  allergies: ["peanuts"],
  medicalNotes: "",
};

// ── age helpers ──
export function ageInMonths(birthdayISO: string, now = new Date()): number {
  const b = new Date(birthdayISO);
  let months = (now.getFullYear() - b.getFullYear()) * 12 + (now.getMonth() - b.getMonth());
  if (now.getDate() < b.getDate()) months -= 1;
  return Math.max(0, months);
}
export function formatAge(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} month${m === 1 ? "" : "s"}`;
  if (m === 0) return `${y} year${y === 1 ? "" : "s"}`;
  return `${y} year${y === 1 ? "" : "s"} ${m} month${m === 1 ? "" : "s"}`;
}
export function stageLabel(months: number): string {
  if (months < 3) return "Newborn";
  if (months < 12) return "Infant";
  if (months < 24) return "Young toddler";
  if (months < 36) return "Toddler";
  if (months < 60) return "Preschooler";
  return "Early childhood";
}
// deterministic "today" index so content is stable across a day
export function dayIndex(now = new Date()): number {
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
}

// ── activity categories ──
export const CATEGORIES = [
  { key: "language", label: "Language", color: "blue", icon: "MessageCircle" },
  { key: "motor", label: "Motor skills", color: "green", icon: "Activity" },
  { key: "creativity", label: "Creativity", color: "purple", icon: "Palette" },
  { key: "problem", label: "Problem solving", color: "amber", icon: "Puzzle" },
  { key: "emotional", label: "Emotional", color: "pink", icon: "HeartHandshake" },
  { key: "social", label: "Social", color: "teal", icon: "Users" },
  { key: "confidence", label: "Confidence", color: "orange", icon: "Star" },
  { key: "executive", label: "Executive", color: "indigo", icon: "Brain" },
] as const;
export type CategoryKey = (typeof CATEGORIES)[number]["key"];
export const catColor = (key: string) => CATEGORIES.find((c) => c.key === key)?.color ?? "blue";
export const catLabel = (key: string) => CATEGORIES.find((c) => c.key === key)?.label ?? key;

// ── activities (age-tagged) ──
export type Activity = {
  id: string;
  title: string;
  category: CategoryKey;
  minutes: number;
  difficulty: "Easy" | "Medium";
  ageRange: string;
  summary: string;
  materials: string[];
  prep: string;
  science: string;
  outcome: string;
};

export const ACTIVITIES: Activity[] = [
  {
    id: "a1", title: "Color hunt around the house", category: "language", minutes: 10, difficulty: "Easy", ageRange: "2–3 yrs",
    summary: "Find and name objects of one color together.",
    materials: ["Nothing — just your home"], prep: "Pick a color Emma loves, like blue.",
    science: "Naming objects in a shared-attention 'game' builds vocabulary faster than passive labeling — the child links words to things she chooses.",
    outcome: "New color + object words, and turn-taking in conversation.",
  },
  {
    id: "a2", title: "Block tower challenge", category: "motor", minutes: 10, difficulty: "Easy", ageRange: "2–3 yrs",
    summary: "Stack blocks as high as you can, then knock them down.",
    materials: ["6–10 blocks"], prep: "Clear a flat space on the floor.",
    science: "Stacking refines the pincer grasp and hand–eye coordination, while 'knock down' teaches cause and effect — a core toddler concept.",
    outcome: "Fine-motor control and early counting.",
  },
  {
    id: "a3", title: "Feelings faces", category: "emotional", minutes: 10, difficulty: "Easy", ageRange: "2–3 yrs",
    summary: "Make happy, sad, and surprised faces in a mirror and name them.",
    materials: ["A mirror"], prep: "None.",
    science: "Naming emotions ('emotion labeling') helps toddlers regulate feelings — putting words to big feelings calms the nervous system.",
    outcome: "Emotional vocabulary and self-regulation groundwork.",
  },
  {
    id: "a4", title: "Sort the socks", category: "problem", minutes: 10, difficulty: "Medium", ageRange: "2–3 yrs",
    summary: "Match socks into pairs by color and size.",
    materials: ["A pile of clean socks"], prep: "Grab laundry that needs sorting.",
    science: "Matching and sorting build early categorization and logical thinking — the foundation of later math.",
    outcome: "Classification skills and helpful-at-home confidence.",
  },
  {
    id: "a5", title: "Sing & do actions", category: "language", minutes: 10, difficulty: "Easy", ageRange: "1–3 yrs",
    summary: "Sing a favorite song with hand motions.",
    materials: ["Your voice"], prep: "Choose a song Emma knows.",
    science: "Songs pair rhythm with words, which strengthens memory and phonological awareness — a predictor of reading.",
    outcome: "Speech rhythm, memory, and joyful connection.",
  },
  {
    id: "a6", title: "Playdough shapes", category: "creativity", minutes: 10, difficulty: "Easy", ageRange: "2–4 yrs",
    summary: "Roll, squish, and shape playdough into simple forms.",
    materials: ["Playdough"], prep: "Cover the table.",
    science: "Open-ended sensory play develops creativity and hand strength without a 'right answer', which protects curiosity.",
    outcome: "Creative expression and finger strength.",
  },
  {
    id: "a7", title: "Follow-the-leader", category: "motor", minutes: 10, difficulty: "Easy", ageRange: "2–4 yrs",
    summary: "Take turns leading movements — jump, tiptoe, spin.",
    materials: ["Open space"], prep: "None.",
    science: "Imitating movements builds gross-motor planning and impulse control (stopping when the leader stops).",
    outcome: "Balance, coordination, and self-control.",
  },
  {
    id: "a8", title: "Helper of the day", category: "confidence", minutes: 10, difficulty: "Easy", ageRange: "2–4 yrs",
    summary: "Give Emma one small 'real' job — watering a plant.",
    materials: ["A small watering cup"], prep: "Pick a safe, doable task.",
    science: "Meaningful contribution builds a sense of competence — the root of genuine confidence, more than praise alone.",
    outcome: "Autonomy and a 'I can do it' identity.",
  },
  {
    id: "a9", title: "Take turns rolling a ball", category: "social", minutes: 10, difficulty: "Easy", ageRange: "2–3 yrs",
    summary: "Sit facing each other and roll a ball back and forth, naming whose turn it is.",
    materials: ["A soft ball"], prep: "Clear a small space on the floor.",
    science: "Turn-taking is the earliest building block of reciprocal play and conversation — it's how toddlers learn 'my turn, your turn' before they can say it.",
    outcome: "Early turn-taking and shared attention with another person.",
  },
  {
    id: "a10", title: "Teddy bear tea party", category: "social", minutes: 10, difficulty: "Easy", ageRange: "2–4 yrs",
    summary: "Set up a pretend tea party with stuffed animals and 'serve' everyone.",
    materials: ["Stuffed animals", "Play cups (or real empty cups)"], prep: "Line up 2–3 'guests'.",
    science: "Pretend play with others — even imaginary ones — rehearses real social scripts like greeting, sharing, and caring for someone else's needs.",
    outcome: "Pretend-play skills and early empathy practice.",
  },
];

// ── development timeline ──
export type TimelineNode = {
  key: string;
  label: string;
  months: number;
  expected: string[];
  activities: string[];
  watch: string[];
};

export const TIMELINE: TimelineNode[] = [
  { key: "birth", label: "Birth", months: 0,
    expected: ["Focuses on faces ~20–30 cm away", "Startles to loud sounds", "Grips a finger reflexively"],
    activities: ["Skin-to-skin contact", "Slow face-to-face talking"],
    watch: ["Doesn't respond to loud sounds", "Feeding difficulties"] },
  { key: "6m", label: "6 months", months: 6,
    expected: ["Rolls both ways", "Babbles ('ba', 'ma')", "Reaches for toys"],
    activities: ["Tummy time play", "Peekaboo"],
    watch: ["Doesn't reach for things", "No babbling or smiles"] },
  { key: "12m", label: "12 months", months: 12,
    expected: ["Pulls to stand / first steps", "Says 1–2 words", "Waves bye-bye"],
    activities: ["Cruising along furniture", "Naming everyday objects"],
    watch: ["Doesn't point at things", "Loses skills once had"] },
  { key: "18m", label: "18 months", months: 18,
    expected: ["Walks well, climbs", "Uses 10+ words", "Points to show interest"],
    activities: ["Stacking cups", "Simple picture books"],
    watch: ["No words at all", "Doesn't imitate"] },
  { key: "24m", label: "24 months", months: 24,
    expected: ["Runs, kicks a ball", "2-word phrases", "Sorts shapes/colors"],
    activities: ["Bubble chasing", "Two-step instructions"],
    watch: ["No 2-word phrases", "Can't follow simple instructions"] },
  { key: "30m", label: "30 months", months: 30,
    expected: ["Jumps with both feet", "50+ words, short sentences", "Pretend play emerges"],
    activities: ["Feelings faces", "Simple sorting games"],
    watch: ["Speech very hard to understand", "No pretend play"] },
  { key: "36m", label: "36 months", months: 36,
    expected: ["Pedals a trike", "3–4 word sentences", "Plays alongside other children"],
    activities: ["Turn-taking games", "Drawing circles"],
    watch: ["Frequent falling", "Not playing with other kids at all"] },
];

// ── milestone tracker ──
export type TrackerMilestone = {
  id: string;
  label: string;
  category: CategoryKey;
  typicalRange: string;
  achieved?: boolean;
  custom?: boolean;
};
export const TRACKER: TrackerMilestone[] = [
  { id: "m1", label: "First words", category: "language", typicalRange: "9–14 months", achieved: true },
  { id: "m2", label: "Walking independently", category: "motor", typicalRange: "9–17 months", achieved: true },
  { id: "m3", label: "Running", category: "motor", typicalRange: "18–24 months", achieved: true },
  { id: "m4", label: "Two-word phrases", category: "language", typicalRange: "18–30 months", achieved: true },
  { id: "m5", label: "Scribbles / drawing", category: "creativity", typicalRange: "15–30 months", achieved: false },
  { id: "m6", label: "Parallel play (plays near, not yet with, other children)", category: "social", typicalRange: "18–30 months", achieved: true },
  { id: "m7", label: "Pretend play", category: "social", typicalRange: "24–36 months", achieved: false },
  { id: "m8", label: "Shares or takes turns with help", category: "social", typicalRange: "24–36 months", achieved: false },
  { id: "m9", label: "Toilet training", category: "executive", typicalRange: "24–42 months", achieved: false },
  { id: "m10", label: "Jumping with both feet", category: "motor", typicalRange: "24–36 months", achieved: false },
];

// ── growth journal (auto memories) ──
export type JournalEntry = { id: string; date: string; emoji: string; text: string; category: CategoryKey };
export const JOURNAL_SEED: JournalEntry[] = [
  { id: "j1", date: "2026-07-03", emoji: "🧱", text: "Emma stacked 6 blocks all by herself.", category: "motor" },
  { id: "j2", date: "2026-07-02", emoji: "🎵", text: "Emma sang most of her first full song.", category: "language" },
  { id: "j3", date: "2026-06-30", emoji: "💙", text: "Emma named the color blue without a hint.", category: "language" },
  { id: "j4", date: "2026-06-28", emoji: "🤗", text: "Emma comforted her rabbit when it 'fell'.", category: "emotional" },
];

// ── routine planner ──
export type RoutineItem = { id: string; time: string; label: string; icon: string; color: string };
export const ROUTINE: RoutineItem[] = [
  { id: "r1", time: "07:00", label: "Wake up", icon: "Sun", color: "amber" },
  { id: "r2", time: "07:30", label: "Breakfast", icon: "Utensils", color: "orange" },
  { id: "r3", time: "09:00", label: "Play & explore", icon: "Blocks", color: "green" },
  { id: "r4", time: "12:30", label: "Nap", icon: "Moon", color: "indigo" },
  { id: "r5", time: "15:30", label: "Reading time", icon: "BookOpen", color: "blue" },
  { id: "r6", time: "18:30", label: "Bath", icon: "Droplets", color: "teal" },
  { id: "r7", time: "19:30", label: "Bedtime routine", icon: "Moon", color: "purple" },
];

// ── personalized "today" content (age-aware, day-stable) ──
const pick = <T,>(arr: T[], seed: number) => arr[seed % arr.length];

export function todayContent(child: Child, now = new Date()) {
  const months = ageInMonths(child.birthday, now);
  const d = dayIndex(now);
  const name = child.name;

  const development = pick(
    [
      { focus: "Language explosion", body: `Around this age, ${name}'s vocabulary can grow by several words a week. Narrating your day out loud fuels it.` },
      { focus: "Emerging independence", body: `${name} is learning "I can do it myself." Offering small safe choices reduces power struggles.` },
      { focus: "Pretend play", body: `Imaginative play is blossoming. When ${name} 'feeds' a toy, she's practicing empathy and symbolic thinking.` },
    ], d);

  const brain = pick(
    [
      { pct: 82, text: `By ${formatAge(months)}, a child's brain is about 80–85% of its adult volume — connections form fastest through everyday interaction.` },
      { pct: 84, text: `Toddler brains build over a million neural connections per second. Warm, responsive moments are the wiring.` },
      { pct: 83, text: `Language regions are especially active now. Back-and-forth "serve and return" talk strengthens them.` },
    ], d);

  const activity = ACTIVITIES[d % ACTIVITIES.length];

  const learning = pick(
    [
      `Help ${name} name three feelings today — happy, sad, and one more.`,
      `Count steps out loud as you climb them together.`,
      `Ask "what happens next?" while reading a familiar book.`,
    ], d);

  const nutrition = pick(
    [
      `Offer a "rainbow plate" — 2–3 colors of soft veggies. Toddlers may need to see a food 10+ times before trying it.`,
      `Keep portions toddler-sized (about a tablespoon per year of age) to reduce mealtime battles.`,
      `Let ${name} self-feed with fingers or a spoon — the mess builds independence and motor skills.`,
    ], d);

  const sleep = pick(
    [
      `At this age most toddlers need ~11–14 hours total including one nap. A calm, predictable wind-down matters more than the exact bedtime.`,
      `Dim the lights 30–45 minutes before bed — it cues melatonin and makes settling easier.`,
      `A short, same-order routine (bath → book → bed) signals "sleep is coming" and reduces resistance.`,
    ], d);

  const insight = pick(
    [
      `Big feelings aren't misbehavior — they're a nervous system that hasn't finished developing. Staying calm *is* the lesson.`,
      `You don't need to be a perfect parent. Children thrive on "good enough" care that's warm and consistent.`,
      `Connection before correction: a quick hug often unlocks cooperation faster than a reminder.`,
    ], d);

  return { development, brain, activity, learning, nutrition, sleep, insight };
}

// ── parent achievements (celebrate the parent) ──
export const ACHIEVEMENTS = [
  { id: "ac1", label: "7-day reading streak", icon: "BookOpen", color: "blue", earned: true },
  { id: "ac2", label: "20 activities completed", icon: "Sparkles", color: "purple", earned: true },
  { id: "ac3", label: "Outdoor play x5", icon: "Trees", color: "green", earned: true },
  { id: "ac4", label: "First growth report", icon: "FileText", color: "amber", earned: false },
];

// ── knowledge library ──
export const LIBRARY = [
  { id: "l1", title: "Why toddlers say 'no' to everything", category: "Behavior", minutes: 4, color: "pink" },
  { id: "l2", title: "Gentle ways to encourage new foods", category: "Nutrition", minutes: 5, color: "orange" },
  { id: "l3", title: "Building a bedtime routine that sticks", category: "Sleep", minutes: 6, color: "indigo" },
  { id: "l4", title: "Talking so language develops faster", category: "Language", minutes: 5, color: "blue" },
  { id: "l5", title: "Helping big feelings without punishment", category: "Emotional", minutes: 6, color: "teal" },
  { id: "l6", title: "Screen time in the early years", category: "Behavior", minutes: 4, color: "purple" },
];
