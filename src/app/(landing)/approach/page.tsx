import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { PageHead } from "@/components/landing/page-head";
import { approachStages } from "@/content/approach";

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

      <section className="sec">
        <div className="stage-grid">
          {approachStages.map((stage) => (
            <article key={stage.id} id={stage.id} className="stage-card">
              <div className="stage-top">
                <span className="stage-num">{stage.index}</span>
                <span className="stage-label">{stage.name}</span>
                <img src={stage.icon} alt="" />
              </div>
              <h2>{stage.detailTitle}</h2>
              <p>{stage.body}</p>
              <ul>
                {stage.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to start the cycle?"
        title="Start with a 30-minute consultation."
        body="We’ll scope your workforce, sites and priorities — and show you what the first assessment would cover."
      />
    </PageTransition>
  );
}
