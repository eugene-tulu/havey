import type { ReactNode } from "react";
import { MagneticLink } from "./magnetic-link";

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  body: ReactNode;
  ctaLabel?: string;
  href?: string;
};

export function CtaBand({
  eyebrow = "Let's talk",
  title,
  body,
  ctaLabel = "Book a corporate consultation",
  href = "/consultation",
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div>
        <div className="eye">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      <div className="mid">
        <p>{body}</p>
        <MagneticLink href={href}>{ctaLabel} →</MagneticLink>
      </div>
    </section>
  );
}
