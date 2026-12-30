"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/magnetic";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  wrapClassName?: string;
  transitionType?: "forward" | "back";
};

export function MagneticLink({
  href,
  children,
  className = "btn",
  wrapClassName = "magnetic",
  transitionType = "forward",
}: MagneticLinkProps) {
  return (
    <Magnetic className={wrapClassName}>
      <Link
        href={href}
        className={className}
        transitionTypes={
          transitionType === "forward" ? ["nav-forward"] : ["nav-back"]
        }
      >
        {children}
      </Link>
    </Magnetic>
  );
}
