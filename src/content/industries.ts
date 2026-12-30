export type Industry = {
  id: string;
  index: string;
  name: string;
  homeLabel: string;
  category: "Screen-based" | "Physical" | "Mixed" | "Standing";
  image?: string;
  imageAlt?: string;
  description: string;
  focus: string;
  homeLine: string;
};

export const industries: Industry[] = [
  {
    id: "banking",
    index: "01",
    name: "Banking & financial services",
    homeLabel: "Banking & Financial Services",
    category: "Screen-based",
    image: "/images/client-banking.webp",
    imageAlt: "Workstations in an open-plan office",
    description:
      "Branches, head offices and long screen hours. Fixed seated posture, prolonged screen work and repetitive keyboard and mouse use are the daily load.",
    focus:
      "Workstation assessment, confidential MSK screening, movement and break design across branches and head office.",
    homeLine:
      "Fixed seated posture, long screen hours and repetitive keyboard use.",
  },
  {
    id: "it-bpo",
    index: "02",
    name: "IT, BPO & call centres",
    homeLabel: "Information technology and telecoms",
    category: "Screen-based",
    description:
      "Shift work, fixed postures and high turnover. Headset use, high screen time and static seating add up over long shifts.",
    focus:
      "Desk set-up, shift-friendly MSK screening and short education sessions your teams will actually attend.",
    homeLine: "Long computer use, repetitive tasks, neck and back discomfort.",
  },
  {
    id: "healthcare",
    index: "03",
    name: "Private healthcare",
    homeLabel: "Healthcare",
    category: "Physical",
    image: "/images/client-healthcare.webp",
    imageAlt: "Healthcare worker writing notes on a ward",
    description:
      "Patient handling and busy ward rosters. Lifting, awkward postures and long shifts make musculoskeletal pain a leading concern for nursing teams.",
    focus:
      "Safe patient-handling training, ward-based screening and rehabilitation/return-to-work support.",
    homeLine:
      "Patient handling, awkward postures and long ward shifts.",
  },
  {
    id: "manufacturing",
    index: "04",
    name: "Manufacturing & FMCG",
    homeLabel: "Manufacturing & Industrial",
    category: "Physical",
    image: "/images/client-manufacturing.webp",
    imageAlt: "Factory worker operating machinery",
    description:
      "Lifting, repetition and standing on the line. Manual handling and repetitive tasks are built into the production schedule.",
    focus:
      "Task risk assessment, safe lifting training and targeted prevention at the workstation or line.",
    homeLine:
      "Lifting, repetition and prolonged standing on the production line.",
  },
  {
    id: "logistics",
    index: "05",
    name: "Logistics & warehousing",
    homeLabel: "Logistics & Distribution",
    category: "Mixed",
    image: "/images/client-logistics.webp",
    imageAlt: "Warehouse worker lifting a cardboard box",
    description:
      "Drivers, loaders and distribution centres. Prolonged driving, loading and repetitive lifting put the spine and shoulders under constant load.",
    focus:
      "Driver ergonomics, manual-handling training and warehouse screening.",
    homeLine:
      "Prolonged driving, loading and repetitive lifting across the supply chain.",
  },
  {
    id: "education",
    index: "06",
    name: "Education",
    homeLabel: "Education",
    category: "Mixed",
    description:
      "Classrooms, lecture halls and admin desks. Long periods of standing, marking and screen work — often with furniture that was never chosen for the job.",
    focus:
      "Workstation set-up, back-care education and MSK screening for teaching and administrative staff.",
    homeLine: "Teacher ergonomics, admin workstations and posture education.",
  },
  {
    id: "hospitality",
    index: "07",
    name: "Hospitality & retail",
    homeLabel: "Hospitality, retail and services",
    category: "Standing",
    description:
      "Long days on the floor. Prolonged standing, repetitive tasks and busy customer-facing shifts leave little time to recover.",
    focus:
      "Job-specific training, task rotation advice and on-site screening.",
    homeLine: "Prolonged standing, repetitive tasks and workload.",
  },
  {
    id: "construction",
    index: "08",
    name: "Construction & public sector",
    homeLabel: "Construction and physical work",
    category: "Physical",
    description:
      "Physically demanding work, at scale. Heavy manual handling, awkward postures and multi-site teams make consistent standards hard to maintain.",
    focus:
      "Task risk assessment, safe handling training and a multi-site programme for dispersed teams.",
    homeLine: "Task observation, manual handling and rehabilitation coordination.",
  },
];

// Home band order follows the reference: Banking, Manufacturing, Healthcare, Logistics.
const homePhotoOrder = ["banking", "manufacturing", "healthcare", "logistics"];

export const homePhotoIndustries = homePhotoOrder.map(
  (id) => industries.find((industry) => industry.id === id)!,
);
export const homeTextIndustries = industries.filter((industry) => !industry.image);
