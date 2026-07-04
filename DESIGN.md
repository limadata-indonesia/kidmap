# KidMap — Redesign: Soft Organic Minimalism

A premium redesign of the KidMap app. Functionality, routes, data model, and component
behavior are **unchanged** — the transformation happens in the design-token layer, a few
new glanceable dashboard modules, and motion. This doc is the audit + the reasoning.

---

## 1. Design philosophy — “Soft Organic Minimalism”

Calm, trustworthy, effortless — Apple × Headspace × Notion for exhausted parents.
No glassmorphism, no heavy gradients, no loud colors, no cartoon UI. Large whitespace,
rounded corners (20–28px), gentle shadows, nature-inspired accents, minimal cognitive load.

## 2. What changed & why (every change earns its place)

| Area | Before | After | Improves |
|---|---|---|---|
| **Palette** | Bright teal + saturated hues on cool off-white | Sage-green primary, ivory bg, warm-beige surfaces, **muted** organic accents | Trust, emotional comfort |
| **Text color** | Near-black `#262E3A` | Warm dark gray `#3A3E3A` (light) / soft ivory (dark) — *never pure black/white* | Readability, calm |
| **Accents** | Neon-ish blue/green/orange/purple | Soft blue, muted coral, soft mustard, dusty indigo, soft rose/teal/lavender | Reduces visual noise |
| **Shadows** | Cooler, heavier | Warmer, gentler (`0 4px 20px -10px`) | Premium softness |
| **Typography** | Ad-hoc sizes | Formal scale: Hero / H1 / H2 / H3 / Body / Caption / Label | Consistency, hierarchy |
| **Home** | Dashboard | + **Growth summary** stats, **Routine** strip, **Notification** bell | Glanceability (brief priorities) |
| **Motion** | CSS entrance only | + **Framer Motion** soft page transitions (`app/template.tsx`) | Perceived quality |
| **Focus** | Browser default | Sage `:focus-visible` ring, 48px min touch targets, larger tap areas | Accessibility (WCAG AA) |

## 3. Color tokens (semantic, light + dark)

Defined as CSS variables in `app/globals.css`; consumed via Tailwind (`bg-card`, `text-ink`…).
Changing the token re-skins the **entire** app — no per-screen edits.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | Ivory `#FAF8F3` | `#15171A` | App background |
| `--card` | White | `#1E2125` | Card surface |
| `--card-2` | Warm beige `#F2EDE4` | `#262A2E` | Insets, chips |
| `--ink` | Warm gray `#3A3E3A` | Soft ivory `#E8E9E4` | Text |
| `--muted` | `#8C8F87` | `#9AA09A` | Secondary text |
| `--line` | `#E9E3D8` | `#2C3035` | Hairlines |
| `--primary` | Sage `#4E876C` | Sage `#7FB093` | Primary action, active nav |

Accents (fixed, light+dark safe): `blue #6E9AC4`, `green/success #6FAE84`, `coral/orange #DB8A76`,
`mustard/amber #CDA85C`, `purple #9B93C0`, `rose/pink #D48FA6`, `teal #6FA6A0`, `indigo #8089BE`,
`warning #E0A968`, `error #D3857B`. **Never color-only:** status also uses icon + label.

## 4. Typography scale (`Plus Jakarta Sans` display · `Inter` body)

`.text-hero` 32/1.08 · `.t-h1` 25.6/1.15 · `.t-h2` 20.8 · `.t-h3` 16.8 · `.t-body` 15.2/relaxed
· `.t-caption` 12.8 · `.eyebrow` 11 uppercase. Generous line-height throughout.

## 5. Spacing — 8-point system

Tailwind’s 4px scale used on 8pt multiples: card padding 20 (`p-5`), section gap 16 (`space-y-4`),
inner gap 12 (`gap-3`), chip padding 12×6. Consistent rhythm across every screen.

## 6. Motion

- **Page transitions:** `app/template.tsx` — Framer Motion fade + 8px rise, 340ms, soft easing.
- **Entrance:** `.reveal-up` fail-safe (base state visible → animates; safe for SSR / no-JS).
- **Tap:** buttons/cards `active:scale-[0.97]`.
- Respects `prefers-reduced-motion` (all animation collapsed).

## 7. UX / UI / A11y audit — findings addressed

- **Glanceability:** home now surfaces attendance-of-the-day equivalents (development, activity,
  growth stats, routine) above the fold; one primary action per screen preserved.
- **Touch targets:** buttons min-height 48px; nav items and mood/emoji targets enlarged.
- **Contrast:** dark-gray-on-ivory and ivory-on-charcoal both clear AA for body text; primary
  button uses white on sage (AA-large / UI). Status never relies on hue alone.
- **Focus states:** visible sage focus ring app-wide via `:focus-visible`.
- **Never-shaming:** milestone copy unchanged (supportive, wide-range, pediatrician prompt).
- **Overflow:** `overflow-x: hidden` guard; horizontal modules use momentum scroll, no clipping.

## 8. Recommended next (not yet built)

Skeleton loaders + empty/error states as shared components; voice notes & media in Journal;
AI streaming + save/bookmark advice; growth charts (WHO percentiles); onboarding flow;
formal Storybook of the component library; dark-mode QA pass on every screen.
