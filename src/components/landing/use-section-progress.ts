"use client";

import { useEffect, type RefObject } from "react";
import { useMotionValue, type MotionValue } from "motion/react";

/**
 * Progress (0 → 1) across the pinned scroll distance of a sticky section.
 * Measured from getBoundingClientRect so it stays correct under the
 * 1024-design CSS zoom (which makes motion's own useScroll offsets drift).
 */
export function useSectionProgress(
  ref: RefObject<HTMLElement | null>,
  stageSelector: string,
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const stage = el.querySelector<HTMLElement>(stageSelector);
      if (!stage) return;

      const rect = el.getBoundingClientRect();
      const stageHeight = stage.getBoundingClientRect().height;
      const stickyTop =
        parseFloat(window.getComputedStyle(stage).top) || 0;
      const distance = Math.max(
        1,
        rect.height - stageHeight - stickyTop,
      );
      const value = Math.min(
        1,
        Math.max(0, (stickyTop - rect.top) / distance),
      );
      progress.set(value);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress, ref, stageSelector]);

  return progress;
}
