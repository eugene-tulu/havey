# Havey — Architecture & Build Plan

**Stack (installed):** Next.js 16.5.3 (App Router, Turbopack) · React 19.3.1 · TypeScript · Tailwind CSS v4 (`@import "tailwindcss"`, `@theme inline`) · shadcn/ui 4 (style `base-nova`, Base UI primitives, Lucide icons) · Motion 15 (`motion/react`) · `next/font/google` (Fraunces + Manrope).
**Hosting plan:** Vercel (zero-config Next). Domain unknown — `NEXT_PUBLIC_SITE_URL` placeholder.

> Check `node_modules/next/dist/docs/` before using any Next API — this is Next 16 and several APIs changed (e.g. `LayoutProps<"/">` global types, `cacheComponents`, React 19.3 `<ViewTransition>`). The generated AGENTS.md notes this.

---

## 1. Routes (multi-page — v2 structure approved)

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Hero + About snapshot + Services strip (+ details accordion) + Clients band + evidence + Approach timeline + Programmes + Project Work table + Clinical Governance + Commitment + Partner With Us CTA |
| `/about` | About us | Vision/mission/values, clinical governance & Dahlia partnership, team/proof |
| `/services` | Services + Programmes | 5 service details (icons from `public/images/icon-*.png`), programme cards with inclusions, FAQ, project-work table |
| `/industries` | Industries | 8 sectors; 4 with photos from `office.webp`, 4 with text tiles/placeholders (IT & BPO, Education, Hospitality & retail, Construction) |
| `/approach` | Approach | Six stages + scroll/highlight behaviour (optional Motion) |
| `/insights` | Insights | Lead magnet "10-point workplace ergonomics checklist", 6 planned articles |
| `/consultation` | Consultation | Qualified form, lost-days cost calculator, what happens next, contact |

Keep the **anchor navigation** in home in sync with header. Header routes use `next/link`.

---

## 2. Planned folder structure

```
src/
  app/
    globals.css                  ← tokens (done)
    layout.tsx                   ← fonts, metadata, skip link (done)
    page.tsx                     ← home (currently TEMP foundation preview)
    about/page.tsx
    services/page.tsx
    industries/page.tsx
    approach/page.tsx
    insights/page.tsx
    consultation/page.tsx
    sitemap.ts · robots.ts · opengraph-image.tsx
  components/
    site/
      site-header.tsx            ← sticky nav, mobile menu (client), CTA
      site-footer.tsx
      hero.tsx
      evidence-band.tsx
      service-strip.tsx
      clients-band.tsx
      approach-timeline.tsx
      programme-cards.tsx
      project-table.tsx
      governance-tiles.tsx
      commitment-band.tsx
      consultation-form.tsx      ← client component (demo until provider)
      cost-calculator.tsx        ← client component
      cta.tsx · eyebrow.tsx · section-heading.tsx
    motion/
      reveal.tsx                 ← Motion entrance wrapper (in-view, reduced-motion)
      hero-parallax.tsx (opt)    ← pointer-driven, pointer:fine only
      cursor-halo.tsx (opt)      ← only where defined allowed
      page-transition.tsx        ← React <ViewTransition> wrappers
    ui/                          ← shadcn components (button, accordion, input, select, dialog…)
  content/
    site.ts                      ← nav, contact placeholders, metadata strings
    services.ts                  ← 5 services, icons, detail bullets
    industries.ts                ← 8 sectors, copy, images
    programmes.ts                ← tiers, prices, inclusions
    project-work.ts              ← one-off pricing rows
    evidence.ts                  ← stats + citations
    faq.ts
  lib/
    utils.ts                     ← cn()
```

---

## 3. Content model

All copy lives in typed content files under `src/content/` — **not** scattered inline in JSX, so a copy pass is one-file edits. Content source: `docs/CONTENT_MAP.md` + client `Havey_Company_Profile.md` + reference HTML. Keep data in plain TS arrays with `as const` (no CMS for v1; can migrate to MDX/CMS later).

Key numbers (do not "round" them):
- Essential **KSh 40,000/month**; Premium **KSh 80,000/month**; Enterprise **from KSh 800,000/year**.
- Project work: workshops KSh 30k (1–2h, 25 people) / 45k (half day, 50) / 80k (full day, 75); workspace assessment 25k / 45k / 75k; individual ergonomic assessment KSh 3,000; individual MSK screening KSh 3,500; on-site physiotherapy half day 30k; workplace observation + technical report 20k; specialised workshop 50k.
- Evidence: 70.8% / 77.6% / 64%.

---

## 4. Images

- Static assets in `public/images/` and served via `next/image`.
- Hero: `lady-hero.webp` (864×717, cropped from `lady.webp`), `stretcharms.webp`; decorative discs & arch are CSS.
- Clients band: `sector-banking.webp`, `sector-manufacturing.webp`, `sector-healthcare.webp`, `sector-logistics.webp` (bbox crops from `office.webp`).
- Commitment: `city.webp`; **duotone effect** via CSS `filter: grayscale(1)` + `mix-blend-mode: luminosity` on pine + mask gradient (see mockup v2).
- Icons: `icon-ergonomics.png`, `icon-msk.png`, `icon-rehab.png`, `icon-training.png`, `icon-reporting.png`; step icons `icon-step-*.png`.
- Accessibility: alt text for content images (`alt=""` for decorative); set width/height or `fill` + `sizes`.
- 4 remaining industry photos are missing — use text tiles (reference HTML) or placeholders.

---

## 5. Motion architecture (see DESIGN_SYSTEM.md §6)

- **CSS-first**: hover/press/focus states & simple reveals are CSS transitions (`--ease-smooth`, `--dur-ui`).
- **Motion (client components)**: in-view reveals (`whileInView`, `once`, 16px translate + opacity), the interactive screen/neck demo (state + transforms), cost calculator (numeric output), accordion if not native `<details>`.
- **Page transitions**: Next 16 supports React 19.3 `<ViewTransition>` without config. Plan: wrap shared elements (service icons → service page hero; sector photo → industries page), use `template.tsx` or `<ViewTransition>` naming. Read `node_modules/next/dist/docs/app/guides/view-transitions.md`. No transition may block navigation or break reduced-motion.
- **Cursor interactions**: only on marketing surfaces; `(hover:hover) and (pointer:fine)` gated; magnetic CTA + hero cursor halo; implemented with `useMotionValue`/`useSpring` in small client components; no global cursor override.
- **Reduced motion**: `useReducedMotion()` from Motion for JS-driven motion; CSS media query for CSS motion. Fallback = fade only.
- Never animate data-bearing text while a user reads it; don't scroll-jack.
- Any animation added must pass Emil's gate: frequency / purpose / cheapest tool. Document in changelog.

---

## 6. Forms & integrations

- **Consultation form** fields: Full name · Company · Role · Work email · Phone/WhatsApp · Number of employees (25–99 / 100–499 / 500–999 / 1,000+) · What to tackle (ergonomics / MSK screening / rehab & RTW / training / not sure) · Message. Response promise "within one working day".
- **Checklist lead magnet** on `/insights`: work email → send checklist.
- **Implementation choice (pending):** Next Route Handler (`app/api/consultation/route.ts`) → transactional email (e.g. Resend) + spam protection (honeypot / Cloudflare Turnstile). Keep provider behind one module so it's swappable; no client secrets. Fallback providers: Formspree / Basin.
- **Cost calculator:** client-side only: working days lost × average daily cost → "KSh 960,000 a year"; label "your own estimates — salary cost only, not a promised saving."
- **Booking:** optional Cal.com/Calendly embed later — not required for launch.
- **Analytics:** Vercel Analytics (or Plausible) — add after deploy; configurable via env.
- **Data protection:** privacy notice; Kenya Data Protection Act 2019 alignment for employee screening data; no medical data via forms.

---

## 7. SEO & performance

- Metadata API in `layout.tsx` (done base) + per-page `metadata` exports; title template; canonical `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
- `app/sitemap.ts`, `app/robots.ts`, JSON-LD (`ProfessionalService` / `Organization`) on home & consultation; local SEO: Nairobi + service terms (workplace ergonomics Kenya, ergonomics consultancy Nairobi, MSK health programmes, OSH compliance).
- OG image: programme a `opengraph-image` or static 1200×630 from hero.
- `next/image` with width/height; preload hero cutout; fonts via `next/font` (done).
- Performance budget: LCP < 2.5s (hero image), CLS < 0.05, client JS limited to interactive islands (header menu, demo, calculator, form, motion wrappers). CSS-first animation on compositor.

---

## 8. Environment & deployment

`.env.example`:
```
NEXT_PUBLIC_SITE_URL=https://www.haveyrehab.com
# later
# RESEND_API_KEY=
# CONSULTATION_TO_EMAIL=
# TURNSTILE_SECRET_KEY=
```
- **Vercel:** import `site/`, build `npm run build`, output default. Add env vars per environment. Preview branches automatic.
- Until domain exists use Vercel preview URL; set `NEXT_PUBLIC_SITE_URL` at deploy.
- CI gate: `npm run build` + `npm run lint` before every commit; add GitHub Action later.

---

## 9. Testing & QA

- Manual: keyboard tab order, skip link, focus-visible, 390/768/1024/1440 screens, reduced motion, no-JS content visible, slow network (font fallback).
- `npm run build` + `npm run lint` mandatory.
- Future: Playwright smoke for nav + consultation form; Lighthouse CI.
- Known Next 16 quirks: read `node_modules/next/dist/docs/` before new APIs; `cacheComponents` & `partialPrefetching` enabled in next.config — ensure client components are opted in correctly (`"use client"`).

---

## 10. Open client items (do not block build)

1. Final logo + brand files (current H tile is a placeholder, derived from the reference).
2. Real contact details: phone/WhatsApp, email, website, address, LinkedIn/YouTube.
3. Names & credentials of clinicians; DOSHS/OSH adviser status.
4. Dahlia Wellness Physiotherapy Centre partnership wording.
5. Remaining 4 sector photos (IT/BPO, education, hospitality/retail, construction).
6. Whether pricing is public on the site (currently yes, from profile).
7. Article content for Insights; checklist PDF.
8. Form submission destination / booking tool / analytics consent.
