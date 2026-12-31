export type Programme = {
  id: string;
  index: string;
  name: string;
  cadence: string;
  audience: string;
  line: string;
  blurb: string;
  inclusions: string[];
  cta: string;
  featured?: boolean;
  badge?: string;
};

export const programmes: Programme[] = [
  {
    id: "essential",
    index: "01",
    name: "Essential",
    cadence: "Monthly",
    audience: "Small organisations",
    line: "Structured workplace health foundations.",
    blurb:
      "For smaller organisations seeking structured workplace health support.",
    inclusions: [
      "Workplace ergonomics assessment (agreed scope)",
      "Basic MSK screening",
      "1-hour MSK education for up to 20 employees",
      "Workplace recommendations",
      "Monthly programme report",
      "MSK prevalence survey",
      "Financial impact assessment",
    ],
    cta: "Start with Essential",
  },
  {
    id: "premium",
    index: "02",
    name: "Premium",
    cadence: "Monthly",
    audience: "Ongoing interventions",
    line: "Comprehensive employee health support.",
    blurb:
      "A monthly subscription with ongoing education, screening and targeted interventions.",
    inclusions: [
      "Monthly MSK education",
      "Expanded ergonomic assessments",
      "Employee MSK screening and profiling",
      "One wellness day a year",
      "On-site treatment for up to 15 employees",
      "Referrals and injury prevention",
      "Workplace modification advice",
      "Annual organisational reports and audits",
    ],
    cta: "Choose Premium",
    featured: true,
    badge: "Recommended",
  },
  {
    id: "enterprise",
    index: "03",
    name: "Enterprise",
    cadence: "Yearly",
    audience: "Large organisations",
    line: "Integrated organisational health management.",
    blurb:
      "A comprehensive annual subscription for large, multi-site organisations.",
    inclusions: [
      "Ongoing MSK education and virtual follow-ups",
      "Quarterly reports and audits",
      "Full-day wellness workshops",
      "Wellness day quarterly or twice a year",
      "On-site physiotherapy for up to 25 employees weekly",
      "Rehabilitation coordination",
      "Department recommendations and reviews",
      "Annual health strategy",
    ],
    cta: "Discuss Enterprise",
  },
];

export const programmeNote =
  "Final pricing depends on employee numbers, sites, frequency, scope, travel and agreed deliverables.";

export const wellnessDayNote =
  "A wellness day covers vital signs, MSK screening and ergonomic education.";

export type ProjectWorkRow = {
  label: string;
};

export const projectWork: ProjectWorkRow[] = [
  {
    label: "Ergonomic workshop, 1–2 hours, 25 people",
  },
  {
    label: "Ergonomic workshop, half day, 50 people",
  },
  {
    label: "Ergonomic workshop, full day, 75 people",
  },
  {
    label: "Workspace assessment: small / medium / large office",
  },
  {
    label: "Individual ergonomic assessment",
  },
  {
    label: "Individual MSK screening",
  },
  {
    label: "On-site physiotherapy clinic, half day",
  },
  {
    label: "Workplace observation and technical report",
  },
  {
    label: "Specialised workshop, virtual or in person",
  },
];
