"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { industries, type Industry } from "@/content/industries";
import { useSectionProgress } from "./use-section-progress";

const TINTS = [
  "#fbfaf5",
  "#e9ede6",
  "#f3e4d5",
  "#fbfaf5",
  "#f2e6d6",
  "#e9ede6",
  "#f6e8da",
  "#dfe8dc",
];

function StackContent({ industry }: { industry: Industry }) {
  return (
    <>
      <div
        className={`stack-media${industry.image ? "" : " stack-media-text"}`}
      >
        {industry.image ? (
          <img src={industry.image} alt={industry.imageAlt ?? ""} />
        ) : (
          <span className="stack-big-num">{industry.index}</span>
        )}
      </div>
      <div className="stack-body">
        <div className="stack-meta">
          <span>{industry.index}</span>
          <span className="stack-cat">{industry.category}</span>
        </div>
        <h2>{industry.name}</h2>
        <p>{industry.description}</p>
        <p className="stack-focus">
          <strong>Programme focus:</strong> {industry.focus}
        </p>
      </div>
    </>
  );
}

function StackCard({
  industry,
  index,
  total,
  progress,
}: {
  industry: Industry;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const segment = 1 / total;
  const start = index * segment;
  const end = (index + 1) * segment;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const y = useTransform(
    progress,
    isFirst ? [0, end] : [start - segment, start, end],
    isFirst
      ? ["0%", isLast ? "0%" : "-5%"]
      : ["74%", "0%", isLast ? "0%" : "-5%"],
    { clamp: true },
  );
  const scale = useTransform(
    progress,
    isFirst ? [0, end] : [start - segment, start, end],
    isFirst ? [1, isLast ? 1 : 0.95] : [0.92, 1, isLast ? 1 : 0.95],
    { clamp: true },
  );
  const opacity = useTransform(
    progress,
    isFirst
      ? [0, end]
      : [start - segment, start - segment * 0.4, start, end],
    isFirst
      ? [1, isLast ? 1 : 0.55]
      : [0, 1, 1, isLast ? 1 : 0.55],
    { clamp: true },
  );
  const rotate = useTransform(progress, [start - segment, start], [2.5, 0], {
    clamp: true,
  });

  return (
    <motion.article
      className="stack-card"
      style={{
        backgroundColor: TINTS[index % TINTS.length],
        y,
        scale,
        opacity,
        rotate,
        zIndex: index + 1,
      }}
    >
      <StackContent industry={industry} />
    </motion.article>
  );
}

export function StackingIndustries() {
  const trackRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSectionProgress(trackRef, ".stack-stage");

  if (reduce) {
    return (
      <section ref={trackRef} className="sec">
        <div className="stack-fallback">
          {industries.map((industry, index) => (
            <article
              key={industry.id}
              className="stack-fallback-card"
              style={{ backgroundColor: TINTS[index % TINTS.length] }}
            >
              <StackContent industry={industry} />
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="stack-track"
      style={{ height: `calc(${industries.length} * 300px + 560px)` }}
      aria-label="Industries we serve"
    >
      <div className="stack-stage">
        {industries.map((industry, index) => (
          <StackCard
            key={industry.id}
            industry={industry}
            index={index}
            total={industries.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
