export const site = {
  name: "Havey Rehab Excellence Centre",
  shortName: "Havey",
  descriptor:
    "Corporate Ergonomics & Occupational Musculoskeletal Health Solutions",
  tagline: ["Preventing Workplace Pain.", "Improving Workforce Performance."],
  brandLine: "Workplace health is business health.",
  location: "Nairobi, Kenya",
  phone: "+254 700 000 000",
  phoneHref: "tel:+254700000000",
  whatsappHref: "https://wa.me/254700000000",
  email: "hello@haveyrehab.co.ke",
  emailHref: "mailto:hello@haveyrehab.co.ke",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haveyrehab.com",
  privacyNote:
    "Aligned with the Kenya Data Protection Act 2019. Individual screening results stay with the employee.",
  auditNote:
    "We complement your DOSHS-approved safety and health adviser. We do not replace the statutory audit.",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Approach", href: "/approach" },
  { label: "Programmes", href: "/programmes" },
];

export const footerNav: NavItem[] = primaryNav;
