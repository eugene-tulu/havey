export type ApproachStage = {
  id: string;
  index: string;
  name: string;
  icon: string;
  short: string;
  detailTitle: string;
  body: string;
  bullets: string[];
};

export const approachStages: ApproachStage[] = [
  {
    id: "consultation",
    index: "01",
    name: "Consultation",
    icon: "/images/icon-step-consultation.webp",
    short: "Your workforce, concerns and priorities.",
    detailTitle: "Organisational consultation",
    body: "We learn your workforce, operations and priorities. A structured conversation about your sites, shift patterns, roles, injury history and the outcomes that matter to your leadership.",
    bullets: [
      "Scoping conversation with HR and OSH teams",
      "Agreed scope, sites and success measures",
    ],
  },
  {
    id: "assessment",
    index: "02",
    name: "Assessment",
    icon: "/images/icon-step-assessment.webp",
    short: "Site visits, ergonomics and MSK screening.",
    detailTitle: "Workplace assessment",
    body: "Our team observes how work is set up and how people use it — workstations, tools, tasks, manual handling and repetitive work — within the agreed scope. Confidential musculoskeletal screening identifies risk early.",
    bullets: [
      "Ergonomic workplace observation",
      "Confidential musculoskeletal screening",
    ],
  },
  {
    id: "analysis",
    index: "03",
    name: "Analysis",
    icon: "/images/icon-step-analysis.webp",
    short: "Rank risks and their health and cost impact.",
    detailTitle: "Risk identification & analysis",
    body: "We identify priority concerns and recommend action. Findings are rated and translated into a practical action plan: what to fix first, what it involves and who owns it.",
    bullets: [
      "Prioritised risk register",
      "Action plan with owners and timelines",
    ],
  },
  {
    id: "implementation",
    index: "04",
    name: "Intervention",
    icon: "/images/icon-step-intervention.webp",
    short: "Training, changes and physiotherapy.",
    detailTitle: "Intervention & implementation",
    body: "We work alongside your team on the ground — practical workstation changes, targeted training, prevention sessions and, where needed, rehabilitation and return-to-work coordination.",
    bullets: [
      "Workstation and task modifications",
      "Training and prevention sessions",
      "Rehabilitation and return-to-work coordination",
    ],
  },
  {
    id: "monitoring",
    index: "05",
    name: "Monitoring",
    icon: "/images/icon-step-monitoring.webp",
    short: "Follow-ups, audits and adjustments.",
    detailTitle: "Monitoring & evaluation",
    body: "We track participation, progress and relevant workplace health indicators against your baseline — so you can see what is changing and where to focus next.",
    bullets: [
      "Participation and progress tracking",
      "Review against the programme baseline",
    ],
  },
  {
    id: "reporting",
    index: "06",
    name: "Reporting",
    icon: "/images/icon-step-reporting.webp",
    short: "OSH, MSK profile and annual reports.",
    detailTitle: "Reporting & continuous improvement",
    body: "Clear, anonymised reports and recommendations for management, your safety committee and your next audit. The last stage starts your next cycle.",
    bullets: [
      "Quarterly management report",
      "Recommendations for the next cycle",
    ],
  },
];
