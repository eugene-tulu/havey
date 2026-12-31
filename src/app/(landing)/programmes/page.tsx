import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { Programmes } from "@/components/landing/programmes";
import { ProjectWork } from "@/components/landing/project-work";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Havey workplace health programmes for Kenyan employers — Essential, Premium and Enterprise — plus one-off project work.",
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
