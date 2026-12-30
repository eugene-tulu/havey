"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ZoomShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const applyZoom = () => {
      const width = document.documentElement.clientWidth;
      node.style.zoom = window.innerWidth > 700 ? String(width / 1024) : "1";
    };

    applyZoom();
    window.addEventListener("resize", applyZoom);
    return () => window.removeEventListener("resize", applyZoom);
  }, []);

  return (
    <main ref={ref} className="zoom-shell">
      {children}
    </main>
  );
}
