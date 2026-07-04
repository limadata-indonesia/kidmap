import { Child, ageInMonths, formatAge } from "./data";

// ─────────────────────────────────────────────────────────────
// AI Coach abstraction.
// MVP: a deterministic, personalized, evidence-informed responder
// so the app works with no API key. In production, replace
// `coachReply` with a call to OpenAI/Claude, passing the child
// profile + conversation history as system context (see README).
// ─────────────────────────────────────────────────────────────

export type CoachMessage = { id: string; role: "user" | "coach"; text: string };

type Topic = {
  match: RegExp;
  build: (name: string, age: string) => string;
};

const TOPICS: Topic[] = [
  {
    match: /bit(e|ing|es)/i,
    build: (name, age) =>
      `Biting is really common around ${age} — and I know it feels alarming.\n\n**Why it happens:** at this age ${name} has big feelings but not many words yet. Biting is usually communication — frustration, over-excitement, teething, or seeking a reaction — not aggression.\n\n**What helps:**\n• Stay calm and low-key: "No biting. Biting hurts." Big reactions can accidentally reward it.\n• Name the feeling for her: "You were so frustrated you wanted that toy."\n• Give the word or action to use instead ("say 'mine'", or hand her a teether).\n• Watch for triggers (tired, hungry, crowded) and get ahead of them.\n\n**When to check with your pediatrician:** if biting is frequent, breaks skin often, or comes with big delays in talking or connecting.`,
  },
  {
    match: /sleep|nap|bedtime|won.?t sleep|wake/i,
    build: (name, age) =>
      `Sleep struggles at ${age} are one of the most common things parents ask me about — you're not doing anything wrong.\n\n**Why it happens:** toddlers are testing independence, their imaginations are growing (hello, "one more book"), and overtiredness actually makes settling *harder*.\n\n**What helps:**\n• Keep a short, same-order routine: bath → book → cuddle → bed.\n• Dim lights 30–45 min before bed to cue melatonin.\n• Watch the wake window — an overtired ${name} fights sleep more.\n• Calm consistency beats perfection; boundaries can be warm.\n\n**When to check with your pediatrician:** loud snoring or pauses in breathing, or sudden major changes in sleep.`,
  },
  {
    match: /vegetable|veg|eat|food|refus|picky|won.?t eat/i,
    build: (name, age) =>
      `Picky eating peaks in the toddler years — it's a normal developmental stage, not a failure at the dinner table.\n\n**Why it happens:** growth slows after age one (so appetite drops), and toddlers assert control through food. Neophobia (fear of new foods) is wired in and protective.\n\n**What helps:**\n• Keep offering without pressure — kids may need to see a food 10+ times before trying it.\n• Serve a new food *next to* a loved one, in tiny amounts.\n• Let ${name} decide *how much* to eat; you decide *what* is offered.\n• Eat it yourself and stay neutral — no bribes or "one more bite" battles.\n\n**When to check with your pediatrician:** weight loss, choking/gagging on textures, or a very short list of accepted foods.`,
  },
  {
    match: /tantrum|melt|scream|cry|angry|hit(t?ing)?|throw/i,
    build: (name, age) =>
      `Tantrums at ${age} are a sign of a developing brain, not bad behavior — the "thinking" part of the brain is still under construction.\n\n**Why it happens:** ${name} feels a big emotion but can't yet regulate it or fully explain it. Overwhelm spills out as a meltdown.\n\n**What helps:**\n• Keep yourself calm — your steady nervous system helps regulate hers.\n• Name it: "You're really angry the show ended."\n• Stay close and safe; hold the boundary kindly.\n• Reconnect after; teach the lesson once she's calm, not mid-storm.\n\n**When to check with your pediatrician:** tantrums that are extremely long/frequent, self-harm, or big struggles connecting with others.`,
  },
  {
    match: /potty|toilet|pee|poop|diaper/i,
    build: (name, age) =>
      `Toilet learning has a *wide* normal range (often 24–42 months) — readiness matters far more than age.\n\n**Signs ${name} may be ready:** staying dry longer, noticing when she goes, interest in the toilet, able to follow simple steps.\n\n**What helps:**\n• Follow her lead — pushing before she's ready usually backfires.\n• Make it low-pressure and celebrate effort, not just success.\n• Expect accidents; stay matter-of-fact and kind.\n\n**When to check with your pediatrician:** pain, constipation, or if it's causing a lot of distress for either of you.`,
  },
  {
    match: /talk|speak|word|language|speech|late/i,
    build: (name, age) =>
      `Language develops across a wide range, and comparing to other kids rarely tells the full story.\n\n**What supports it:** the single best thing is back-and-forth "serve and return" talk — narrate your day, pause for her to respond (even babble), and read together daily.\n\n**A few reassuring notes:** bilingual homes (like yours) can look "slower" at first but children catch up and gain a lifelong advantage.\n\n**When to check with your pediatrician / a speech therapist:** no words by ~18 months, no 2-word phrases by ~24 months, or loss of skills she once had. Early support is gentle and effective.`,
  },
];

const GENERIC = (name: string, age: string) =>
  `Thanks for sharing — parenting a ${age}-old is a lot, and asking is exactly the right move.\n\nHere's how I'd think about it with ${name} specifically: start by noticing the *pattern* (when does it happen, what came just before, how does she recover?). Most toddler behavior is communication, so naming the likely feeling and staying calm is usually the first step.\n\nTell me a little more — when it happens and what you've already tried — and I'll tailor concrete next steps. And for anything that worries you or feels persistent, your pediatrician is a great partner to loop in.`;

export async function coachReply(child: Child, question: string, _history: CoachMessage[] = []): Promise<string> {
  const age = formatAge(ageInMonths(child.birthday));
  const topic = TOPICS.find((t) => t.match.test(question));
  const text = topic ? topic.build(child.name, age) : GENERIC(child.name, age);
  return text;
}

export const SUGGESTED_PROMPTS = [
  "My daughter won't sleep at bedtime",
  "She refuses vegetables",
  "She keeps biting at daycare",
  "How can I support her talking?",
  "She has big tantrums — help",
];
