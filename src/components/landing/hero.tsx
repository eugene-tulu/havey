import { HeroHalo } from "./hero-halo";
import { MagneticLink } from "./magnetic-link";

export function Hero() {
  return (
    <section className="hero">
      <div className="grid"></div>
      <div className="circle"></div>
      <div className="arc"></div>
      <img className="arms" src="/images/stretching-man.webp" alt="" />
      <div className="box"></div>
      <img
        className="lady"
        src="/images/woman-hero.webp"
        alt="Smiling worker with glasses"
      />
      <div className="copy">
        <h1>
          Healthy
          <br />
          people.
          <br />
          <em>Better work.</em>
        </h1>
        <p className="sub">
          Workplace ergonomics and MSK health
          <br />
          for Kenyan and East African employers.
        </p>
        <div className="bar">
          Preventing Workplace Pain.
          <br />
          Improving Workforce Performance.
        </div>
        <MagneticLink href="/consultation">
          Book a Corporate Consultation →
        </MagneticLink>
      </div>
      <HeroHalo />
    </section>
  );
}
