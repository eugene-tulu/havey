import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaBand } from "@/components/landing/cta-band";
import { NotepadServices } from "@/components/landing/notepad-services";
import { PageHead } from "@/components/landing/page-head";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/faq";
import {
  breadcrumbSchema,
  faqSchema,
  pageMetadata,
  servicesSchema,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Workplace ergonomics assessment, musculoskeletal health programmes, rehabilitation and return-to-work support, training and workplace health reporting for Kenyan employers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <JsonLd data={servicesSchema} />
      <JsonLd data={faqSchema} />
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

      <NotepadServices />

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
