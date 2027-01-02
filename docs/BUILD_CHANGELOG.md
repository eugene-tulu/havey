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

### 2026-12-30 · Multi-page build — shell, 7 routes, motion layer, forms, SEO files, screenshots

**Outcome:** the foundation preview is gone. The site now has the full shared shell (sticky header + mobile menu + dark footer), a complete Home page, all six inner routes, the motion/interaction layer, the consultation form, lost-days calculator, checklist form, a lead API route, sitemap/robots, a 404 page, and fresh screenshots of every page. `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ (13 routes generated).

**New content files (all typed, `as const` where relevant) — `src/content/`**
- `site.ts` — brand name, descriptor, tagline, contact placeholders (phone/email/Nairobi), primary nav, footer groups, privacy + audit notes.
- `services.ts` — 5 services (id, icon, tag, label for the strip, heading, summary, bullets, chips); `complianceItems` for the s.11 / s.9 / s.6(3) band.
- `programmes.ts` — Essential / Premium (featured, badge) / Enterprise with the updated pricing and profile inclusions; `programmeNote`, `wellnessDayNote`; 9 `projectWork` rows.
- `industries.ts` — 8 sectors (4 photographed: banking, healthcare, manufacturing, logistics; 4 text-only: IT/BPO, education, hospitality, construction) + `homePhotoIndustries` / `homeTextIndustries` selectors.
- `approach.ts` — 6 stages (index, icon, short line, detail title, body, bullets).
- `evidence.ts` — 3 sourced stats (70.8% Olutende 2022 · 77.6% Dagne 2020 · 64% Diallo 2020), pull quote, methodology note, plus 76.5% / 90.5% context stats (not yet rendered on a page).
- `about.ts` — about intro, who-we-are line, vision, mission, 6 values, clinical partnership copy, 3 governance tiles.
- `insights.ts` — 6 planned articles + checklist lead-magnet copy.
- `faq.ts` — 5 FAQs from the v2 mockup / reference.
- `consultation.ts` — headcount bands, topic options, 3 next steps, calculator defaults + 3 scenario presets.

**New shared components — `src/components/`**
- `site/logo.tsx` — `LogoMark` (pine rounded square, H strokes, ember dot) + `Brand` (link, tone dark/light).
- `site/site-header.tsx` (**client**) — sticky, `bg-paper/85 backdrop-blur-xl`, hairline border; desktop nav with active-state ember underline; mobile menu button with morphing bars → panel (`inert` when closed, Escape closes, closes on link click). `viewTransitionName: "site-header"` so the header stays anchored during directional page transitions. `transitionTypes={["nav-forward"]}` on nav links.
- `site/site-footer.tsx` — dark `bg-ink` footer: brand, Explore, Company, Services, Contact columns; bottom bar with © 2026 + privacy note.
- `site/button-link.tsx` — pill CTA wrapper (Primary = ember/ink, Dark = pine/paper), optional arrow, size, transition type, onClick.
- `site/eyebrow.tsx` — ember square + uppercase tracking label; light/dark tones.
- `site/icons.tsx` — `ArrowIcon`, `PlusIcon`.
- `site/page-hero.tsx` — inner-page hero (12-col: eyebrow, H1 8 cols, lede 4 cols, orbit), uses `hero-rise` CSS entrance.
- `site/home-hero.tsx` — reference/demo-aligned hero: 3-line H1 with `.hl` ember-soft highlight, descriptor, orange-bar tagline, CTA (magnetic), absolutely positioned art layer (`lady-hero.webp` priority + faded `stretcharms.webp` + pine/sage discs + arch + grid). Art is in-flow below copy on mobile, absolute + full-bleed on `md+`.
- `site/vision-mission.tsx` — `VisionMission` two cards + `ValuesGrid` 3×2 hairline grid.
- `site/service-strip.tsx` — 5-column icon strip linking to `/services#<id>`.
- `site/service-accordion.tsx` — native `<details name="home-services">` exclusive accordion (first open), bullets + deep link.
- `site/compliance-band.tsx` — full-width pine OSH obligations band.
- `site/clients-band.tsx` — full-bleed pine intro + 4 photo tiles (gradient shade via `.tile-shade`) + 4 text tiles.
- `site/evidence-band.tsx` — paper-2 stats band with citation links + pine quote bar.
- `site/approach-timeline.tsx` — 6-stage hairline timeline linking to `/approach#<id>`.
- `site/programme-cards.tsx` — sage-soft rounded panel, 3 cards, Premium featured (pine card + ember "Recommended" badge), inclusions, CTA, pricing note. Reused on `/services#programmes`.
- `site/project-work-table.tsx` — one-off services table with notes.
- `site/governance-section.tsx` — clinical governance header + 3 tiles.
- `site/commitment-band.tsx` — pine band with `city.webp` duotone (grayscale + luminosity) + Contact CTA.
- `site/partner-cta.tsx` — closing "Let's build a healthier workforce." block with phone placeholder.
- `site/cta-band.tsx` — reusable pine CTA band used on every inner page (overridable eyebrow/title/body/label).
- `site/consultation-form.tsx` (**client**) — validated form: full name, company, role, work email, phone (optional), headcount select, topic select, message; inline errors with `aria-invalid`/`aria-describedby`; focus first invalid field; submitting/success/error states; success panel with "Send another request".
- `site/cost-calculator.tsx` (**client**) — days lost × cost/day; scenario preset buttons; `aria-live="polite"` output; disclaimer.
- `site/checklist-form.tsx` (**client**) — email capture with validation + success state.

**Motion layer — `src/components/motion/`**
- `page-transition.tsx` — React 19.3 `<ViewTransition>` wrapping each page; maps `nav-forward` / `nav-back` transition types; `default: "none"`. CSS in `globals.css` (150–380ms slide + fade, header anchored).
- `reveal.tsx` (**client**) — Motion `whileInView` once; y 16 → 0 + opacity, 650ms, `--ease-smooth`-equivalent curve; `useReducedMotion()` → opacity-only.
- `magnetic.tsx` (**client**) — pointer-driven magnetic wrapper (max ±7px·2, spring stiffness 320 / damping 22); respects reduced motion and `(hover: hover) and (pointer: fine)`; used only on the hero CTA.
- `hero-halo.tsx` (**client**) — 36px ember-soft halo + ember dot tracking the pointer over the right 46% of the hero (lg+ only, pointer-fine, off for reduced motion); `initial` opacity 0 so SSR shows nothing.

**New routes (`src/app/`)**
- `/` (`page.tsx`) — Home: Hero → About (intro + vision/mission + values) → Services strip → service accordion → Compliance band → Clients band → Evidence band → Approach timeline → Programmes → Project Work → Governance → Commitment → Partner CTA. Wrapped in `PageTransition`.
- `/about` — PageHero, Who we are, Vision/Mission, Values, Clinical partnership pine panel, CtaBand.
- `/services` — PageHero, 5 anchored service detail sections (`#ergonomics #msk #rehab #training #reporting`), Programmes, Project Work, FAQ `<details>`, CtaBand.
- `/industries` — PageHero + 8 sector cards (photo cards for banking/healthcare/manufacturing/logistics; designed numbered text tiles for the other 4 — no fake stock), CtaBand "Don't see your sector?".
- `/approach` — PageHero + sticky-aside method with 6 anchored stages (number, label, icon, detail body, bullets), confidentiality callout, CtaBand.
- `/insights` — PageHero, 6 "in preparation" article cards, checklist lead-magnet panel (sage-soft), CtaBand.
- `/consultation` — PageHero, form (7 cols) + aside (calculator, what happens next, prefer-to-talk panel).
- `not-found.tsx` — branded 404.
- `sitemap.ts`, `robots.ts` — built from `site.url`.
- `api/lead/route.ts` — POST handler; validates `type` (`consultation` | `checklist`) + email + required consultation fields; returns 200/422/400/502. Forward to `LEAD_WEBHOOK_URL` if set, otherwise logs `[havey:lead] {...}` server-side (no email provider yet — see Open items).

**CSS additions — `src/app/globals.css`**
- `.section` / `.section-tight` vertical rhythm; `.btn` + `.btn-primary` / `.btn-dark` / `.btn-sm` pill buttons (hover lift only inside `(hover:hover) and (pointer:fine)`, press scale .98); `.text-link`; `.hl` highlight; `.hero-grid-bg`; `.hero-orbit`; `.tile-shade`; native `details.svc-details` styling + plus rotation; `.field` / `.field-label` / `.field-input`.
- `hero-rise` entrance keyframes (staggered with inline `animationDelay`), disabled under reduced motion.
- `::view-transition` rules: `nav-forward`/`nav-back` slide+fade, anchored `site-header`, reduced-motion kill switch, `pointer-events: none` on the overlay.

**Layout** — `src/app/layout.tsx` now renders `SiteHeader` before `{children}` and `SiteFooter` after; default metadata title updated to “Havey Rehab Excellence Centre — Healthy people. Better work.”.

**Verification**
- `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ — routes: `/`, `/_not-found`, `/about`, `/api/lead`, `/approach`, `/consultation`, `/icon.svg`, `/industries`, `/insights`, `/robots.txt`, `/services`, `/sitemap.xml`.
- API smoke: valid consultation payload → `200 {"ok":true}`; invalid payload → `422`.
- Screenshots (headless Brave, 1440 wide unless noted) in `docs/screenshots/`: `build-home.png` (hero), `build-home-full.png`, `build-home-mobile.png` (390), `build-about.png`, `build-services.png`, `build-industries.png`, `build-approach.png`, `build-insights.png`, `build-consultation.png`. (Reveal elements only render after IntersectionObserver fires; for static captures they were temporarily forced visible, then the CSS override was reverted.)

**LIFT notes (quick pass)**
- Home: leverage = H1 + portrait cutout; read path = H1 → tagline/CTA → evidence; deliberate break = photo bleeding off the right edge + photo tiles full-bleed. Rhythm alternates paper / paper-2 / pine bands.
- Services: leverage = page hero H1; read path = service list → programme pricing → project table → FAQ. Consistent hairline cards; long but scannable.
- Industries: leverage = photo grid / numbered tiles; 4 photos + 4 intentional text tiles avoid fake imagery.
- Consultation: leverage = form; calculator sits beside it as a secondary pull; mobile stacks form first.

**Decisions added**
- **Forms delivery:** `api/lead` accepts and validates submissions; without `LEAD_WEBHOOK_URL` leads are only logged on the server. Wire Resend/Formspree/webhook before launch. No secrets are sent to the client.
- **Industry imagery:** the 4 sectors without photos use designed numbered tiles (sage-soft + grid + big index) rather than stock photography.
- **Hero CTA:** “Explore our approach” is the ember primary pill; the header CTA is “Partner with us”; footer CTA and closing band link to `/consultation`.
- **Page transitions:** native React 19.3 `<ViewTransition>`; navigation links carry `nav-forward`, logo carries `nav-back`. Browsers without support just navigate.
- **Cursor interactions:** magnetic CTA + hero halo only; no sitewide cursor override; pointer-fine + reduced-motion gated.

**Open items (unchanged, now more visible)**
1. Real logo files, real contact details (phone/email currently placeholders `+254 700 000 000`, `hello@haveyrehab.com`), social links, clinician names/credentials, DOSHS status.
2. Email/lead delivery provider (`LEAD_WEBHOOK_URL`) + checklist PDF; article bodies.
3. Remaining 4 sector photos.
4. Decide if Insights should expose individual article routes later.
5. Deploy to Vercel, set `NEXT_PUBLIC_SITE_URL`, OG image, analytics + consent.
6. Optional: Playwright/Lighthouse CI.

---

## 6. Resume guide for the next AI builder (as of 2026-12-30)

**Read order:** this file → `docs/DESIGN_SYSTEM.md` → `docs/ARCHITECTURE.md` → `docs/STACK_DECISIONS.md` → `docs/CONTENT_MAP.md` → `docs/ICP.md` → `docs/APPLE_DESIGN_NOTES.md` → `AGENTS.md`.

**Where things live**
- Copy/data: `src/content/*.ts` (don't bury copy in JSX).
- Page sections: `src/components/site/*`; motion islands: `src/components/motion/*`; tokens/utility classes: `src/app/globals.css`.
- Routes: `src/app/<route>/page.tsx`; each wraps its `<main>` in `<PageTransition>` and sets `metadata`.
- Interactions: `Magnetic` (hero CTA), `HeroHalo` (hero art), `Reveal` (scroll entrances), `ConsultationForm`, `CostCalculator`, `ChecklistForm`.
- Header is a client component in `layout.tsx`; the sticky `viewTransitionName: "site-header"` keeps it anchored during transitions.
- Lead route: `src/app/api/lead/route.ts` (env `LEAD_WEBHOOK_URL`).

**Rules that are easy to break**
- Only brand tokens (use `text-destructive` / `bg-destructive` for errors). No raw Tailwind palette colours; no blue.
- `transition` only on named properties; hover styles gated in `(hover:hover) and (pointer:fine)`; `prefers-reduced-motion` handled in both CSS and Motion.
- Never white text on `ember`; use `ink` on `ember`.
- UK/Kenyan spelling: organisation, programme, centre, KSh. Pricing: Essential 40k/mo · Premium 80k/mo · Enterprise from 800k/yr. Never revert to 75k/150k.
- Append to this changelog after every meaningful change; never rewrite prior entries.
- Before declaring a page done: 390/768/1024/1440 check, keyboard/skip-link, reduced-motion, `npm run build` + `npm run lint`, changelog entry.

**Known caveats**
- `Reveal` renders `opacity: 0` in SSR until `whileInView` triggers on the client; static screenshots need a scroll or a temporary override (done and reverted this session).
- `sitemap.xml` is dynamic (uses `new Date()`); fine for now, make it static if it matters.
- Form success state is optimistic once `/api/lead` returns 200; if no webhook is configured the lead is only in the server log — remember to wire delivery before launch.
- `useReducedMotion()` may return `null` on first render; the components fall back to animated intent but respect the media query once hydrated.
- The 4 text-only industry tiles intentionally have no image; don't fill them with stock photos.

---

### 2026-12-30 · Reference recreation — `/` is now a 1:1 port of the handoff `reference.html`

**Why:** the client supplied `havey-handoff.zip` (clean `reference.html` + optimised images) and asked for an exact recreation of that single page: plain CSS from its `<style>`, no Tailwind on the landing page, plain `<img>`, the 1024 → viewport `zoom` scaling, and section-per-component architecture.

**New structure (route groups)**
- `src/app/layout.tsx` — root layout only: Fraunces (`axes: ["opsz"]`, normal + italic) + Manrope via `next/font/google`, site metadata, `<html>`/`<body>`. No global CSS, no header/footer.
- `src/app/(landing)/` — owns `/`: `layout.tsx` imports `landing.css` and wraps children in `ZoomShell`; `page.tsx` composes Header → Hero → About → Services → ServiceDetails → Clients → Industries → Approach → Programmes → ProjectWork → Governance → Commitment → Partner → Footer. Metadata title is `{ absolute: "Havey - Rehab Excellence Centre" }`.
- `src/app/(site)/` — the existing multi-page Tailwind app moved here unchanged (`/about`, `/services`, `/industries`, `/approach`, `/insights`, `/consultation`); its `layout.tsx` imports `globals.css` and renders the skip link + `SiteHeader` + `SiteFooter`.
- `src/app/(api)/` untouched (`src/app/api/lead/route.ts` stays at the root).

**Landing implementation (all new)**
- `src/app/(landing)/landing.css` — the `<style>` block from `reference.html` ported in full, same order and values (later overrides kept), with font-family references pointed at the next/font variables (`var(--font-fraunces)`, `var(--font-manrope)`). Nothing converted to Tailwind.
- `src/components/landing/zoom-shell.tsx` (**client**) — renders `<main>` and on mount sets `main.style.zoom = document.documentElement.clientWidth / 1024` when `window.innerWidth > 700`, else `"1"`; adds `resize` listener and removes it on cleanup. Zoom is set in `useEffect` only (no SSR style), matching the reference script's formula.
- `src/components/landing/header.tsx`, `hero.tsx`, `about.tsx`, `services.tsx`, `service-details.tsx`, `clients.tsx`, `industries.tsx`, `approach.tsx`, `programmes.tsx`, `project-work.tsx`, `governance.tsx`, `commitment.tsx`, `partner.tsx`, `footer.tsx` — one component per reference `<section>`, using the exact copy, class names and DOM order.
  - Hero order: `.grid`, `.circle`, `.arc`, `img.arms` (`/images/stretching-man.webp`), `.box`, `img.lady` (`/images/woman-hero.webp`), `.copy`. `.lady` keeps `width:540px; left:360px; top:-130px` (no object-fit/bottom alignment); `.arms` keeps `width:340px; right:-60px; top:-50px; grayscale; opacity:.5`. `.grid` is hidden by the later reference rule.
  - Plain `<img>` tags with `/images/...` paths (`public/images/` prefix removed in code). `next/image` is NOT used on the landing page.
- `src/app/not-found.tsx` — rewritten with inline styles so it works without the Tailwind global file.
- `eslint.config.mjs` — adds an override disabling `@next/next/no-img-element` for `src/components/landing/**` and `src/app/(landing)/**` only.
- Removed obsolete Tailwind home-only files (superseded by the port): `components/site/{home-hero,service-strip,service-accordion,clients-band,evidence-band,approach-timeline,governance-section,commitment-band,partner-cta}.tsx`, `components/motion/hero-halo.tsx`, `content/evidence.ts`. Old `src/app/page.tsx` deleted.
- Inner pages keep their existing components (`SiteHeader`, `SiteFooter`, `ProgrammeCards`, `ProjectWorkTable`, forms, etc.).

**Images copied from `havey-handoff.zip` into `public/images/`**
- `woman-hero.webp` (hero portrait, 864×1152), `stretching-man.webp` (600×800 crop), `client-banking.webp`, `client-manufacturing.webp`, `client-healthcare.webp`, `client-logistics.webp`, `city-banner.webp`, `icon-service-*.webp` (5), `icon-step-*.webp` (6). The landing page uses only these handoff files.

**Verification**
- `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ — routes unchanged (`/` is static, plus `/about`, `/services`, `/industries`, `/approach`, `/insights`, `/consultation`, `/api/lead`, `/sitemap.xml`, `/robots.txt`).
- Headless Brave comparison of `reference.html` (from the zip) vs our `/` at **1440×6000** and **390×9000**, after fonts/zoom settle:
  - 1440: content height identical (5,198px); mean absolute pixel difference **0.004/255** — pixel-identical apart from anti-aliasing in the first hero band.
  - 390: footer/content end identical (7,772px); mean absolute pixel difference **0.06/255** — visually identical.
  - Comparison artefacts live in `/tmp/havey-ref/final/` (not committed).

**Known differences (intentional / unresolved)**
1. **Zoom timing:** the reference sets `main.style.zoom` from an inline head script; ours does it in a client `useEffect` after hydration, so a non-1024 viewport can show one unzoomed/short frame before the effect runs. Required by the "client component, no hydration mismatch" instruction.
2. **Fonts:** loaded via `next/font` (self-hosted) instead of Google Fonts CDN; family/weights/axes match (Fraunces 400 + italic 400 + opsz, Manrope 400–800). Rendering is visually identical in screenshots.
3. **Minor markup semantics:** `<tbody>` added inside the `table`; image `alt` text cleaned of literal `<br>` (captions unchanged).
4. **Landing is single-page anchors:** nav/CTA/footer use `#about`, `#services`, `#industries`, `#approach`, `#programmes`, `#contact` exactly as the reference. The Tailwind inner routes still exist at their URLs but are not linked from the landing page.
5. **`footer` social links:** kept as `href="#"` placeholders like the reference (not wired).

**Next:** wire real contact/social links, add a favicon, decide whether the inner Tailwind pages stay or are replaced by additional `(landing)` pages, then deploy.

---

### 2026-12-30 · Multi-page build on the reference system (v3)

**Decision:** the client loved the 1:1 reference recreation and asked for the multi-page site "like we did" — so every inner page is now built in the **reference's own visual system** (plain CSS, 1024-design zoom, Fraunces/Manrope, same header/footer, white tiles, green CTA bands) instead of the earlier Tailwind version. The old Tailwind `(site)` group has been removed. Home stays the exact reference page.

**Routes now (all inside `src/app/(landing)/`, shared layout)**
| Route | File | Content |
|---|---|---|
| `/` | `page.tsx` | The exact reference landing (unchanged visually; only hrefs + PageTransition wrapper). |
| `/about` | `about/page.tsx` | Reuses `About` (as h1) → Clinical Partnership section with 3 governance tiles → CtaBand. |
| `/services` | `services/page.tsx` | PageHead "From risk to recovery." → 5 `.service-detail` blocks (icons, summaries, bullets, chips from `content/services.ts`) → FAQ `<details>` → CtaBand. |
| `/industries` | `industries/page.tsx` | PageHead "Different work, different strain." → 8 industry cards (4 photos, 4 numbered sage tiles, category chips, programme focus) → CtaBand. |
| `/approach` | `approach/page.tsx` | PageHead "Six stages, start to review." → 6 stage cards (number, label, handoff icon, body, bullets) → CtaBand. |
| `/programmes` | `programmes/page.tsx` | Reuses `Programmes` (as h1) + `ProjectWork` + CtaBand. |
| `/consultation` | `consultation/page.tsx` | PageHead → `ConsultationForm` + aside (`CostCalculator`, next steps, contact panel). |
| `/api/lead` | unchanged | Same validation + logging/webhook behaviour. |
| `/sitemap.xml`, `/robots.txt` | sitemap routes updated (insights removed; programmes added). |

**Shared shell — `src/app/(landing)/layout.tsx`**
- Now renders `<ZoomShell><Header />{children}<Footer /></ZoomShell>` so every page has the reference header/footer. `ZoomShell` still applies the 1024 → viewport zoom on the client.
- `src/components/landing/header.tsx` (**client**): logo and nav are now `next/link` routes (`/about`, `/services`, `/industries`, `/approach`, `/programmes`), active route gets an orange underline via `aria-current`, header CTA → `/consultation` (wrapped in `MagneticLink`), `viewTransitionName: "site-header"` anchors the header during page transitions.
  - **New mobile menu (≤700px):** the reference hid the nav and showed the CTA; the multi-page header shows a "Menu" toggle instead (the header CTA is hidden on mobile and lives inside the dropdown along with the 5 links). Escape/link-click closes it, `aria-expanded`/`aria-controls`/`inert` wired. This is the one intentional visual departure from the reference on the home page (mobile only).
- `src/components/landing/footer.tsx`: logo + nav now `next/link` routes, socials unchanged (`#` placeholders as reference).

**New interaction layer**
- **Page transitions:** `PageTransition` (existing `src/components/motion/page-transition.tsx`, React 19.3 `<ViewTransition>`) wraps the content of every page (inside the shared layout header/footer). Links carry `transitionTypes` (`nav-forward` / `nav-back` on logo). Added CSS to `landing.css`: 430ms directional slide+fade with `--ease-swift`, header group anchored, `pointer-events: none` overlay, reduced-motion kill switch, keyframes `havey-fade` / `havey-slide`.
- **Magnetic CTAs:** new `src/components/landing/magnetic-link.tsx` (**client**) wraps a `next/link` in the existing `Magnetic` spring component (reused from `src/components/motion/magnetic.tsx`). Used on the header CTA, hero "Explore Our Approach" and every `CtaBand` button. Hover gated to `(hover:hover) and (pointer:fine)`; disabled for reduced motion.
- **Hero cursor halo:** new `src/components/landing/hero-halo.tsx` (**client**) — 34px ember-soft ring + dot that follows the pointer over the right 57% of the hero art. Only displayed for `min-width:701px` with fine pointer; hidden for reduced motion; `initial` opacity 0 so it never shows in static screenshots. Styled by `.hero-halo-zone` / `.hero-halo` in `landing.css`.
- **Hover / press feedback:** CSS appended for `.btn` translate/active scale, tile border hover, social opacity — all inside `@media(hover:hover) and (pointer:fine)`.
- All interactions leave the desktop home pixel-identical at rest (verified below).

**New plain-CSS components — `src/components/landing/`**
- `page-head.tsx` — eyebrow + h1 + lede on `.sec .head` (h1 styled 42px Fraunces).
- `cta-band.tsx` — pine rounded CTA band (eyebrow/title/body/MagneticLink) used on all inner pages.
- `consultation-form.tsx` (**client**) — same validated form logic as before (name, company, role, email, phone, industry size, topic, message, inline errors, success panel), restyled with `.panel`, `.form-grid`, `.field-*`. Posts to `/api/lead`.
- `cost-calculator.tsx` (**client**) — same days × cost/day calculator with scenario chips, `.chip-btn`, `.calc-result`; `aria-live`.
- `magnetic-link.tsx`, `hero-halo.tsx` (above).
- Updated `header.tsx`, `footer.tsx`, `hero.tsx` (MagneticLink + halo), `commitment.tsx` (plain Link for exact layout; a magnetic wrapper around the `.commit` button broke the reference's block placement), `about.tsx` / `programmes.tsx` accept a `headingLevel: "h1" | "h2"` prop so inner pages get one semantic h1 without changing home.

**Content updates**
- `src/content/services.ts`: icon paths → handoff `icon-service-*.webp`.
- `src/content/industries.ts`: image paths → handoff `client-*.webp`.
- `src/content/approach.ts`: step icons → handoff `icon-step-*.webp` (step 4 uses `icon-step-intervention.webp`).
- `src/content/site.ts`: `primaryNav` → `/about`, `/services`, `/industries`, `/approach`, `/programmes`; `footerNav = primaryNav`.
- `src/app/sitemap.ts` updated (`/insights` → `/programmes`).

**landing.css additions (after the reference block, so the earlier rules stay authoritative)**
- Header active/mobile menu, `.magnetic`, button hover, hero halo, view-transition rules, `.page-head`, `.cta-band`, `.service-detail`/`.chips`, `.faq`, `.industry-grid`/`.industry-card`, `.stage-grid`/`.stage-card`, `.panel`/`.consult-grid`/`.form-grid`/`.field-*`/`.calc-*`/`.next-steps`/`.panel-dark`, mobile overrides.
- `:root{--ease-swift:...}` added for transitions.

**Removed (superseded by the reference-system pages)**
- Entire `src/app/(site)/` route group; `src/components/site/` (all old Tailwind site components); `src/components/motion/reveal.tsx`; `src/content/insights.ts`; `src/app/globals.css`. `src/components/motion/magnetic.tsx` and `page-transition.tsx` kept and reused. Tailwind packages/config remain in `package.json` but no Tailwind CSS is loaded by any route.

**Verification**
- `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ — routes: `/`, `/about`, `/services`, `/industries`, `/approach`, `/programmes`, `/consultation`, `/api/lead`, `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/_not-found`.
- `/api/lead` smoke test: valid consultation payload → `200 {"ok":true}`.
- Headless Brave screenshots (1440, virtual-time-budget 5000): home diff vs `reference.html` = **0.028/255 mean** — visually identical (footer, header, hero, sections all in the same positions). The only home change is on mobile: header CTA is replaced by the "Menu" toggle (intentional).
- Inner pages captured in `docs/screenshots/multi-*.png` (home 1440/390, about, services, industries, approach, programmes, consultation 1440 + consultation 390). All render in the reference look: same header/footer, 1024 zoom, Fraunces/Manrope, white tiles, green CTA bands.
- 390 mobile checks: consultation form stacks, header shows Menu, no horizontal overflow seen in screenshots.

**Known deviations / notes for next agent**
1. Mobile header: reference had logo + CTA, nav hidden; multi-page adds a "Menu" toggle and hides the header CTA below 700px (the CTA is inside the menu). Desktop home remains identical.
2. The old Tailwind inner pages are gone; the only routes now are the 7 above. There is no `/insights` page (not in the reference nav).
3. Page transitions rely on React 19.3 `<ViewTransition>` / CSS view transitions (Chromium 125+, recent Safari/Firefox); older browsers just navigate.
4. Forms still only log to the server unless `LEAD_WEBHOOK_URL` is set; contact details remain placeholders (`+254 700 000 000`, `hello@haveyrehab.com`).
5. The dark Premium card body text keeps the reference's muted `#55645d`; low contrast but exact to reference — fix only if allowed to diverge.
6. `/programmes` reuses the home `Programmes` section markup (its heading is rendered as h1 on that page); the home page still renders its h2. `Programmes` and `ProjectWork` both have ids (`programmes`) — fine as they only appear once per page.

**Next ideas:** add a mobile-friendly quick link to Programmes from Services, add Insights page if wanted, real form delivery, favicon/OG image, deploy.

---

### 2026-12-30 · Scroll-driven effects: notepad cards, stacking cards, folding rows (v4)

**Agreed mapping**
- **Notepad cards → `/services`** (5 colour-coded service pages that flip up as you scroll).
- **Stacking cards → `/industries`** (8 sector cards; each new card pushes the previous one back).
- **Folding rows → `/approach`** (01–06 list that unfolds automatically as each row reaches the viewport).
- Programmes stay side by side (no change). Palette stays pine / ember / sand / sage / cream. No testimonials added.

**New client components (`src/components/landing/`)**
- `notepad-services.tsx` — sticky notepad stack with 12 CSS rings. Each of the 5 `services` gets its own palette: pine → sand → ember → sage → ink. Track height `5 × 300px + 560px`; sticky stage `.notepad-sticky` (560px) + `.notepad-shell` (500px). `useSectionProgress` drives a flip: `rotateX 0 → -102°` with `transformPerspective: 1400`, opacity fades out near the end; next page is revealed underneath. Flipping page stays on top via z-index (flat 3D — see bug note). Counter `01 / 05` bottom-right, updated via `useMotionValueEvent`. Header, summary, chips and bullet list from `content/services.ts`. Reduced-motion fallback: plain `.notepad-fallback` vertical cards.
- `stacking-industries.tsx` — sticky `.stack-stage` (520px; 16px top) holding 8 absolutely-stacked cards. Track height `8 × 300px + 560px`. Each card has a tint from `TINTS`; photo cards use `client-*.webp`, the 4 without photos get a tinted panel with the big sector number. Animation per card: arrives `y 74% → 0%`, `scale .92 → 1`, `rotate 2.5° → 0`, opacity 0 → 1; then recedes (`y -5%`, `scale .95`, opacity .55) as the next card arrives. Reduced-motion fallback: `.stack-fallback` static cards.
- `folding-stages.tsx` — 01–06 rows (heading, short line, plus/minus circle). `IntersectionObserver` (threshold .4, rootMargin -8%) opens each row once when it enters view; rows can also be toggled by click (button + `aria-expanded` / `aria-controls`). Open animation: `grid-template-rows 0fr → 1fr` + content `rotateX(-55° → 0)` with `perspective: 900px`, 600ms. Icon, detail body and bullets from `approach.ts`. Reduced-motion: all rows open, transitions off.
- `use-section-progress.ts` — shared hook returning a MotionValue 0→1 for the pinned distance of a sticky section. **Important:** motion's `useScroll` drifted under the 1024-design `zoom` (its offsets mix unzoomed layout units with zoomed scroll values, making the pages advance ~1.6× too fast); this hook measures `getBoundingClientRect()` + computed `top` on scroll/resize, so progress matches the pinning exactly. Use this for any future sticky scroll sections on this site.

**Pages updated**
- `src/app/(landing)/services/page.tsx`: old `.service-list` replaced with `<NotepadServices />`; FAQ + CtaBand kept.
- `src/app/(landing)/industries/page.tsx`: old `.industry-grid` replaced with `<StackingIndustries />`; PageHead + CtaBand kept.
- `src/app/(landing)/approach/page.tsx`: old `.stage-grid` replaced with `<FoldingStages />`; PageHead + CtaBand kept.

**CSS (`src/app/(landing)/landing.css`, appended after the multi-page block)**
- `main{overflow-x:clip;overflow-y:visible}` — required so `position: sticky` works inside the zoomed `<main>` (the reference's `overflow:hidden` turns into a scroll container and kills sticky; `clip` does not, and `overflow-y` must be explicitly `visible`).
- Notepad: `.notepad-track`, `.notepad-sticky`, `.notepad-shell`, `.notepad-rings`, `.notepad-page`, `.notepad-meta/-index/-tag/-body/-copy/-chips/-chip/-list/-counter`, `.notepad-fallback*`; mobile overrides at ≤700px.
- Stacking: `.stack-track`, `.stack-stage`, `.stack-card`, `.stack-media(-text)`, `.stack-big-num`, `.stack-body`, `.stack-meta`, `.stack-cat`, `.stack-focus`, `.stack-fallback*`; mobile overrides.
- Folding: `.fold-section`, `.fold-list`, `.fold-row(.is-open)`, `.fold-head`, `.fold-num`, `.fold-title/.fold-short`, `.fold-sign`, `.fold-body/.fold-inner/.fold-content`; mobile overrides + reduced-motion transition removal.

**Bugs hit & fixes (for the next builder)**
1. `useScroll` progress was ~1.6× too fast because of the zoomed main → replaced with `useSectionProgress`.
2. The notepad flip initially revealed the next page immediately: `.notepad-shell` had `transform-style: preserve-3d`, so even a -2.5° rotation pushed the page's lower edge behind the next card in 3D depth order. Fix: removed `preserve-3d` and put `transformPerspective: 1400` on each flipping page; flat z-index now keeps the flipping page on top until it fades. (Verified mid-flip screenshot shows the page tilting up over the next.)
3. Sticky stages weren't sticking until `overflow-y: visible` was set alongside `overflow-x: clip` on `main`.

**Verification**
- `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ (13 routes, all static except `/api/lead` and `/sitemap.xml`).
- Home at 1440 still matches `reference.html` (mean diff 0.0277 — unchanged).
- Scroll states verified with headless Brave via CDP (scrolling + screenshots) at 1440×900 and 390×844. Captures stored in `docs/screenshots/`: `effect-notepad.png`, `effect-notepad-flip.png`, `effect-stacking.png`, `effect-folding.png`, `effect-notepad-mobile.png`.
- Services: page 2 shows sand card with counter 02/05; mid-flip shot shows the ember page rotating up over the sage page; last page settles to ink. Industries: arriving card shows rotate/scale, previous card visible behind. Approach: rows auto-open into detail; first rows open on load once they intersect.
- Mobile (390): notepad card shows all copy and bullets inside the 520px page; stacking card fits with 170px media; folding rows show icon + body + bullets.

**Notes / deviations**
- The four sectors without supplied photos use tinted number panels instead of stock photos (same as decided earlier).
- Added scroll length: `/services` +2060px design track, `/industries` +2960px design track (≈ 1.4× at 1440).
- `FoldingStages` auto-opens rows on intersection; manual clicks can toggle closed again. On reduced-motion all rows render open.
- Old unused CSS for `.service-detail`, `.industry-grid`, `.stage-grid` is still present in `landing.css` (harmless, can be removed).
- No testimonials added — only add them when real quotes exist.

---

### 2026-12-30 · Live at www.haveyrehab.com

- Verified live on Vercel + Cloudflare: apex `haveyrehab.com` 308-redirects to `www.haveyrehab.com`; `/`, `/about`, `/services`, `/industries`, `/approach`, `/programmes`, `/consultation`, `/robots.txt` and `/sitemap.xml` all return 200. Live HTML contains the notepad / stacking / folding components.
- **Fix:** `sitemap.xml` and `robots.txt` were still emitting the `https://havey.example` fallback. Default URL is now `https://www.haveyrehab.com` in `src/content/site.ts` and `src/app/layout.tsx` (still overridable with `NEXT_PUBLIC_SITE_URL`). Update `.env.example` and `docs/ARCHITECTURE.md` likewise.
- On Vercel, set `NEXT_PUBLIC_SITE_URL=https://www.haveyrehab.com` and redeploy to clear any cached static sitemap.

---

### 2026-12-30 · ICP, Chris Do & Rory Sutherland review fixes (home + conversion)

Applied review items 1, 3, 4, 5, 6, 7.

**Home restructure (`src/app/(landing)/page.tsx`)**
- New order: Hero → **Evidence** → **Compliance (OSH Act 2007)** → **Cost of inaction** → About intro → Services → Service details → Clients/industries → Approach → Programmes → Project work → Governance → Commitment → Partner.
- Vision, Mission and the six values are no longer on the home page; `About` (full) still renders them on `/about`. `AboutIntro` is exported for the trimmed home block.

**New home sections**
- `Evidence` (`src/components/landing/evidence.tsx` + `src/content/evidence.ts`): eyebrow “The case for acting now”, H2 “The cost is already at work.”, three sourced stats (70.8% nurses Kakamega / Olutende 2022 · 77.6% Addis Ababa bank workers / Dagne 2020 · 64% UoN teaching staff LBP / Diallo 2020) linking to the papers, the claim-form pull quote, a single-population note, and a proof line (Dahlia clinical partner · licensed practitioners · sectors served).
- `ComplianceBand` (`src/components/landing/compliance-band.tsx`): renders the previously unused `complianceItems` (s.11 annual audit · s.9 safety & health committees · s.6(3) risk assessment) with `site.auditNote` (“we complement your DOSHS-approved safety and health adviser”).
- `CostOfInaction` (`src/components/landing/cost-of-inaction.tsx`): wraps the existing `CostCalculator` and a dark “Start with a baseline” panel with per-employee framing (KSh 400/employee/month at 100 staff) and the consultation CTA.

**Cost calculator**
- Added an Employees field and per-preset headcount (`content/consultation.ts`); result now shows cost per employee per year, and the note frames the KSh 40,000 programme per employee per month.

**Conversion / CTA**
- Hero CTA → “Book a Corporate Consultation →” → `/consultation` (was “Explore Our Approach”).
- Header + mobile CTA → “Book a Corporate Consultation →”.
- Programme card arrows were dead `<button>`s; they are now `next/link` links → `/consultation?plan=essential|premium|enterprise` (`.card-cta`). The consultation page resolves `plan` in a Suspense-wrapped server child (Next 16 Cache Components requires Suspense around `searchParams`), the form shows “Enquiry about the <plan> programme”, and `/api/lead` records `plan`.

**Proof / OG**
- `src/app/opengraph-image.png` + `src/app/twitter-image.png` (1200×630, production home hero).

**Verification**
- `npm run typecheck` ✅ · `npm run lint` ✅ · `npm run build` ✅ (13 routes; `/consultation` is partial-prerender).
- Home and consultation checked at 1440 and 1024; header CTA fits; `/consultation?plan=premium` shows the plan line; `/programmes` links carry the plan params.

---

### 2026-12-31 · Remove published prices; ember percent signs in the proof band

- **Client instruction:** “do away with the price tags in the packages and isolated services.” All Havey KSh figures are removed from the UI and metadata:
  - `Programmes` cards (`src/components/landing/programmes.tsx`): the card heading is now the tier name (Essential / Premium / Enterprise) with a `01 / 03` index and the audience line — no price and no Monthly/Yearly cadence.
  - `ProjectWork` (`src/components/landing/project-work.tsx`): price column removed; the table is now a plain list of one-off services.
  - `src/content/programmes.ts`: `price` fields removed from `Programme` and `ProjectWorkRow` (dead data kept in sync).
  - FAQ “What does the programme cost?” reworded — pricing is confirmed in a written proposal after scoping.
  - `/programmes` metadata: title now “Programmes”; description no longer quotes prices.
  - `cost-of-inaction.tsx` dark panel and the `cost-calculator.tsx` note: removed the KSh 40,000 / KSh 400-per-employee Havey anchor. The calculator keeps only the visitor's own lost-day estimate.
- **Proof band:** the `%` sign in the three statistics is now brand ember (`--o`) via `.stat-percent` (`evidence.tsx`, `landing.css`).
- Verified: `typecheck`, `lint`, `build`; home proof band and `/programmes` screenshotted.

---

### 2026-12-31 · Footer: drop LinkedIn/YouTube, email icon

- Removed the LinkedIn and YouTube placeholder anchors from `src/components/landing/footer.tsx` (they pointed at `#`).
- Replaced them with a mail icon linking to `site.emailHref` (`hello@haveyrehab.com`, already published on the consultation page).
- WhatsApp is **not** wired: `site.whatsappHref` points to the placeholder `+254 700 000 000` — add the icon when the client supplies a real number.

---

### 2026-12-31 · SEO/AEO: JSON-LD, canonical + per-page OG, keyworded home

- **JSON-LD** — new `src/lib/seo.ts` (schema builders + `pageMetadata`) and `src/components/seo/json-ld.tsx`:
  - Root layout (`src/app/layout.tsx`) emits `Organization` + `ProfessionalService` and `WebSite` on every route.
  - `/services` emits `BreadcrumbList`, an `ItemList` of the five `Service`s (from `content/services.ts`) and `FAQPage` (from `content/faq.ts`).
  - Every inner page emits a `BreadcrumbList`.
- **Canonical + OG** — every page now uses `pageMetadata()` → `alternates.canonical` plus per-page Open Graph/Twitter title, description and `og:url`.
- **Home metadata** — title “Workplace Ergonomics Kenya | Occupational MSK Health Nairobi”, keyworded description, canonical `/`; hero sub is now “Workplace ergonomics and MSK health for Kenyan employers.” (tagline kept).
- Verified on the production build: all 7 routes parse valid JSON-LD (Organization, WebSite, BreadcrumbList; Services page ItemList[5] + FAQPage[5]); canonicals resolve to `https://www.haveyrehab.com/...`; hero subtitle fits at 1440.

---

### 2026-12-31 · Hero sub now names Kenyan and East African employers

- `src/components/landing/hero.tsx`: sub now reads “Workplace ergonomics and MSK health for Kenyan and East African employers.” — reflects the company profile market focus (Kenya | East Africa | Africa) while keeping the Kenya search keyword.

---

### 2027-01-02 · New client logo adopted

- Added the client's `/assets/logo/` set to `public/brand/` (downscaled): `havey-monogram.webp` (128), `havey-badge.webp` (160), `havey-logo.webp` (320), `havey-card.webp` (624×416).
- Header now uses the monogram mark beside the wordmark; footer uses the circular badge. CSS `.logo-mark` replaces the old CSS-built `H` block (`.logo>b` rules).
- Favicon switched to `src/app/icon.png` and `src/app/apple-icon.png` (generated from the monogram); removed `src/app/icon.svg`.
- Re-rendered `opengraph-image.png` / `twitter-image.png` from the updated production hero (new logo in header).
- Verified: `typecheck`, `lint`, `build`; header and footer screenshotted at 1440.

---

### 2027-01-02 · Header wordmark uses the client wordmark asset

- Added Montserrat (`next/font`) for the text wordmark.
- Cropped the “HAVEY / REHAB EXCELLENCE CENTRE” text from the client's `wordmark.webp` to `public/brand/havey-wordmark-text.webp` (recoloured pine for the light header) and use it beside the monogram — header no longer re-typesets the wordmark. Footer keeps the badge + Montserrat text.
- Re-rendered `opengraph-image.png` / `twitter-image.png` again with the updated header.
- Verified with header screenshot at 1440.

---

### 2027-01-02 · Footer wordmark uses the logo asset

- Cropped the cream “HAVEY / REHAB EXCELLENCE CENTRE” from `wordmark.webp` to `public/brand/havey-wordmark-text-light.webp`; footer now pairs the seal badge with the wordmark image instead of typeset text.
- Removed the now-unused Montserrat `next/font` setup; `.logo-text` CSS is shared by header and footer.
- Verified footer screenshot at 1440.

---

### 2027-01-02 · Enlarge the footer seal badge

- `footer .logo-mark` 36px → 56px so the seal balances the 38px wordmark lockup; the header monogram is unchanged.
- Verified footer screenshot at 1440.
