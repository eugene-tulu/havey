# Havey — Stack Decisions: what is useful, what is dropped

Short version: **Next.js 16 + TypeScript + Tailwind v4 + a small set of shadcn/ui primitives + Motion.** Keep animation purposeful and CSS-first. GSAP, smooth-scroll libraries, sitewide custom cursors, 3D and preloaders are **out** for launch. Page transitions can use React 19.3's native `<ViewTransition>` in Next 16 instead of a library.

Legend: ✅ use · 🟡 use selectively / later · ⛔ drop for launch

| Tool / idea | Verdict | Why |
|---|---|---|
| **Next.js 16 (App Router) + TypeScript** | ✅ | SEO is how the ICP finds Havey; static generation, metadata API, next/font, next/image, route groups, Server Components keep JS small. Already scaffolded & builds clean. |
| **Tailwind CSS v4** | ✅ | Fast token-driven UI; tokens live in `globals.css`. Risk: default palette/look — we never use raw Tailwind colours, only havey tokens. |
| **shadcn/ui (base-nova, Base UI)** | ✅ selective | Use for accessible primitives only: accordion/disclosure, dialog, select, input, label, sheet (mobile menu). Re-skin everything to the token system; don't ship stock shadcn styling. `src/components/ui/button.tsx` exists but our CTAs should be a bespoke `Button`/Link class (pill, ember) rather than the default. |
| **Motion 15 (`motion/react`, formerly Framer Motion)** | ✅ | The right tool for springs, in-view reveals, layout/exit animations, gesture-friendly values. Use for a handful of islands only. ("Framer" here = Motion library, **not** Framer website builder.) |
| **CSS transitions/animations first** | ✅ | Hover/press/focus, simple reveals, accordion height, preloader-free. Cheapest and runs on the compositor while JS loads. Tokens `--ease-smooth`, `--dur-*` in `globals.css`. |
| **React 19.3 `<ViewTransition>` (Next 16 native)** | ✅ | Page transitions without an extra lib: shared-element morph (service icon → page hero), directional route transition, in-route crossfade. Read the bundled Next guide (`node_modules/next/dist/docs/app/guides/view-transitions.md`). Browsers without support simply navigate. |
| **GSAP (+ScrollTrigger)** | ⛔ for launch | Capable, but would be a second animation system next to Motion (payload, styles, mental model). Nothing in the approved v2/design reference requires pinned-scroll cinema. Revisit only if a specific hero sequence can't be done in Motion + CSS; then choose GSAP *instead of* Motion for that piece. |
| **Lenis smooth-scroll / scroll-jacking** | ⛔ | Accessibility & performance risks for little gain in a trust-led B2B site. Native scroll, restrained reveals. |
| **Sitewide custom cursor / `cursor:none`** | ⛔ | Hurts usability and ignores touch/keyboard. Allowed instead: a small **cursor halo on the hero art only** and a **magnetic CTA** (≤8px pull) on `(hover:hover) and (pointer:fine)`; switch off in reduced motion. |
| **3D / WebGL / React Three Fiber** | ⛔ | Nothing in the brand asks for it; costs LCP and trust. |
| **Full-screen preloaders / page-load masks** | ⛔ | Delay the main message; the evidence numbers & CTA must be readable in the first second. |
| **Dark mode** | ⛔ for v1 | Brand is warm paper; we keep `.dark` tokens for future but don't build a toggle. |
| **Carousels / auto-sliders** | ⛔ | We don't need them; static grids are clearer and accessible. |
| **Motion-heavy scroll interactions everywhere** | ⛔ | Use the gate (frequency, purpose, cheapest tool) from Emil Kowalski's design-engineering rules. |
| **Reference HTML (client-supplied)** | ✅ as spec | Use it as the **content & visual inventory**: section order/copy, exact palette (`#0f3d33 / #e8622c / #f4f0ea / #dcd8cc`), Fraunces+Manrope, sizes, states. **Drop** the fixed 1024px `main` + `zoom` hack, inline base64 images, duplicate old/new CSS override blocks, and magic px numbers; rebuild responsively with tokens and `next/image`. |
| **Company Profile Markdown** | ✅ as copy source | Single clean copy reference for services, programmes, project pricing, governance and values. Replace "[Insert Website/Email/Telephone]" placeholders with real details when the client supplies them. |
| **v2 mockup** | ✅ design source | Approved direction. Take the demo-aligned home + the multi-page structure; ignore v1/v3-alt concepts (v3-alt "The Load Line" was declined for the build; Bodoni Moda not used). |
| **Form provider** | 🟡 decide | Route Handler (`app/api/consultation`) → transactional email (e.g. Resend) + honeypot/Turnstile. Keep one module `lib/forms.ts` so it can swap to Formspree/Basin. No secrets in client. |
| **Booking tool** | 🟡 optional | Cal.com/Calendly link later; form-first now. |
| **Analytics** | 🟡 later | Vercel Analytics or Plausible after deploy; ask about consent. |
| **Vercel** | ✅ | Native Next hosting, preview deploys. Set `NEXT_PUBLIC_SITE_URL` once the domain is known. |
| **Playwright / Lighthouse CI** | 🟡 later | Add smoke test for consultation form + nav once pages exist. |

---

## What we will deliberately borrow from the reference (and from Emil Kowalski)

- **Emil's motion gates and exact values** (from `emilkowalski/skills` → `apple-design`, `emil-design-eng`):
  - CSS-first; from presentation values; interruptible.
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entrances (`--ease-smooth` here), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, drawer curve `cubic-bezier(0.32, 0.72, 0, 1)`.
  - Durations: press 100–160ms; tooltip 125–200ms; dropdown 150–250ms; modal/drawer 200–500ms; UI < 300ms.
  - Springs: `{ type: "spring", duration: 0.4, bounce: 0 }` default; bounce 0.1–0.3 only for momentum/drag.
  - Never `scale(0)`, never `transition: all`, never `ease-in` on UI; no animation on frequent/keyboard actions; hover gated by `(hover:hover) and (pointer:fine)`; reduced motion = fewer/gentler, opacity not transform.
  - Typography: size-specific tracking (tight headings, near-zero body); hierarchy from weight + size + leading.
  - Honor `prefers-reduced-motion` and `prefers-reduced-transparency`/`contrast` where relevant.
- **Apple's eight design principles** (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight) as the review vocabulary in `AGENTS.md` / code review.

## What we will deliberately not borrow

- The reference's inline base64 images (use `public/images/` + `next/image`).
- Its 1024px fixed canvas / JS `zoom` (we use responsive fluid layout, `.wrap`).
- Its fonts? It already uses Fraunces + Manrope — we keep both via `next/font` (already loaded in layout).
- Old/contradictory CSS blocks: use only final overrides (tokens, sizes, highlight).

---

## Sequencing recommendation for the build

1. **Foundation** ✅ done: repo, tokens, fonts, metadata, assets, docs.
2. **Static home in components** — header/footer + hero + all reference sections, mobile behaviour, real `next/link` nav. No motion yet except hover states.
3. **Routes** — About, Services, Industries, Approach, Insights, Consultation (reuse sections; data in `src/content`).
4. **Motion layer** — reveals, hero pointer/cursor halo, page transitions via ViewTransition, progressive enhancement; reduced-motion tests.
5. **Forms & calculator**, validation, spam gate, success states.
6. **SEO**: sitemap, robots, JSON-LD, OG.
7. **QA & deploy**: build/lint, Lighthouse, accessibility pass, Vercel preview, then domain.

*(For any future AI: re-read `docs/BUILD_CHANGELOG.md` first, then update it after each step — append, don't rewrite.)*

---

## Build verdict — 2026-12-30 (implemented)

| Ask | Verdict | What actually shipped |
|---|---|---|
| Next.js | **Use** | Next 16.5 App Router, TypeScript, 7 static routes + one API route; builds clean. |
| Tailwind | **Use** | v4 with brand tokens only; a small set of component classes in `globals.css`. |
| shadcn/ui | **Use selectively** | Available in `src/components/ui/` for future accessible primitives; this build uses native `<details>`, `<select>` and bespoke `.btn` classes for zero extra JS and full token control. Any shadcn primitive added later must be re-skinned to Havey tokens — no stock shadcn look. |
| Framer → Motion | **Use, sparingly** | `Reveal` (in-view entrance), `Magnetic` (hero CTA), `HeroHalo` (hero art). Three client islands; everything else is CSS. |
| GSAP | **Drop** | Not installed. Nothing in the approved design needs pinned-scroll cinema; adding a second animation system would cost bundle size and consistency. |
| Design knowledge base | **Use as checklist** | Used for the LIFT pass and decisions (leverage point, read path, deliberate breaks, 60/30/10, thumbnail test) rather than for ceremony. Notes are in the changelog. |
| Page transitions | **Use** | React 19.3 `<ViewTransition>` + Next 16 `transitionTypes` on links (directional slide + fade, ≤420ms), header anchored via `viewTransitionName`. No library. |
| Mouse / cursor interactions | **Use, tightly gated** | Magnetic hero CTA + a small ember halo over the hero art only. No global cursor override. `(hover:hover) and (pointer:fine)` + `prefers-reduced-motion` gated. |
| Detailed changelog / handoff | **Use** | `docs/BUILD_CHANGELOG.md` is the single narrative record + resume guide; update it every change. |

**Dropped for launch:** GSAP/ScrollTrigger, Lenis smooth scroll, sitewide custom cursor, 3D/WebGL, preloaders, dark-mode toggle, carousels, stock photos for the 4 missing sectors.
