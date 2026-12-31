import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { FoldingStages } from "@/components/landing/folding-stages";
import { PageHead } from "@/components/landing/page-head";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Approach",
  description:
    "Six stages from consultation to reporting: how Havey assesses workplace ergonomic risk, screens employees confidentially, implements change and reports progress.",
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbSchema([{ name: "Our Approach", path: "/approach" }])}
      />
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
