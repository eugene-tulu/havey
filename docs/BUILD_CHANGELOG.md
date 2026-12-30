# Havey — Build Changelog & AI Handoff Log

> **This file is the single narrative record of the engagement.** Future AI builders and developers: read this first, then `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, `docs/STACK_DECISIONS.md`, `docs/CONTENT_MAP.md`, and `docs/ICP.md` before writing a line of code.
>
> **Changelog rules:** append a dated entry for every meaningful change (design, code, content, decision). Never rewrite history — correct it with a new entry. Always name the files involved. Keep entries specific enough that someone can resume without the chat transcript.

**Project:** Havey Rehab Excellence Centre — official marketing site
**Repo root:** `site/` (git-initialised, Next.js 16.5.3)
**Design source of truth:** `../mockup/v2/` (approved direction) + client reference HTML in `/media/sf_Downloads/Tulu/Mines/havey/assets/Havey - Rehab Excellence Centre.html`
**Client:** Havey Rehab Excellence Centre, Nairobi, Kenya — workplace ergonomics, occupational musculoskeletal health & rehabilitation

---

## 1. Project history (pre-code, condensed but complete)

### 2026-12-27 — Client documents & ICP research
- Received `COMPANY PROFILE.docx` and `WEBSITE OUTLIER.docx` (client folder `/media/sf_Downloads/Tulu/Mines/havey/`).
- Produced `Havey_ICP_Research.md` (at the engagement root, copied to `docs/ICP.md`).
- Key findings that still drive the site:
  - Core ICP: HR Director / Head of People at Kenyan formal employers (100–1,000+ staff); co-signers: OSH/HSE lead, CFO; must not betray employee trust.
  - Drivers: OSH Act 2007 (s.11 annual audit, s.9 safety & health committee ≥20 staff, s.6(3) risk assessment), WIBA 2007, rising group medical costs and MSK burden.
  - Evidence: 70.8% of nurses in Kakamega County (Olutende et al., 2022), 77.6% of Addis Ababa bank workers (Dagne et al., 2020), 64% of University of Nairobi teaching staff reported low back pain (Diallo et al., 2020); plus 76.5% LBP among Nairobi sedentary office workers and 90.5% among hospital employees cited in the UoN paper.
  - Pricing from the original profile: Essential KSh 40,000/mo, Professional KSh 75,000/mo, Enterprise from KSh 150,000/mo (superseded 2026-12-29 by the updated profile — see below).
  - Competitor white space: nobody owned an integrated, physiotherapy-led, retainer-based workplace MSK programme in Kenya.
- Built the first homepage mockup `mockup/index.html` + `mockup/DESIGN_NOTES.md` + PDF. Visual language: warm paper, pine green, signal orange, Fraunces + Manrope, rounded cards, ring/wheel motif, an interactive screen-height/head-tilt demo.

### 2026-12-27 — Client design comparison → v2 merged prototype
- Client supplied `Claude_Haveywebsitedesign.html` (7-page prototype).
- Wrote `mockup/COMPARISON.md`; merged the two: our ICP content/identity + their 7-page structure, About page, screen demo, cost calculator, plain-English page headlines.
- Built `mockup/v2/` — **seven static pages** (Home, About, Services, Industries, Approach, Insights, Consultation) with shared `assets/site.css`, `assets/site.js`; screenshots and section-aligned PDF.
- **2026-12-29: client chose v2** as the preferred direction.
- Updated v2 to the **New_COMPANY_PROFILE.docx** (and later the Markdown copy):
  - Essential — KSh 40,000/month · Nairobi & environs · 25–150 staff.
  - **Premium** (renamed from Professional) — **KSh 80,000/month** · ongoing interventions.
  - **Enterprise** — **from KSh 800,000/year** · large organisations.
  - Feature lists replaced with the profile's actual inclusions (on-site treatment caps, wellness-day frequency, physio capacity, reporting cadence).
  - Project rates added to the pricing note: workshops from KSh 30,000; workspace assessments from KSh 25,000; individual MSK screening KSh 3,500 (full table later added from the reference HTML).
  - About page geography updated to "Nairobi … expanding across East Africa — Uganda, Tanzania and Rwanda — with wider African markets to follow."

### 2026-12-28 — Brand audit (Kenya + East Africa)
- `mockup/v3-alt/BRAND_AUDIT.md` — 25+ brands across 5 clusters (safety/compliance, occupational health, physio clinics, wellness/EAP, pan-African/global); contact sheets in `mockup/v3-alt/brand-audit/`.
- Findings: 11 of 15 viewable sites lead with blue/cyan/navy; warm palettes & editorial serif are rare; **no one owns integrated workplace MSK health**; proof (logos, credentials, scale) wins; ergonomics is a line item inside safety consultancies or a clinic add-on; brand leaders in the region: The Rehab Clinic (UG), ApexCare (TZ), Physio International (UG); Kenya proof leaders: Oasis, Mantra, ISTC, Octopus.
- Havey v2's gaps identified: clinic-style name, placeholder logo, no photos/proof, Kenya-only legislation language.

### 2026-12-28 — Alternative concept v3-alt ("The Load Line") — NOT chosen
- `mockup/v3-alt/BRIEF.md` (answers the five strategy questions) + `DIRECTION.md` (The Load Line concept, tension→release, copy "Work shouldn't hurt.", Bodoni Moda experiment).
- Built `mockup/v3-alt/index.html` (scroll-straightening load line, screen demo, stage ring, calculator) + screenshots + PDF.
- **Client prefers v2.** Keep v3-alt for reference only; do not merge its typography (Bodoni) or copy into the official build.

### 2026-12-30 — Client provides demo image, assets and reference HTML
- Client sent `demo.png` — a 1024×1536 mockup, then the actual assets folder:
  - `lady.webp` (864×1152 transparent cutout, smiling woman with glasses, green top)
  - `stretcharms.webp` (864×1152 transparent cutout, man stretching arms overhead)
  - `office.webp` (1344×756 sheet of 4 photo tiles: office desks, manufacturing worker, healthcare worker, logistics worker)
  - `city.webp` (1344×756, person arms outstretched over Nairobi skyline)
  - `symbols.webp` (1152×864 icon sheet: 5 service icons + 6 approach icons)
  - Later: `Havey - Rehab Excellence Centre.html` (the source of demo.png — a 1024px fixed one-page landing page, with the same colour tokens `#0f3d33/#e8622c/#f4f0ea`, Fraunces + Manrope) and `Havey_Company_Profile.md` (the updated profile in Markdown).
- **Client feedback:** the first asset-swapped version "looks amateur; demo.png looks like work by a pro designer."
- **Response — v2 homepage redesigned to follow the demo/reference art direction** (files in `mockup/v2/`):
  - Hero rebuilt: full-bleed portrait cutout (cropped `lady-hero.webp` 864×717), faded `stretcharms.webp`, pine disc, sage disc, arch outline, grid; H1 left (Fraunces 560, 7.4vw), corporate subtitle, orange-bar tagline, dark pill button.
  - Services → compact 5-icon strip with the real icon crops from `symbols.webp`.
  - Clients band → full-bleed dark-pine intro + 4 photo tiles (cropped from `office.webp` into `sector-banking.webp`, `sector-manufacturing.webp`, `sector-healthcare.webp`, `sector-logistics.webp`).
  - Evidence band retained (ICP differentiator): 70.8 / 77.6 / 64 stats + pull quote.
  - Approach → 6-step timeline with real step icons and numbered circles.
  - Programmes → demo-style cards with short descriptors (home).
  - Commitment band → full-bleed pine + `city.webp` with green duotone blend + "Contact Us".
  - Footer → light footer (logo, nav, social, Nairobi) on home.
  - Global refinements: eyebrow square markers, larger h1, h2 weight 560, section scale, header CTA → "Partner with us", light footer applied to all v2 pages.
  - Process notes: screenshots taken with headless Brave (1440 and 390 widths); inner pages re-captured; a PDF rebuild was planned but **superseded by the official build**.
- **Assets processed into `mockup/v2/assets/img/`** (then copied into this repo's `public/images/`):
  - `lady.webp`, `lady-hero.webp` (new crop 0,213→864,930), `stretcharms.webp`, `city.webp`
  - `sector-banking.webp` 301×381, `sector-manufacturing.webp` 290×380, `sector-healthcare.webp` 289×380, `sector-logistics.webp` 319×378 (bbox crops of `office.webp`)
  - `icon-ergonomics.png`, `icon-msk.png`, `icon-rehab.png`, `icon-training.png`, `icon-reporting.png`
  - `icon-step-consultation.png`, `icon-step-assessment.png`, `icon-step-analysis.png`, `icon-step-implementation.png`, `icon-step-monitoring.png`, `icon-step-reporting.png`
- **Reference HTML sections** (read & logged 2026-12-30): Hero → About Us (vision/mission + 6 values) → Services strip → 5 service detail accordions → Who We Serve (4 photo tiles + 4 industry text tiles) → Approach timeline → Programmes cards (with feature lists, in a sage rounded panel) → Project Work pricing table → Clinical Governance (3 cards) → Our Commitment band → Partner With Us contact block → dark footer. Also contains exact copy for all sections.

### 2026-12-30 — Official build begins
- Created `site/` (outside `mockup/`) and scaffolded **Next.js 16.5.3** (App Router, TypeScript, Tailwind v4, ESLint, `src/` dir, import alias `@/*`), initialised git (commit `457160f` — "Initial commit from Create Next App").
- `npx shadcn@latest init -d` — style `base-nova`, Tailwind v4, CSS variables, `@base-ui/react`, Lucide icons; created `components.json`, `src/lib/utils.ts`, `src/components/ui/button.tsx`.
- Installed `motion` (v15) — Framer Motion successor.
- Copied design assets to `public/images/`; deleted default favicon, added brand `src/app/icon.svg`.
- Replaced `src/app/globals.css` with the Havey token system (see DESIGN_SYSTEM.md): brand palette, Fraunces/Manrope font variables, motion easing tokens, shadcn semantic mapping, base typography, focus/selection/skip-link, `.wrap`, `.tnum`.
- Replaced `src/app/layout.tsx`: `next/font/google` Fraunces + Manrope as CSS vars `--font-fraunces`, `--font-manrope`; metadata (title template, description, keywords, OG, Twitter); theme colour `#f6f2e9`; skip link → `#main`.
- Replaced `src/app/page.tsx` with a **foundation preview hero** (brand header, "Healthy people. Better work.", subtitle, orange bar tagline, portrait cutout) — proof that fonts/tokens/assets work. This is temporary and will be replaced by the real home page.
- Ran `npm run build` ✅ (Next 16.5.3, Turbopack, static). `npm run lint` ✅ after switching the brand anchor to `next/link`.
- Added this documentation set (`docs/*`, updated `AGENTS.md`, `README.md`).

---

## 2. Current repo state (as of 2026-12-30)

```
site/
  package.json                 Next 16.5.3 · React 19.3.1 · Tailwind 4.3.3 · motion 15 · shadcn 4 (base-nova) · lucide-react
  next.config.ts               cacheComponents: true, partialPrefetching: true, tailwind turbopack rule (scaffold defaults)
  components.json              shadcn config (base-nova, rsc, cssVars, alias @/components etc.)
  src/app/globals.css          design tokens, shadcn mapping, base styles (.wrap, .skip-link, .tnum)
  src/app/layout.tsx           fonts, metadata, skip link
  src/app/page.tsx             TEMP foundation-preview hero — replace with the real home page
  src/app/icon.svg             brand H mark favicon
  src/components/ui/button.tsx shadcn button (Base UI)
  src/lib/utils.ts             cn()
  public/images/*              all processed client assets (see list above)
  docs/BUILD_CHANGELOG.md      this file
  docs/DESIGN_SYSTEM.md        palette, type, motion, components, a11y rules
  docs/ARCHITECTURE.md         routes, components, data flow, motion architecture, deploy
  docs/STACK_DECISIONS.md      what is useful / what is dropped
  docs/CONTENT_MAP.md          page → section → source copy
  docs/ICP.md                  ICP research (copy of root Havey_ICP_Research.md)
  docs/APPLE_DESIGN_NOTES.md   Emil Kowalski's apple-design + design-eng distilled
  AGENTS.md                    Next 16 auto-notes + Havey project rules (appended)
```

### Commands
```bash
cd site
npm run dev        # local dev (Turbopack)
npm run build      # production build — must pass before commit
npm run lint       # ESLint — must pass before commit
npm run typecheck  # tsc --noEmit (to be added)
```

---

## 3. What is built vs what remains

| Area | Status |
|---|---|
| Design direction (v2, demo-aligned) | ✅ approved direction, in `mockup/v2` |
| Design token system in Tailwind/Next | ✅ done in `globals.css` |
| Fonts + metadata + favicon | ✅ done |
| Asset pipeline (`public/images`) | ✅ done |
| Home page in Next.js | ⏳ TEMP preview only; real home pending |
| Inner pages (about, services, industries, approach, insights, consultation) | ⏳ pending |
| Motion system (reveals, hero micro-interactions, page transitions) | ⏳ pending — use docs/DESIGN_SYSTEM.md + APPLE_DESIGN_NOTES.md |
| Cursor interactions | ⏳ pending — only pointer:fine, gated, restrained (see stack decisions) |
| Forms + cost calculator + booking | ⏳ pending (form provider TBD) |
| SEO (sitemap, robots, JSON-LD, OG image) | ⏳ pending |
| CI + deploy (Vercel) | ⏳ pending — no production URL yet; `NEXT_PUBLIC_SITE_URL` placeholder |
| Client sign-off items | ⏳ real logo, contact details, credentials, photos for remaining 4 sectors |

---

## 4. Decisions log (append new ones here)

- **2026-12-30 — Stack:** Next.js 16 App Router + TypeScript + Tailwind v4 + shadcn/ui (base-nova) + Motion. GSAP and Lenis deferred; no 3D/WebGL; no global custom cursor. Full reasoning: `docs/STACK_DECISIONS.md`.
- **2026-12-30 — Design source of truth:** the v2 mockup's demo-aligned home (approved look) + reference HTML's section inventory/copy; do NOT use v3-alt's Bodoni/tension concept.
- **2026-12-30 — Headline:** current mockup H1 = "Healthy workplaces. Stronger workforces." (v2 copy); the reference HTML uses "Healthy people. Better work." with a peach highlight on *Better work.*. Client feedback on final choice pending. **Use the reference HTML copy for the official build unless told otherwise** ("Healthy people. Better work.", subtitle "Corporate Ergonomics & Occupational Musculoskeletal Health Solutions.", tagline "Preventing Workplace Pain. Improving Workforce Performance.").
- **2026-12-30 — Buttons:** reference HTML final override uses orange pill buttons (`border-radius: 30px`, ink text, subtle orange shadow) — keep this; the current mockup's 10px-radius buttons are a leftover from the interim demo.png pass and should be normalised to pill in the build.
- **2026-12-30 — Image use:** hero = `lady-hero.webp` (new crop) + `stretcharms.webp`; clients = 4 `sector-*.webp`; commitment = `city.webp`; icons = `icon-*.png`. Remaining 4 sectors (IT/BPO, education, hospitality, construction) have **no photos** — use the text tiles from the reference HTML or leave placeholders until the client sends more.
- **2026-12-30 — Routing:** v2's multi-page structure stays (Home, About, Services, Industries, Approach, Insights, Consultation). The reference HTML is a one-pager — use it for **section inventory, copy and styling**, not to collapse the routes.
- **2026-12-30 — Animations policy:** follow Emil Kowalski's gates (frequency, purpose, cheapest tool) — CSS first, Motion for springs/gestures, no animation on keyboard-repeated actions. Page transitions via React `<ViewTransition>` (Next 16 supports it natively — see `node_modules/next/dist/docs/app/guides/view-transitions.md`). Details in DESIGN_SYSTEM.md.

---

## 5. Append-only build log (one entry per change)

### 2026-12-30 · Foundation
- Created repo (`create-next-app`), shadcn init, motion install, assets copied.
- Wrote `globals.css` tokens, `layout.tsx`, temp `page.tsx`, `icon.svg`.
- Added docs: BUILD_CHANGELOG, DESIGN_SYSTEM, ARCHITECTURE, STACK_DECISIONS, CONTENT_MAP, ICP, APPLE_DESIGN_NOTES.
- Build ✅ · Lint ✅ · Typecheck ✅
- Dev-server screenshot of the foundation preview: `docs/screenshots/foundation-preview.png`
- **Next:** implement `SiteHeader`, `SiteFooter`, and the real Home from the reference/v2 (Hero, About summary, Services strip, Industries band, Approach timeline, Programmes, Project Work table, Clinical governance, Commitment, Partner-with-us), then inner routes. Start with static components first, then add motion.
