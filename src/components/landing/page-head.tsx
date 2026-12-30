import type { ReactNode } from "react";

type PageHeadProps = {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
};

export function PageHead({ eyebrow, title, lede }: PageHeadProps) {
  return (
    <section className="sec page-head">
      <div className="eye">{eyebrow}</div>
      <div className="head">
        <div>
          <h1>{title}</h1>
        </div>
        <p>{lede}</p>
      </div>
    </section>
  );
}
