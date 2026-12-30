import { CostCalculator } from "./cost-calculator";
import { MagneticLink } from "./magnetic-link";

export function CostOfInaction() {
  return (
    <section className="sec cost-of-inaction">
      <div className="head">
        <div>
          <div className="eye">The math on inaction</div>
          <h2>
            The cost of doing
            <br />
            nothing.
          </h2>
        </div>
        <p>
          A simple estimate for your leadership conversation. Use your own
          figures — then compare them with the cost of acting.
        </p>
      </div>
      <div className="cost-layout">
        <CostCalculator />
        <div className="panel panel-dark cost-pitch">
          <div className="eye">The Havey alternative</div>
          <h3>Start with a baseline.</h3>
          <p>
            Programmes from KSh 40,000 a month. For a 100-person workforce that
            is about KSh 400 per employee, per month — for screening, an
            ergonomics action plan and a report your leadership can read.
          </p>
          <MagneticLink href="/consultation">
            Book a Corporate Consultation →
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
