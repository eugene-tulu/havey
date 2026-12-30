# Havey — Content Map

**Copy sources of truth (in order):**
1. `docs/ICP.md` (positioning, evidence, objections)
2. Client `Havey_Company_Profile.md` (services, programmes, project pricing, governance, values, vision/mission)
3. Client reference HTML sections (exact section copy & headings)
4. `mockup/v2/` (approved presentation; FAQ, insights list, CTAs)

US English spelling used by client: **organisations, programme, centre**, "KSh". Keep.

---

## Global

- **Name:** Havey Rehab Excellence Centre
- **Public descriptor:** Workplace Health / Corporate Ergonomics & Occupational Musculoskeletal Health Solutions
- **Headline line (reference + v2):** “Healthy people. Better work.” (reference) — the v2 mockup had “Healthy workplaces. Stronger workforces.” The reference HTML copy wins for the official build.
- **Brand line:** “Workplace Health is Business Health.” / tagline “Preventing Workplace Pain. Improving Workforce Performance.” / “The moment your shoulders drop.” (v2 footer).
- **Contact (placeholders until client supplies):** +254 700 000 000 · hello@haveyrehab.co.ke · Nairobi, Kenya.
- **Nav:** About Us · Services · Industries · Approach · Programmes (→ services#programmes) · Insights (footer/secondary) · CTA “Partner With Us →” → `/consultation`.
- **Legal:** © 2026 Havey Rehab Excellence Centre · Privacy · Data protection.

---

## Home (`/`)

Order follows the reference HTML / demo (v2 updated to match):

1. **Hero** — H1 “Healthy people. Better work.” (em "Better work." highlight); sub “Corporate Ergonomics & Occupational Musculoskeletal Health Solutions.”; orange bar “Preventing Workplace Pain. / Improving Workforce Performance.”; CTA “Explore Our Approach →” (→ /approach). Images: `lady-hero.webp`, `stretcharms.webp`, pine disc, sage disc, arch, grid. (No compliance band inside the hero.)
2. **About Us** (reference): eyebrow “About Us”; H2 “Workplace health is business health.”; paragraph: independent workplace health and ergonomics consultancy; starts in Kenya, ambition across East Africa & Africa. Vision + Mission two tiles; six values tiles: Professional excellence · Evidence-informed practice · Prevention first · Innovation and improvement · Integrity and confidentiality · Partnership (short descriptions in reference HTML).
3. **Our Services** strip — eyebrow + H2 “One partner for workplace health.”; intro “Integrated solutions to build healthier, more productive workforces.” + “View all services →”; 5 icon columns (icons in `public/images/icon-*.png`, labels from reference).
4. **Service details accordion** — 5 native `<details>` with bullet lists (copy in reference HTML / `mockup/v2/services.html`).
5. **Who We Serve** — full-bleed pine intro “Different workplaces. Different physical demands.” + paragraph; 4 photo tiles (`sector-banking.webp` "Banking & Financial Services", `sector-manufacturing.webp` "Manufacturing & Industrial", `sector-healthcare.webp` "Healthcare", `sector-logistics.webp` "Logistics & Distribution"). Then 4 text tiles: IT & telecoms · Education · Hospitality, retail & services · Construction & physical work (copy in reference HTML).
6. **Evidence (ICP addition, optional in home ordering):** eyebrow “The case for acting now”; H2 “The cost is already at work.”; stats 70.8% nurses Kakamega (Olutende 2022) · 77.6% Addis Ababa bank workers (Dagne 2020) · 64% UoN teaching staff low back pain (Diallo 2020); pull quote “By the time pain reaches a claim form, it has already cost months of productivity.”; note on single-population studies. (This is a v2/ICP differentiator; keep on home or merge into Approach page.)
7. **Our Approach** — eyebrow; H2 “Assess. Identify. Intervene. Monitor.”; para “A structured, evidence-based approach to workplace health.” + “Learn more →”; 6 step timeline: 01 Consultation, 02 Assessment, 03 Analysis, 04 Intervention, 05 Monitoring, 06 Reporting (short lines in reference HTML; extended stage copy on `/approach`).
8. **Our Programmes** — eyebrow; H2 “Workplace health, structured around your organisation.”; para “Flexible programmes for organisations of every size.” + “Compare Programmes →”; three cards:

   | # | Name | Price (updated profile) | Sub | Line | Inclusions (profile) |
   |---|---|---|---|---|---|
   | 01 | Essential | KSh 40,000 | Monthly · Small organisations | Structured workplace health foundations. | Workplace ergonomics assessment (agreed scope) · Basic MSK screening · 1-hour MSK education for up to 20 employees · Workplace recommendations · Monthly programme report · MSK prevalence survey · Financial impact assessment |
   | 02 | **Premium** (Recommended) | KSh 80,000 | Monthly · Ongoing interventions | Comprehensive employee health support. | Monthly MSK education · Expanded ergonomic assessments · Employee MSK screening and profiling · One wellness day a year · On-site treatment for up to 15 employees · Referrals and injury prevention · Workplace modification advice · Annual organisational reports and audits |
   | 03 | Enterprise | From KSh 800,000 | Yearly · Large organisations | Integrated organisational health management. | Ongoing MSK education and virtual follow-ups · Quarterly reports and audits · Full-day wellness workshops · Wellness day quarterly or twice a year · On-site physiotherapy for up to 25 employees weekly · Rehabilitation coordination · Department recommendations and reviews · Annual health strategy |

   Final pricing note: “Final pricing depends on employee numbers, sites, frequency, scope, travel and agreed deliverables.”

9. **Project Work** — eyebrow + H2 “One-off services.”; intro; table:
   - Ergonomic workshop, 1–2 hours, 25 people — KSh 30,000
   - Ergonomic workshop, half day, 50 people — KSh 45,000
   - Ergonomic workshop, full day, 75 people — KSh 80,000
   - Workspace assessment: small / medium / large office — KSh 25,000 / 45,000 / 75,000
   - Individual ergonomic assessment — KSh 3,000
   - Individual MSK screening — KSh 3,500
   - On-site physiotherapy clinic, half day — KSh 30,000
   - Workplace observation and technical report — KSh 20,000
   - Specialised workshop, virtual or in person — KSh 50,000
10. **Clinical Governance** — eyebrow; H2 “Qualified care. Confidential by design.”; paragraph on Dahlia Wellness Physiotherapy Centre partnership & independence; 3 tiles: Licensed professionals · Informed consent · Protected information.
11. **Our Commitment band** — pine; eyebrow; H2 “Healthier employees. A stronger organisation.”; middle “Let’s build a healthier workforce together.” + orange “Contact Us →” (→ /consultation); `city.webp` duotone.
12. **Partner With Us** — eyebrow; H2 “Let’s build a healthier workforce.”; paragraph about workplace assessments, ergonomics consultancy, MSK programmes, full partnership; HQ Nairobi; contact details placeholder (phone/email to be added).
13. **Footer** — logo/nav/social/Nairobi; © line.

---

## `/about`
- Page hero (v2) + Vision / Mission / Values (reference copy)
- Clinical partnership / governance (v2 `.gov` + wheel; reference Clinical Governance tiles)
- CTA band (v2) — “Let's build a healthier workforce together.”
- Sources: reference “About Us”, ICP page 2, mockup/v2/about.html.

## `/services`
- Page hero “From risk to recovery.” (v2)
- Five service detail sections (`#ergonomics`, `#msk`, `#rehab`, `#training`, `#reporting`) — copy from mockup/v2/services.html + reference accordion bullets + icons.
- Programmes (full cards incl. feature lists, Premium highlighted) + pricing note + project-work table.
- FAQ (Do you replace our statutory OSH audit? · Is employee health information confidential? · How does an engagement start? · Can we buy a single service? · What does the programme cost?)
- CTA band → /consultation.

## `/industries`
- Page hero “Different work, different strain.”
- 8 sector cards: 4 with photos (banking, healthcare, manufacturing, logistics); 4 text tiles: IT & BPO, Education, Hospitality & retail, Construction & public sector (their `sector-media` placeholders in mockup should become clean text tiles or receive client photos).
- CTA band.

## `/approach`
- Page hero “Six stages, start to review.”
- Six-stage method with scroll-spy ring (existing JS logic can be ported to Motion/IO); confidentiality/DPA callout.
- CTA band.

## `/insights`
- Page hero “Practical guidance for employers.”
- 3 article cards + 6 planned titles (from mockup/v2/insights.html) — "articles in preparation" state.
- Checklist lead-magnet form (10-point workplace ergonomics checklist).
- CTA.

## `/consultation`
- Page hero “Book a corporate consultation.”
- Form: name, company, role, work email, phone/WhatsApp, number of employees (25–99, 100–499, 500–999, 1,000+), what to tackle, message. Response “within one working day”. Privacy note.
- Lost-days calculator: working days lost/year (default 120) × average cost/day (default 8,000) → “KSh 960,000 a year”. Label as own estimate, salary cost only, not a promised saving. “Programmes start at KSh 40,000/month.”
- What happens next: 01 reply within one working day · 02 30-minute scoping conversation · 03 written scope & proposal.
- Contact: phone/WhatsApp/email (placeholders).

---

## Reusable legal / trust lines

- “We complement your DOSHS-approved safety and health adviser. We do not replace the statutory audit.”
- “Anonymised, aggregated employer reporting — individual screening results stay with the employee.”
- “Aligned with the Kenya Data Protection Act 2019.”
- “Physiotherapy-led, with clinical access through Dahlia Wellness Physiotherapy Centre. Independent by structure.”

## Open content decisions

- Hero H1: use reference copy “Healthy people. Better work.” (recommended) vs v2’s “Healthy workplaces. Stronger workforces.” — client to confirm.
- About Us on home: include full vision/mission/values section (reference) — yes per reference.
- Evidence band: keep on home (ICP value) or move to approach/services?
- Remaining 4 sector photos missing.
- Contact details, social links, clinician names/credentials, DOSHS status.
- Articles & checklist PDF.
