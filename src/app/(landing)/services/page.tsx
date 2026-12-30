import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { PageHead } from "@/components/landing/page-head";
import { faqs } from "@/content/faq";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Workplace ergonomics assessment, musculoskeletal health programmes, rehabilitation and return-to-work support, training and workplace health reporting for Kenyan employers.",
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHead
        eyebrow="Our Services"
        title={
          <>
            From risk to
            <br />
            recovery.
          </>
        }
        lede="Take one service or combine them into a programme. Every engagement is shaped around your people, your sites and your priorities."
      />

      <section className="sec">
        <div className="service-list">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="service-detail"
            >
              <div>
                <div className="tag">
                  {String(index + 1).padStart(2, "0")} · {service.tag}
                </div>
                <img src={service.icon} alt="" />
                <h2>{service.heading}</h2>
              </div>
              <div>
                <p className="lead">{service.summary}</p>
                <ul>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="chips">
                  {service.chips.map((chip) => (
                    <span key={chip} className="chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="head">
          <div>
            <div className="eye">Common Questions</div>
            <h2>Before you book.</h2>
          </div>
          <p>
            Straight answers to the questions HR and OSH teams ask us most.
          </p>
        </div>
        <div className="faq">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to start?"
        title="From risk to recovery — one programme."
        body="Book a 30-minute consultation and we’ll recommend the service, scope and programme that fit your team."
        ctaLabel="Book a corporate consultation"
      />
    </PageTransition>
  );
}
