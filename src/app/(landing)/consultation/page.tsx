import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTransition } from "@/components/motion/page-transition";
import { ConsultationForm } from "@/components/landing/consultation-form";
import { CostCalculator } from "@/components/landing/cost-calculator";
import { PageHead } from "@/components/landing/page-head";
import { JsonLd } from "@/components/seo/json-ld";
import { nextSteps } from "@/content/consultation";
import { site } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a Corporate Consultation",
  description:
    "Book a 30-minute corporate consultation with Havey Rehab Excellence Centre. We reply within one working day with a clear view of the risks, the quick wins and the programme that fits your team.",
  path: "/consultation",
});

const planNames: Record<string, string> = {
  essential: "Essential",
  premium: "Premium",
  enterprise: "Enterprise",
};

type ConsultationPageProps = {
  searchParams: Promise<{ plan?: string | string[] }>;
};

async function PlannedConsultationForm({
  searchParams,
}: Pick<ConsultationPageProps, "searchParams">) {
  const params = await searchParams;
  const planKey =
    typeof params.plan === "string" ? params.plan.toLowerCase() : "";
  return <ConsultationForm initialPlan={planNames[planKey]} />;
}

export default function ConsultationPage({
  searchParams,
}: ConsultationPageProps) {
  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Book a Corporate Consultation", path: "/consultation" },
        ])}
      />
      <PageHead
        eyebrow="Consultations"
        title={
          <>
            Book a corporate
            <br />
            consultation.
          </>
        }
        lede="Tell us about your team and what you want to change. We’ll respond within one working day."
      />

      <section className="sec">
        <div className="consult-grid">
          <Suspense fallback={<ConsultationForm />}>
            <PlannedConsultationForm searchParams={searchParams} />
          </Suspense>

          <aside className="consult-aside">
            <CostCalculator />

            <div className="panel">
              <div className="eye">What Happens Next</div>
              <ol className="next-steps">
                {nextSteps.map((step) => (
                  <li key={step.index}>
                    <span className="step-num">{step.index}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel panel-dark">
              <div className="eye">Prefer to talk?</div>
              <p>
                Call or WhatsApp{" "}
                <a href={site.phoneHref}>{site.phone}</a>
                <br />
                or email <a href={site.emailHref}>{site.email}</a>
              </p>
              <p className="panel-dark-note">
                {site.location}. Aligned with the Kenya Data Protection Act
                2019.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
