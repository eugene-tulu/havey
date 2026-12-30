# Havey — Design System (official build)

Source of truth for tokens = `src/app/globals.css`. This file explains how to use them.
Drawn from: approved `mockup/v2` design, client reference HTML, `/home/tulu/Downloads/design` knowledge base, and Emil Kowalski's Apple-design / design-engineering principles (`docs/APPLE_DESIGN_NOTES.md`).

---

## 1. Brand idea

**Workplace health is business health — relief for the people who carry the work.**
- Reader: **HR Director / Head of People** (economic buyer) at a Kenyan formal employer with 100–1,000+ staff; with the **OSH/HSE lead** and **CFO** as technical/finance co-signers; the **employee** must trust it.
- Emotional direction: **calm confidence → relief**. Warm, editorial, evidence-led; never clinical-cold, never "wellness-fluff".
- The site must read as a **premium, ownable consultancy** — not a template, not an OSH auditor's brochure.
- Business goal: qualified 30-minute corporate consultations → programmes from KSh 40,000/month.

---

## 2. Colour tokens — only these belong on the canvas

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F6F2E9` | page background (60%) |
| `paper-2` | `#EDE7DA` | evidence / alternate band |
| `board` | `#FCFAF4` | cards on paper |
| `ink` | `#12211C` | primary text (AAA on paper) |
| `ink-muted` | `#55645D` | secondary text (AA on paper) |
| `pine` | `#0F3D33` | brand dark green — dark bands, panels (30%) |
| `pine-2` | `#1B5345` | hover for pine buttons |
| `sage` / `sage-soft` | `#D8E2D8` / `#E8EDE5` | soft panels, radial disc in hero |
| `mist` | `#A8C3B7` | secondary text on pine (AA) |
| `ember` | `#E8622C` | the single accent (≤10%): primary CTA, dots, data punctuation |
| `ember-2` | `#F07442` | ember hover |
| `ember-soft` | `#F3C6AF` | highlight behind H1 em, quiet emphasis on pine |
| `line` / `line-strong` | rgba ink .14 / .24 | hairlines |

**Rules**
- **No blue.** The category is a sea of medical blue — warmth is the strategy.
- One accent only. **Never put white text on ember** — use `ink` on ember (4.93:1 AA).
- Verified ratios: ink/paper 14.9 · muted/paper 5.6 · paper/pine 10.8 · mist/pine 6.4 · ink/ember 4.9 · ember-soft/pine 7.8.
- If a new colour is needed, add it as a token in `globals.css` first; never hard-code hexes in components.

---

## 3. Typography

- **Display / headings:** Fraunces (`font-heading`), weight **560**, letter-spacing **-0.025em → -0.035em** at display sizes; `font-optical-sizing: auto`. Large text gets tighter tracking; body near 0.
- **UI / body:** Manrope (`font-sans`).
- Scale (desktop, fluid):
  - H1 hero: `clamp(3.1rem, 7.4vw, 7rem)`, line-height `.90` (reference 74px@1024 ≈ this at 1440).
  - H2 section: `clamp(1.8rem, 2.5vw, 2.35rem)`, line-height 1.02; page hero H1: `clamp(2.7rem, 5.4vw, 4.9rem)`.
  - H3 / card: Fraunces 500, ~1.5–2rem (feature titles), or Manrope 800 for UI labels.
  - Body: 1rem / 1.6 (lede 1.05–1.2rem). Small labels / eyebrows: .74rem, 800, .18em, uppercase.
- **Eyebrow pattern:** small orange square + uppercase label (reference: orange 6–8px square, letterspacing .14em).
- **H1 highlight:** reference HTML uses a peach highlight behind the italic words *Better work.* (`linear-gradient(transparent 58%, #F3C6AF 58% 90%, transparent 90%)`). Use once on the hero, nowhere else.
- **Numerals:** use `.tnum` (lining + tabular) for prices, stats, calculator outputs. (Bodoni/v3's old-style 4s were rejected for legibility; we use Fraunces/Manrope only.)
- Measure: 45–70ch for body; ledes ≤ 56ch.

---

## 4. Layout & spacing

- `.wrap` = `min(1200px, 100% - 48px)` (36px on ≤520). **Use it for every content container.**
- 12-col asymmetric grid on desktop; sections use a **left intro column (~27–31%) + right content (~69–73%)** rhythm (reference): `grid-cols-[minmax(260px,1.2fr)_3fr]`.
- Section padding: `clamp(48px, 5vw, 76px)`; full-bleed bands (clients, commitment) use no wrapper.
- Radii: buttons pill (30px) per reference; cards 12–16px; image tiles 0 (full-bleed band) or 16px; band/dark CTA 22–24px (if inset).
- Borders: 1px hairline `border-line`; avoid heavy shadows. The only deep shadow allowed is the featured programme card (`0 14px 28px #0f3d3333`).
- Whitespace is the luxury: keep sections generous but do not centre everything; follow the reference's left-aligned editorial evidence style.
- Marketing layout rule from the base: one **deliberate break** per screen (hero cutout crossing the grid / photo bleeding to viewport edge).

---

## 5. Component patterns (from v2 mockup + reference HTML)

- **Header:** sticky; logo mark (pine rounded square + orange dot) + "Havey / REHAB EXCELLENCE CENTRE"; nav (About Us · Services · Industries · Approach · Programmes; keep Insights accessible in footer/links); CTA pill **"Partner With Us →"** → `/consultation`.
- **Hero:** H1 "Healthy people. Better work." (italic *Better work* with peach highlight), subtitle, orange-bar tagline, orange pill "Explore Our Approach →" (or dark pill per demo.png — final reference uses orange). Right: bleeding portrait cutout + faded stretching man + pine disc + sage disc + arch outline + faint grid. No chips in hero (move proof points to bands).
- **Eyebrow → H2 → paragraph → text link** blocks.
- **Service strip:** left intro + 5 icon columns separated by hairlines (icon 44–46px; label .9rem, 800, centered).
- **Detail accordions:** `<details>/<summary>` 5-column grid, 14px card radius; accessible native disclosure.
- **Clients band:** full-bleed; dark pine intro column (~39vw) + 4 photo tiles with gradient caption; then 4 text tiles for IT/telecoms, education, hospitality/retail, construction.
- **Approach timeline:** 6 columns; 34px pine number circles connected by a line; icon; label; one-liner; hairlines between.
- **Programme cards:** 3-up; tag "01 / Essential"; Fraunces price; "Monthly · …"; divider; one-line copy; optional compact feature list (reference HTML includes lists — add on services page or home as space allows); arrow circle button; featured card pine with orange "Recommended" badge. Section sits in a sage rounded panel per reference.
- **Project work table:** simple two-column pricing table, hairline rows, bold right-aligned prices.
- **Commitment band:** pine full-bleed or inset rounded; left headline, middle copy + ember pill Contact Us, right `city.webp` with greyscale/luminosity blend mask to blend.
- **Evidence band (our ICP addition):** paper-2; 3 stat columns; dark pull-quote bar; sourced citations; note "single-population studies".
- **Compliance band (our ICP addition):** pine; s.11 / s.9 / s.6(3) items; note "we do not replace the statutory audit".
- **Buttons:** orange pill (`bg-ember text-ink font-extrabold rounded-[30px]`), dark variant for secondary if needed. No ghost buttons. Hover: translateY(-2px) + lighter ember, 150–200ms ease.
- **Links:** underlined with 2px offset/border in ember on hover.

---

## 6. Motion — Emil Kowalski / Apple-design applied

> **Gate first:** 1) Does it need to animate at all? (frequency) 2) Name the purpose: feedback / spatial consistency / state indication / bridging a jarring change / explanation / delight. If neither → don't animate. 3) Cheapest tool that works: CSS transition → CSS animation/@starting-style → WAAPI → Motion (springs/layout/exit).

**Tokens** (in `globals.css`):
```
--ease-smooth: cubic-bezier(0.23, 1, 0.32, 1)   /* ease-out — entrances and default UI */
--ease-swift:  cubic-bezier(0.77, 0, 0.175, 1)  /* ease-in-out — on-screen movement */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)   /* sheets/drawers */
--dur-press: 140ms · --dur-ui: 200ms · --dur-enter: 260ms · --dur-exit: 200ms · --dur-page: 420ms
```

**Non-negotiables**
- Animate **transform and opacity only** (compositor). Never `transition: all`; always name properties.
- **Never `scale(0)`** — start from 0.96–0.98 + opacity 0.
- Entrances use ease-out; exits are slightly faster and symmetric; **never ease-in** on UI.
- **Hover/press feedback on pointer-down**, not on release. Use `@media (hover: hover) and (pointer: fine)` for hover styles; touch devices must not get stuck hover.
- Respect `prefers-reduced-motion`: fewer/gentler motion (cross-fade/opacity only), never zero comprehension aids, no transform movement.
- Springs for gestures/physical motion: `{ type: "spring", duration: 0.4, bounce: 0 }` default; bounce 0.1–0.3 only for momentum gestures.
- Animate from the current (presentation) value so animations are interruptible.
- **No animation on keyboard-driven repeated actions.** Modal/sheet exits must set `visibility: hidden` when closed (not just opacity).
- Motion applies to page-level moments only: hero entrance, section reveals (subtle 16px translate + opacity, 650ms), card hover (translateY -3px), button press feedback (scale .98), accordion (measured height, 250ms). Keep **every UI feedback < 300ms**.

**Page transitions**
- Use **React 19.3 `<ViewTransition>` + Next 16** (already enabled) — see `node_modules/next/dist/docs/app/guides/view-transitions.md`. Three patterns: shared-element morph (e.g. service icon → page hero), directional route fade/slide (forward/back), crossfade inside a route.
- If a fallback is needed for browsers without View Transitions, the page simply loads normally — never block navigation.
- Page transitions: 300–420ms max; `ease-swift`; opacity + small translateY (8–12px) only. Do not delay link navigation.

**Mouse / cursor interactions** (marketing pages only — appropriate here, not on data surfaces)
- Only inside `@media (hover: hover) and (pointer: fine)`.
- Allowed: magnetic CTA (max 6–8px pull, spring bounce 0), a small cursor halo over hero art / big links (mix-blend or soft ember outline, 24px), subtle image tilt on sector tiles (≤3°), button press scale. **No** `cursor: none` globally, no trailing dots over text, no scroll-jacking.
- Every cursor effect must be optional and non-blocking; keyboard focus & touch remain unaffected.
- Use Motion's `useMotionValue` + `useSpring` (damping 1.0, response ~0.3–0.4) — values only on transform.

**Skills to install for AI builders (optional, free, MIT):**
```
npx skills add emilkowalski/skills@apple-design
npx skills add emilkowalski/skills@emil-design-eng
```
(`docs/APPLE_DESIGN_NOTES.md` has the distilled rules.)

---

## 7. Accessibility checklist (must pass)

- Skip link, `:focus-visible` 3px ember outline, all interactive elements reachable by keyboard.
- Contrast AA: see §2; **never** use ember text under 18px on paper (fails), use pine for small labels; ember on pine only for large decorative/non-text.
- Semantic HTML (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), one `h1`/page.
- Native `<details>` accordions; real `<button>`s; labelled inputs (visible label, not just placeholder).
- `aria-live="polite"` for form status and calculator output.
- `prefers-reduced-motion` covered; no autoplay video; no flashing.
- Images: meaningful alt text (decorative = empty alt); width/height set / `next/image`.
- Forms: error text inline, focus first error, never rely on colour alone.

---

## 8. Copy & voice

- Short sentences. Concrete body words: **load, strain, weight, ease, release, recover**.
- Never: "wellness solutions", "synergy", "holistic", "world-class".
- Proof over adjectives: sourced statistics, "audit-ready", "anonymised reporting", "physiotherapy-led", "consent-led".
- UK/Kenyan English spelling ("organisations", "programme", "centre").
- Known-good lines: "Healthy people. Better work." · "Workplace health is business health." · "The moment your shoulders drop." (v2 brand line; keep as footer/commitment option) · "The cost is already at work." · "Model the cost for your team." · "Healthier employees. A stronger organisation."
- Numbers: 70.8% nurses Kakamega (Olutende 2022) · 77.6% bank workers Addis Ababa (Dagne 2020) · 64% UoN teaching staff low back pain (Diallo 2020). Always cite; label single-population.

---

## 9. Design knowledge check (from `/home/tulu/Downloads/design` — non-negotiable)

- **Leverage point** per screen (one thing seen first); **read path** first → then → finally; **grid** chosen and nameable; **one deliberate break**; **tempo** fast→slow→fast; **60/30/10** colour budget; highest contrast on primary CTA; **no ghost buttons**; **contrast** AA/AAA; **thumbnail** test; **dark/light** surfaces hold.
- Run the **LIFT rubric** (Leverage · Internal rhythm · Friction & flow · Transferability) before considering a page done. Scores and notes belong in the build changelog.

---

## 10. Don't list (quick)

- Don't add blue, gradients, glassmorphism, purple, dark mode by default, stocky icon libraries.
- Don't scale text up with extra weights instead of hierarchy.
- Don't animate frequently triggered UI, don't use `transition: all`, don't use `ease-in`, don't block navigation with transitions.
- Don't build new components with the default shadcn look without re-skinning to these tokens.
- Don't write content that isn't backed by `docs/ICP.md` or the client profile.
