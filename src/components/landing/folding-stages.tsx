"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { approachStages } from "@/content/approach";

export function FoldingStages() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const rows = Array.from(
      document.querySelectorAll<HTMLElement>("[data-fold-id]"),
    );
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("data-fold-id");
          if (id) {
            setOpen((previous) =>
              previous[id] ? previous : { ...previous, [id]: true },
            );
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4, rootMargin: "0px 0px -8% 0px" },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sec fold-section" aria-label="The six stages">
      <div className="fold-list">
        {approachStages.map((stage) => {
          const isOpen = reduce ? true : Boolean(open[stage.id]);

          return (
            <article
              key={stage.id}
              id={stage.id}
              className={`fold-row${isOpen ? " is-open" : ""}`}
              data-fold-id={stage.id}
            >
              <button
                type="button"
                className="fold-head"
                aria-expanded={isOpen}
                aria-controls={`fold-${stage.id}`}
                onClick={() =>
                  setOpen((previous) => ({
                    ...previous,
                    [stage.id]: !previous[stage.id],
                  }))
                }
              >
                <span className="fold-num">{stage.index}</span>
                <span className="fold-titles">
                  <span className="fold-title">{stage.detailTitle}</span>
                  <span className="fold-short">{stage.short}</span>
                </span>
                <span className="fold-sign" aria-hidden="true" />
              </button>

              <div className="fold-body" id={`fold-${stage.id}`}>
                <div className="fold-inner">
                  <div className="fold-content">
                    <img src={stage.icon} alt="" />
                    <div>
                      <p>{stage.body}</p>
                      <ul>
                        {stage.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
