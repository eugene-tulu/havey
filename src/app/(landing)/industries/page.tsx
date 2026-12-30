import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { PageHead } from "@/components/landing/page-head";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Workplace ergonomics and musculoskeletal health programmes shaped around how your people work — banking, IT and BPO, healthcare, manufacturing, logistics, education, hospitality and construction.",
};

export default function IndustriesPage() {
  return (
    <PageTransition>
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

      <section className="sec">
        <div className="industry-grid">
          {industries.map((industry) => (
            <article
              key={industry.id}
              id={industry.id}
              className="industry-card"
            >
              {industry.image ? (
                <div className="media">
                  <img src={industry.image} alt={industry.imageAlt ?? ""} />
                </div>
              ) : (
                <div className="media media-text">
                  <span className="num">{industry.index}</span>
                </div>
              )}
              <div className="body">
                <div className="meta">
                  <span>{industry.index}</span>
                  <span className="cat">{industry.category}</span>
                </div>
                <h2>{industry.name}</h2>
                <p>{industry.description}</p>
                <p className="focus">
                  <strong>Programme focus:</strong> {industry.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Don’t see your sector?"
        title="If your people sit, stand, lift or repeat — we can help."
        body="Tell us what your team does and we’ll tell you where the risk sits."
        ctaLabel="Talk to us"
      />
    </PageTransition>
  );
}
