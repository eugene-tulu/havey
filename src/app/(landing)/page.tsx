import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { AboutIntro } from "@/components/landing/about";
import { Approach } from "@/components/landing/approach";
import { Clients } from "@/components/landing/clients";
import { Commitment } from "@/components/landing/commitment";
import { ComplianceBand } from "@/components/landing/compliance-band";
import { CostOfInaction } from "@/components/landing/cost-of-inaction";
import { Evidence } from "@/components/landing/evidence";
import { Governance } from "@/components/landing/governance";
import { Hero } from "@/components/landing/hero";
import { Industries } from "@/components/landing/industries";
import { Partner } from "@/components/landing/partner";
import { Programmes } from "@/components/landing/programmes";
import { ProjectWork } from "@/components/landing/project-work";
import { ServiceDetails } from "@/components/landing/service-details";
import { Services } from "@/components/landing/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Workplace Ergonomics Kenya | Occupational MSK Health Nairobi",
  },
  description:
    "Workplace ergonomics in Kenya and occupational MSK health in Nairobi — assessments, screening, training and reporting for Kenyan employers.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
    url: "/",
    title: "Workplace Ergonomics Kenya | Occupational MSK Health Nairobi",
    description:
      "Workplace ergonomics in Kenya and occupational MSK health in Nairobi — assessments, screening, training and reporting for Kenyan employers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Workplace Ergonomics Kenya | Occupational MSK Health Nairobi",
    description:
      "Workplace ergonomics in Kenya and occupational MSK health in Nairobi — assessments, screening, training and reporting for Kenyan employers.",
  },
};

export default function LandingPage() {
  return (
    <PageTransition>
      <Hero />
      <Evidence />
      <ComplianceBand />
      <CostOfInaction />
      <section className="sec" id="about">
        <AboutIntro />
      </section>
      <Services />
      <ServiceDetails />
      <Clients />
      <Industries />
      <Approach />
      <Programmes />
      <ProjectWork />
      <Governance />
      <Commitment />
      <Partner />
    </PageTransition>
  );
}
