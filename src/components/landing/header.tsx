"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav } from "@/content/site";
import { MagneticLink } from "./magnetic-link";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header style={{ viewTransitionName: "site-header" }}>
      <Link
        href="/"
        className="logo"
        transitionTypes={["nav-back"]}
        aria-label="Havey — home"
      >
        <img
          className="logo-mark"
          src="/brand/havey-monogram.webp"
          alt=""
          width={36}
          height={36}
        />
        <img
          className="logo-text"
          src="/brand/havey-wordmark-text.webp"
          alt=""
          width={136}
          height={38}
        />
      </Link>

      <nav aria-label="Primary">
        {primaryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            transitionTypes={["nav-forward"]}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <div className="header-cta">
        <MagneticLink href="/consultation">
          Book a Corporate Consultation →
        </MagneticLink>
      </div>

      <div id="mobile-nav" className="mobile-nav" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              transitionTypes={["nav-forward"]}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/consultation"
          className="btn"
          transitionTypes={["nav-forward"]}
          onClick={() => setOpen(false)}
        >
          Book a Corporate Consultation →
        </Link>
      </div>
    </header>
  );
}
