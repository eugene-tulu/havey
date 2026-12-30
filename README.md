# Havey Rehab Excellence Centre — Official Website

Marketing site for **Havey Rehab Excellence Centre** — workplace ergonomics, occupational musculoskeletal health and return-to-work support for Kenyan and East African employers.

- **Stack:** Next.js 16.5 (App Router, Turbopack) · React 19.3 · TypeScript · Tailwind CSS v4 · shadcn/ui (base-nova) · Motion 15 · `next/font` (Fraunces + Manrope)
- **Design direction:** the approved v2 mockup (`../mockup/v2/`) aligned to the client reference HTML (see `docs/BUILD_CHANGELOG.md`).
- **Docs for builders:** [`docs/`](docs) — read `BUILD_CHANGELOG.md` first, then `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `STACK_DECISIONS.md`, `CONTENT_MAP.md`, `ICP.md`, `APPLE_DESIGN_NOTES.md`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # must pass before committing
npm run lint
npm run typecheck
```

## Status

- ✅ Repo scaffold, design tokens, fonts, metadata, favicon, images (`public/images`), documentation.
- ⏳ Home + inner pages in Next.js, motion layer, cursor interactions, page transitions, forms & calculator, SEO, deployment.
- The current `src/app/page.tsx` is a **foundation-preview placeholder** — it will be replaced by the real homepage.

## Assets

`public/images/` contains the client's processed assets: hero cutout (`lady.webp`, `lady-hero.webp`), secondary cutout (`stretcharms.webp`), `city.webp`, four sector photos cropped from `office.webp`, and the 11 icon crops from `symbols.webp`. See `docs/BUILD_CHANGELOG.md`.

## Deploy

Planned: Vercel (zero config). Set `NEXT_PUBLIC_SITE_URL` once the domain exists. See `.env.example`.

## Working principles

- Colours: warm paper / pine green / ember accent only. No blue.
- Type: Fraunces (display) + Manrope (UI).
- Motion: CSS-first, purposeful, restrained; follow Emil Kowalski's Apple-design gates (see `docs/APPLE_DESIGN_NOTES.md`).
- Accessibility: AA/AAA contrast, focus-visible, reduced-motion, keyboard operability.

**Read `AGENTS.md` before contributing.**
