<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Havey Rehab Excellence Centre — project rules for AI builders

**Read first, in this order:** `docs/BUILD_CHANGELOG.md` → `docs/DESIGN_SYSTEM.md` → `docs/ARCHITECTURE.md` → `docs/STACK_DECISIONS.md` → `docs/CONTENT_MAP.md` → `docs/ICP.md` → `docs/APPLE_DESIGN_NOTES.md`. Then work.

- **What this is:** the official marketing site for Havey Rehab Excellence Centre — a Nairobi workplace ergonomics / occupational musculoskeletal health consultancy. The reader is an **HR Director** at a Kenyan formal employer (100–1,000+ staff), with an OSH/HSE lead and a CFO as co-signers. Business goal: qualified 30-minute corporate consultations → programmes from KSh 40,000/month.
- **This is Next.js 16.** APIs differ from your training data (see the auto block above). Read `node_modules/next/dist/docs/` before using unfamiliar features. The root layout already uses the Next 16 `LayoutProps<"/">` global type.
- **Design direction:** the approved **v2 mockup** (`../mockup/v2/`, demo-aligned home) + the client reference HTML in `/media/sf_Downloads/Tulu/Mines/havey/assets/Havey - Rehab Excellence Centre.html`. Use the reference for copy/section inventory; rebuild it responsively — never port the 1024px `zoom` hack or inline base64 images. Do not use the declined v3-alt (Bodoni/"Load Line") design.
- **Stack:** Next 16 App Router · TypeScript · Tailwind v4 · shadcn/ui (base-nova/Base UI) selectively · Motion (`motion/react`) · `next/font` (Fraunces + Manrope) · `next/image`. Tokens live in `src/app/globals.css`.
- **Colour law:** only the brand tokens (`paper`, `paper-2`, `board`, `ink`, `ink-muted`, `pine`, `pine-2`, `sage*`, `mist`, `ember*`, `line*`). No raw Tailwind palette colours, no blue. Never white text on `ember`.
- **Motion law (Emil Kowalski / Apple):** gate first (frequency → purpose → cheapest tool). CSS-first; animate transform/opacity only; no `transition: all`; no `scale(0)`; no `ease-in`; UI feedback <300ms; springs only for gestures; respect `prefers-reduced-motion`; hover gated on `(hover:hover) and (pointer:fine)`; no scroll-jacking; no sitewide custom cursor. Page transitions use React 19.3 `<ViewTransition>` (see Next doc). Full rules in `docs/DESIGN_SYSTEM.md §6`.
- **Copy law:** use `docs/CONTENT_MAP.md` + the client profile. UK/Kenyan English: organisation, programme, centre. Quote evidence exactly with citations (70.8% nurses Kakamega · 77.6% Addis Ababa bank workers · 64% UoN staff LBP). Never invent client logos, metrics or claims.
- **Pricing (latest profile):** Essential KSh 40,000/month · **Premium** KSh 80,000/month · Enterprise from KSh 800,000/year. Never revert to the old "Professional 75k / Enterprise 150k".
- **Assets:** `public/images/` holds the client's processed assets (lady-hero, stretcharms, city, sector-*, icon-*). 4 sectors have no photos yet — use the reference's text tiles, don't fake with stock.
- **Content files:** add page copy/data under `src/content/*.ts`; keep JSX free of large copy blocks.
- **Commands:** `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`. Build + lint must pass before any commit.
- **Changelog discipline (mandatory):** append a dated entry to `docs/BUILD_CHANGELOG.md` after every meaningful change — what changed, files touched, why, any decision. Never rewrite prior entries; correct with a new one.
- **Accessibility:** skip link, focus-visible, semantic landmarks, labelled inputs, aria-live for statuses, alt text, keyboard operability, reduced-motion. Contrast ≥ AA. See DESIGN_SYSTEM/docs.
- **Do not:** add new libraries without a decision entry; add dark mode toggle, 3D, preloaders, carousels or GSAP; use default shadcn styling; duplicate v2's bespoke CSS wholesale — use Tailwind utilities + tokens and a small number of component classes.
- **Definition of done for a page:** responsive 390/768/1024/1440 · keyboard/skip-link pass · reduced-motion pass · `build` + `lint` pass · changelog appended · LIFT rubric score noted (Leverage/Internal rhythm/Friction & flow/Transferability).
