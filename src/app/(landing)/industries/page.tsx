import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { PageHead } from "@/components/landing/page-head";
import { StackingIndustries } from "@/components/landing/stacking-industries";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Workplace ergonomics and musculoskeletal health programmes shaped around how your people work — banking, IT and BPO, healthcare, manufacturing, logistics, education, hospitality and construction.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])}
      />
      <PageHead
        eyebrow="Industries We Serve"
        title={
          <>
            Different work,
            <br />
            different strain.
          </>
        }
        lede="We shape each programme around what your people physically do — then build the assessment, screening and training that fit."
      />

      <StackingIndustries />

      <CtaBand
        eyebrow="Don’t see your sector?"
        title="If your people sit, stand, lift or repeat — we can help."
        body="Tell us what your team does and we’ll tell you where the risk sits."
        ctaLabel="Talk to us"
      />
    </PageTransition>
  );
}
