import type { Metadata } from "next";
import { faqs } from "@/content/faq";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const siteBase = site.url.replace(/\/$/, "");

const ORGANIZATION_ID = `${siteBase}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORGANIZATION_ID,
  name: site.name,
  alternateName: site.shortName,
  url: siteBase,
  logo: `${siteBase}/icon.svg`,
  description:
    "Havey Rehab Excellence Centre is a Nairobi-based workplace ergonomics and occupational musculoskeletal health consultancy serving Kenyan employers.",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  knowsAbout: [
    "Workplace ergonomics",
    "Occupational musculoskeletal health",
    "Work-related musculoskeletal disorder prevention",
    "Workplace rehabilitation and return to work",
    "OSH Act 2007 compliance",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteBase}/#website`,
  url: siteBase,
  name: site.name,
  inLanguage: "en-KE",
  publisher: { "@id": ORGANIZATION_ID },
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Havey workplace health services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.heading,
      description: service.summary,
      url: `${siteBase}/services`,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "Country",
        name: "Kenya",
      },
    },
  })),
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteBase : `${siteBase}${item.path}`,
    })),
  };
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} · ${site.shortName} Workplace Health`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_KE",
      title: socialTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
