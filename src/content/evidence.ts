export type EvidenceStat = {
  value: string;
  label: string;
  source: string;
  href: string;
};

export const evidenceStats: EvidenceStat[] = [
  {
    value: "70.8%",
    label:
      "of nurses in Kakamega County reported a work-related musculoskeletal disorder in the previous 12 months.",
    source: "Olutende et al., 2022",
    href: "https://www.scirp.org/journal/paperinformation?paperid=117732",
  },
  {
    value: "77.6%",
    label:
      "of bank workers in Addis Ababa reported a work-related musculoskeletal disorder in the previous 12 months.",
    source: "Dagne et al., 2020",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7385884/",
  },
  {
    value: "64%",
    label:
      "of University of Nairobi teaching staff reported low back pain.",
    source: "Diallo et al., 2020",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7531051/",
  },
];

export const evidenceQuote =
  "By the time pain reaches a claim form, it has already cost months of productivity.";

export const evidenceNote =
  "Peer-reviewed studies of specific workforces, not national averages. Prevalence varies by role and setting.";

export const evidenceProof =
  "Clinical partnership with Dahlia Wellness Physiotherapy Centre · Licensed practitioners only · Built for banking, manufacturing, healthcare, logistics, IT, education, hospitality and construction.";
