"use client";

import { useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export function HeroHalo() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const zone = event.currentTarget;
    const rect = zone.getBoundingClientRect();
    const main = zone.closest("main") as HTMLElement | null;
    const zoom = main ? parseFloat(main.style.zoom || "1") || 1 : 1;
    x.set((event.clientX - rect.left) / zoom);
    y.set((event.clientY - rect.top) / zoom);
  }

  return (
    <div
      aria-hidden="true"
      className="hero-halo-zone"
      onPointerMove={move}
      onPointerEnter={(event) => {
        move(event);
        setActive(true);
      }}
      onPointerLeave={() => setActive(false)}
    >
      <motion.div
        className="hero-halo"
        style={{ x: springX, y: springY }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{
          opacity: active && !reduce ? 1 : 0,
          scale: active ? 1 : 0.92,
        }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      />
    </div>
  );
}
