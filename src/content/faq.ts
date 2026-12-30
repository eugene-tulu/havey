export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Do you replace our statutory OSH audit?",
    answer:
      "No. The annual OSH audit must be carried out by a DOSHS-approved safety and health adviser. We complement that audit: our ergonomic risk assessments and action plans give your auditor documented, relevant findings.",
  },
  {
    question: "Is employee health information confidential?",
    answer:
      "Yes. Screening is consented and individual results are only shared with the employee. Everything reported to your organisation is aggregated or anonymised, in line with the Kenya Data Protection Act 2019.",
  },
  {
    question: "How does an engagement start?",
    answer:
      "With a 30-minute consultation and a scoping conversation. Most organisations begin with an ergonomics assessment and a baseline MSK screening, then choose a programme tier that fits their headcount and sites.",
  },
  {
    question: "Can we buy a single service?",
    answer:
      "Yes. Take one service or combine them into an ongoing programme. Project-based engagements are available.",
  },
  {
    question: "What does the programme cost?",
    answer:
      "Programmes start from KSh 40,000 a month (Essential) and KSh 80,000 a month (Premium); Enterprise starts from KSh 800,000 a year. Final pricing depends on staff numbers, sites, frequency, scope, travel and deliverables. One-off workshops, workspace assessments and individual screening are available too.",
  },
];
