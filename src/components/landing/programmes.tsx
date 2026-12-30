import Link from "next/link";

export function Programmes({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;

  return (
    <section className="row programmes" id="programmes">
      <div className="intro">
        <div className="eye">Our Programmes</div>
        <Heading>
          Workplace health,
          <br />
          structured around
          <br />
          your organisation.
        </Heading>
        <p>
          Flexible programmes for organisations
          <br />
          of every size.
        </p>
      </div>
      <div className="cards">
        <div className="card">
          <span>01 / Essential</span>
          <h3>KSh 40,000</h3>
          <b>Monthly · Small organisations</b>
          <p>Structured workplace health foundations.</p>
          <ul>
            <li>Workplace ergonomics assessment (agreed scope)</li>
            <li>Basic MSK screening</li>
            <li>1-hour MSK education for up to 20 employees</li>
            <li>Workplace recommendations</li>
            <li>Monthly programme report</li>
            <li>MSK prevalence survey</li>
            <li>Financial impact assessment</li>
          </ul>
          <Link
            className="card-cta"
            href="/consultation?plan=essential"
            aria-label="Choose 01 / Essential"
            transitionTypes={["nav-forward"]}
          >
            →
          </Link>
        </div>

        <div className="card dark">
          <em>Recommended</em>
          <span>02 / Premium</span>
          <h3>KSh 80,000</h3>
          <b>Monthly · Ongoing interventions</b>
          <p>Comprehensive employee health support.</p>
          <ul>
            <li>Monthly MSK education</li>
            <li>Expanded ergonomic assessments</li>
            <li>Employee MSK screening and profiling</li>
            <li>One wellness day a year</li>
            <li>On-site treatment for up to 15 employees</li>
            <li>Referrals and injury prevention</li>
            <li>Workplace modification advice</li>
            <li>Annual organisational reports and audits</li>
          </ul>
          <Link
            className="card-cta"
            href="/consultation?plan=premium"
            aria-label="Choose 02 / Premium"
            transitionTypes={["nav-forward"]}
          >
            →
          </Link>
        </div>

        <div className="card">
          <span>03 / Enterprise</span>
          <h3>From KSh 800,000</h3>
          <b>Yearly · Large organisations</b>
          <p>Integrated organisational health management.</p>
          <ul>
            <li>Ongoing MSK education and virtual follow-ups</li>
            <li>Quarterly reports and audits</li>
            <li>Full-day wellness workshops</li>
            <li>Wellness day quarterly or twice a year</li>
            <li>On-site physiotherapy for up to 25 employees weekly</li>
            <li>Rehabilitation coordination</li>
            <li>Department recommendations and reviews</li>
            <li>Annual health strategy</li>
          </ul>
          <Link
            className="card-cta"
            href="/consultation?plan=enterprise"
            aria-label="Choose 03 / Enterprise"
            transitionTypes={["nav-forward"]}
          >
            →
          </Link>
        </div>
      </div>
    </section>
  );
}
