import Link from "next/link";

export function Commitment() {
  return (
    <section className="commit">
      <img
        src="/images/city-banner.webp"
        alt="Person with arms outstretched over the Nairobi skyline"
      />
      <div className="left">
        <div className="eye">Our Commitment</div>
        <h2>
          Healthier employees.
          <br />
          A stronger organisation.
        </h2>
      </div>
      <div className="mid">
        Let’s build a healthier workforce together.
        <Link
          className="btn"
          href="/consultation"
          transitionTypes={["nav-forward"]}
        >
          Contact Us →
        </Link>
      </div>
    </section>
  );
}
