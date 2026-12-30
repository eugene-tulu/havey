# Apple Design & Design-Engineering notes (Emil Kowalski)

**Source:** `emilkowalski/skills` — skills `apple-design` (MIT © 2026 Emil Kowalski) and `emil-design-eng`, distilled from Apple's WWDC talks ("Designing Fluid Interfaces", "The Details of UI Typography", "Principles of Great Design"). Install the full skills locally with:

```bash
npx skills add emilkowalski/skills@apple-design
npx skills add emilkowalski/skills@emil-design-eng
```

Use the rules below when building or reviewing any animation / interaction in this repo. They are the review vocabulary for motion PRs.

---

## The gate (before any animation)

1. **Should it animate at all?** Frequency decides: 100+/day → never animate; tens/day → near-imperceptible or nothing; occasional (modals, drawers) → standard; rare/first-time → delight budget lives here.
2. **Name the purpose** — Feedback · Spatial consistency · State indication · Preventing a jarring change · Explanation · Delight. Can't name it → don't animate.
3. **Cheapest tool that works:** CSS transition → CSS animation / `@starting-style` → WAAPI → Motion (springs/layout/exit/gestures). CSS for predetermined motion; JS only for dynamic / interruptible motion.
4. Respect **reduced motion** & **pointer gating** in the same commit.

## Properties & timing

- Animate **transform and opacity** only. Never `transition: all`. Never `scale(0)` — start at 0.96–0.98 + opacity 0.
- Entrances: **ease-out**; on-screen movement: ease-in-out; hover/colour: ease; constant: linear. **Never ease-in on UI.**
- Tokens (in `globals.css`):
  - `--ease-smooth: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-swift: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Durations: press feedback 100–160ms · tooltips/small popovers 125–200ms · dropdowns/selects 150–250ms · modals/drawers 200–500ms · toasts 400ms. **UI animations stay under 300ms** (documented exceptions: modals, drawers, sheets, toasts).
- Springs over durations for anything a user touches: default `{ type:"spring", duration:0.4, bounce:0 }` (critically damped); bounce 0.1–0.3 only after momentum (drag/flick) — never on a menu that just faded in.
- Exits mirror entrances, slightly faster. Use transitions (not keyframes) for rapidly retriggered UI so they retarget from the current value.
- **Interruptibility** is the most important principle: animate from the live presentation value; carry velocity through a reversal. No brick walls.

## Typography (Apple)

- **Tracking is size-specific** — large display: negative (−0.02 to −0.035em); body near 0; small text slightly positive. Never one letter-spacing for all sizes.
- Leading inversely tracks size — tight on headings, looser on body.
- Build hierarchy from **weight + size + leading as a set**, not size alone.
- Spacing/type in rem so user text-size settings scale layout.
- Fraunces (display) + Manrope (body) here; apply optical sizing & the scale in `docs/DESIGN_SYSTEM.md`.

## Materials, grouping, feedback

- Translucency (backdrop blur, tint, hairline) marks floating functional layers (sticky header, menus) — not decoration.
- Feedback should fire **on pointer-down and continuously** during a drag — never only at the end. Controls sit next to what they change. Labels direct & specific.
- Rubber-band at boundaries (soft limits) instead of a hard stop.
- **Spatial consistency:** symmetric enter/exit paths; transform-origin at the trigger (modals are centre-anchored — exempt).
- Closed elements stay unclickable & untabbable: `visibility:hidden` + `transition` flips visibility at exit end (not just opacity/pointer-events).

## Accessibility (ships with motion)

- `@media (prefers-reduced-motion: reduce)` — fewer & gentler, not zero: keep comprehension transitions, drop transform-based motion (cross-fade only).
- `@media (hover: hover) and (pointer: fine)` around hover transforms — touch must not get sticky hover.
- In JS: `const reduce = useReducedMotion()` and swap slide/spring targets for opacity.
- Honour `prefers-reduced-transparency` / `prefers-contrast` where relevant; don't lock out focus states.

## The eight design principles (review vocabulary)

1. **Purpose** — decide what *not* to build; spend the user's attention only where it pays.
2. **Agency** — keep people in control; choices; forgiveness (undo); confirmations only for irreversible harm.
3. **Responsibility** — act in the user's interest; privacy by design; anticipate misuse.
4. **Familiarity** — build on known metaphors; consistency so people can predict.
5. **Flexibility** — adapt to device/context/abilities; personalise when no single layout fits.
6. **Simplicity (not minimalism)** — strip the unnecessary; hierarchy, plain language; sometimes extra context simplifies.
7. **Craft** — every spacing, timing, alignment is deliberate and defensible; detail builds trust.
8. **Delight** — the result of getting the other seven right, not confetti on top.

## Applied to Havey (what that means here)

- Hero: left H1 + portrait cutout; the only cursor effect allowed is a small halo on the hero art + magnetic CTA (pointer:fine only). No scroll-jacking.
- Section reveals: 16px rise + opacity, ~650ms ease-out, once, reduced-motion → fade only.
- Screen/neck demo: state-driven transforms with spring (or CSS) — interruption safe; keys/slider accessible.
- Page transitions (React `<ViewTransition>` in Next 16): shared icon/photo morph + soft crossfade ≤ 420ms; never delay navigation; browsers without support just load.
- Buttons: press highlight immediately on pointer-down; hover lift 2px (150ms ease); accessible focus.
- Everything else: css-first, <300ms; no animation on nav repeats/keyboard-invoked actions.

## Rules specific to this project from the design base (`/home/tulu/Downloads/design`)

- One **leverage point** per screen; a clear read path; a chosen grid with one deliberate break; tempo fast→slow→fast; colour budget 60/30/10; primary CTA has the highest contrast **and is never a ghost button**; contrast ≥ AA/AAA; thumbnail, dark/light and 390px tests; the LIFT rubric (Leverage · Internal rhythm · Friction & flow · Transferability) is scored before a page is considered done.

---

*Reference excerpts consulted 2026-12-30: `emilkowalski/skills/skills/apple-design/SKILL.md`, `.../emil-design-eng/SKILL.md` (MIT © 2026 Emil Kowalski).*
