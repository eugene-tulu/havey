export type Service = {
  id: string;
  icon: string;
  tag: string;
  label: string;
  accordionLabel: string;
  heading: string;
  summary: string;
  bullets: string[];
  chips: string[];
};

export const services: Service[] = [
  {
    id: "ergonomics",
    icon: "/images/icon-service-ergonomics.webp",
    tag: "Ergonomics",
    label: "Workplace Ergonomics Assessment",
    heading: "Workplace ergonomics assessment & consultancy",
    accordionLabel: "Ergonomics assessment and consultancy",
    summary:
      "We examine how work is set up and how people use it — workstations, tools, tasks, postures, manual handling and repetitive work — then give you a prioritised action plan your team can implement and your auditor can follow.",
    bullets: [
      "Workstation and task observations",
      "Manual-handling and repetitive-work assessment",
      "Practical, low-cost modification recommendations",
      "Ergonomic input into policies, procurement and fit-outs",
      "Workplace and physical task observations",
    ],
    chips: ["Audit-ready documentation", "Priority fixes"],
  },
  {
    id: "msk",
    icon: "/images/icon-service-msk.webp",
    tag: "Screening & prevention",
    label: "Occupational Musculoskeletal Health Programmes",
    heading: "Musculoskeletal health programmes",
    accordionLabel: "Musculoskeletal health programmes",
    summary:
      "Confidential screening and movement assessment to identify problems early, followed by targeted prevention, referral and periodic review. Designed for desk-based and physically demanding teams alike.",
    bullets: [
      "Baseline and periodic MSK screening",
      "Movement and functional assessment",
      "Early identification and referral pathways",
      "On-site prevention sessions and education",
      "Neck, shoulder, back and joint health",
    ],
    chips: ["Confidential", "Early intervention"],
  },
  {
    id: "rehab",
    icon: "/images/icon-service-rehab.webp",
    tag: "Clinical",
    label: "Workplace Rehabilitation & Return-to-Work Support",
    heading: "Rehabilitation & return-to-work",
    accordionLabel: "Rehabilitation and return-to-work",
    summary:
      "Physiotherapy-led rehabilitation planning and follow-up through qualified, licensed professionals. We coordinate workplace adjustments and graded return-to-work plans with managers and HR.",
    bullets: [
      "Rehabilitation planning through licensed professionals",
      "Job-demand analysis and temporary modifications",
      "Graded return-to-work plans",
      "Manager guidance and follow-up",
      "Follow-up, monitoring and referral",
    ],
    chips: ["Physiotherapy-led", "Safer returns"],
  },
  {
    id: "training",
    icon: "/images/icon-service-training.webp",
    tag: "Training",
    label: "Corporate Training & Education",
    heading: "Training & workplace health education",
    accordionLabel: "Training and education",
    summary:
      "Practical sessions for teams and managers — on-site or workshop-style — tailored to how your people work, their shifts and their environment.",
    bullets: [
      "Safe lifting and manual handling",
      "Back, neck and posture care",
      "Workstation set-up and movement breaks",
      "Manager and safety committee briefings",
      "Seminars, workshops and on-site demonstrations",
    ],
    chips: ["On-site delivery", "Shift-friendly"],
  },
  {
    id: "reporting",
    icon: "/images/icon-service-monitoring.webp",
    tag: "Reporting",
    label: "Workplace Health Monitoring & Reporting",
    heading: "Monitoring & reporting",
    accordionLabel: "Monitoring and reporting",
    summary:
      "We establish baselines, track participation and trends, and report quarterly. Every employer report is aggregated or anonymised to protect employee confidentiality.",
    bullets: [
      "Programme baseline and health indicators",
      "Participation and progress tracking",
      "Quarterly management reports",
      "Annual review and recommendations",
      "Anonymised or aggregated employer reporting",
    ],
    chips: ["Anonymised", "Management-ready"],
  },
];

export type ComplianceItem = {
  section: string;
  title: string;
  body: string;
};

export const complianceItems: ComplianceItem[] = [
  {
    section: "s.11",
    title: "Annual OSH audit",
    body: "Documented ergonomic findings your statutory audit can use.",
  },
  {
    section: "s.9",
    title: "Safety & health committees",
    body: "Practical agendas, training and follow-through for 20+ staff workplaces.",
  },
  {
    section: "s.6(3)",
    title: "Risk assessment",
    body: "Workstation, task and manual-handling risks — rated and prioritised.",
  },
];
