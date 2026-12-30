import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { Programmes } from "@/components/landing/programmes";
import { ProjectWork } from "@/components/landing/project-work";

export const metadata: Metadata = {
  title: "Programmes & Pricing",
  description:
    "Havey workplace health programmes for Kenyan employers: Essential from KSh 40,000 a month, Premium from KSh 80,000 a month and Enterprise from KSh 800,000 a year, plus one-off project work.",
};

export default function ProgrammesPage() {
  return (
    <PageTransition>
      <Programmes headingLevel="h1" />
      <ProjectWork />
      <CtaBand
        eyebrow="Not sure which fits?"
        title="Book a scoping consultation."
        body="Every programme is tailored after a 30-minute scoping conversation. We’ll recommend the tier, scope and sites that fit your headcount and budget."
      />
    </PageTransition>
  );
}
