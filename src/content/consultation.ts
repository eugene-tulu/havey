export const headcountBands = [
  "20–99",
  "100–499",
  "500–999",
  "1,000+",
] as const;

export const consultationTopics = [
  "Ergonomic assessment",
  "MSK screening programme",
  "Rehabilitation & return-to-work",
  "Training",
  "Not sure yet",
] as const;

export type ConsultationTopic = (typeof consultationTopics)[number];

export const nextSteps = [
  {
    index: "01",
    title: "We reply within one working day",
    body: "A short email to confirm a time and ask anything we need to prepare properly.",
  },
  {
    index: "02",
    title: "A 30-minute scoping conversation",
    body: "We listen to your priorities, your sites and your workforce — then tell you what a first assessment would cover.",
  },
  {
    index: "03",
    title: "A written scope and proposal",
    body: "Clear deliverables, timeline and a programme that fits your headcount and budget.",
  },
];

export const calculatorDefaults = {
  days: 120,
  costPerDay: 8000,
  employees: 100,
};

export const calculatorBands = [
  { label: "Small team", days: 60, costPerDay: 6000, employees: 30 },
  { label: "Mid-size office", days: 120, costPerDay: 8000, employees: 100 },
  { label: "Large workforce", days: 260, costPerDay: 10000, employees: 300 },
] as const;
