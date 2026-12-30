import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { FoldingStages } from "@/components/landing/folding-stages";
import { PageHead } from "@/components/landing/page-head";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Six stages from consultation to reporting: how Havey assesses workplace ergonomic risk, screens employees confidentially, implements change and reports progress.",
};

export default function ApproachPage() {
  return (
    <PageTransition>
      <PageHead
        eyebrow="Our Approach"
        title={
          <>
            Six stages,
            <br />
            start to review.
          </>
        }
        lede="Each stage feeds the next, and the last one starts the next cycle. A structured, evidence-based approach to workplace health."
      />

      <FoldingStages />

      <CtaBand
        eyebrow="Ready to start the cycle?"
        title="Start with a 30-minute consultation."
        body="We’ll scope your workforce, sites and priorities — and show you what the first assessment would cover."
      />
    </PageTransition>
  );
}
