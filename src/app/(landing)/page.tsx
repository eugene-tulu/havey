import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { About } from "@/components/landing/about";
import { Approach } from "@/components/landing/approach";
import { Clients } from "@/components/landing/clients";
import { Commitment } from "@/components/landing/commitment";
import { Governance } from "@/components/landing/governance";
import { Hero } from "@/components/landing/hero";
import { Industries } from "@/components/landing/industries";
import { Partner } from "@/components/landing/partner";
import { Programmes } from "@/components/landing/programmes";
import { ProjectWork } from "@/components/landing/project-work";
import { ServiceDetails } from "@/components/landing/service-details";
import { Services } from "@/components/landing/services";

export const metadata: Metadata = {
  title: { absolute: "Havey - Rehab Excellence Centre" },
};

export default function LandingPage() {
  return (
    <PageTransition>
      <Hero />
      <About />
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
