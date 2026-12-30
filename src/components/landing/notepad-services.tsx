"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { services, type Service } from "@/content/services";
import { useSectionProgress } from "./use-section-progress";

type Palette = { bg: string; fg: string; muted: string; accent: string };

const PALETTES: Palette[] = [
  { bg: "#0f3d33", fg: "#f4f0ea", muted: "#b9c9c1", accent: "#e8622c" },
  { bg: "#f1e4d4", fg: "#14231c", muted: "#5b665f", accent: "#0f3d33" },
  { bg: "#e8622c", fg: "#14231c", muted: "rgba(20,35,28,.8)", accent: "#0f3d33" },
  { bg: "#dfe8dc", fg: "#14231c", muted: "#55645d", accent: "#0f3d33" },
  { bg: "#12211b", fg: "#f4f0ea", muted: "#b9c9c1", accent: "#e8622c" },
];

function PageContent({
  service,
  index,
  total,
  palette,
}: {
  service: Service;
  index: number;
  total: number;
  palette: Palette;
}) {
  return (
    <>
      <div className="notepad-meta">
        <span className="notepad-index">
          {String(index + 1).padStart(2, "0")}{" "}
          <em>/ {String(total).padStart(2, "0")}</em>
        </span>
        <span className="notepad-tag" style={{ color: palette.accent }}>
          {service.tag}
        </span>
      </div>
      <div className="notepad-body">
        <div className="notepad-copy">
          <span className="notepad-symbol" aria-hidden="true">
            <img src={service.icon} alt="" />
          </span>
          <h2>{service.heading}</h2>
          <p style={{ color: palette.muted }}>{service.summary}</p>
          <div className="notepad-chips">
            {service.chips.map((chip) => (
              <span key={chip} className="notepad-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <ul className="notepad-list">
          {service.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

function NotepadPage({
  service,
  index,
  total,
  progress,
}: {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const palette = PALETTES[index % PALETTES.length];
  const isLast = index === total - 1;
  const flipStart = index / total + (1 / total) * 0.12;
  const flipEnd = (index + 1) / total;

  const flip = useTransform(progress, [flipStart, flipEnd], [0, 1], {
    clamp: true,
  });
  const rotateX = useTransform(flip, [0, 1], [0, -102]);
  const opacity = useTransform(flip, [0, 0.72, 1], [1, 1, 0]);

  return (
    <motion.article
      className="notepad-page"
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        zIndex: total - index,
        rotateX: isLast ? 0 : rotateX,
        opacity: isLast ? 1 : opacity,
        transformPerspective: 1400,
      }}
    >
      <PageContent
        service={service}
        index={index}
        total={total}
        palette={palette}
      />
    </motion.article>
  );
}

export function NotepadServices() {
  const trackRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSectionProgress(trackRef, ".notepad-sticky");
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      services.length - 1,
      Math.max(0, Math.floor(value * services.length)),
    );
    setActive((previous) => (previous === next ? previous : next));
  });

  if (reduce) {
    return (
      <section ref={trackRef} className="sec">
        <div className="notepad-fallback">
          {services.map((service, index) => {
            const palette = PALETTES[index % PALETTES.length];
            return (
              <article
                key={service.id}
                className="notepad-fallback-card"
                style={{ backgroundColor: palette.bg, color: palette.fg }}
              >
                <PageContent
                  service={service}
                  index={index}
                  total={services.length}
                  palette={palette}
                />
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="notepad-track"
      style={{ height: `calc(${services.length} * 300px + 560px)` }}
      aria-label="Our services"
    >
      <div className="notepad-sticky">
        <div className="notepad-shell">
          <div className="notepad-rings" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          {services.map((service, index) => (
            <NotepadPage
              key={service.id}
              service={service}
              index={index}
              total={services.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
        <div className="notepad-counter" aria-hidden="true">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <i>/ {String(services.length).padStart(2, "0")}</i>
        </div>
      </div>
    </section>
  );
}
