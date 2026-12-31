import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { About } from "@/components/landing/about";
import { CtaBand } from "@/components/landing/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { clinicalPartnership, governanceTiles } from "@/content/about";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Havey Rehab Excellence Centre is an independent workplace health and ergonomics consultancy in Nairobi, Kenya — preventing work-related musculoskeletal disorders through evidence-informed programmes.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbSchema([{ name: "About Us", path: "/about" }])} />
      <About headingLevel="h1" />

      <section className="sec">
        <div className="head">
          <div>
            <div className="eye">Clinical Partnership</div>
            <h2>
              Independent by structure.
              <br />
              Physiotherapy-led by design.
            </h2>
          </div>
          <p>{clinicalPartnership.body}</p>
        </div>
        <div className="tiles three">
          {governanceTiles.map((tile) => (
            <div key={tile.title}>
              <h3>{tile.title}</h3>
              <p>{tile.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Partner With Us"
        title="Let’s build a healthier workforce together."
        body="Book a 30-minute corporate consultation and we’ll help you map the risks, the quick wins and the programme that fits your team."
      />
    </PageTransition>
  );
}
