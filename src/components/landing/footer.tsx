import Link from "next/link";
import { footerNav, site } from "@/content/site";

export function Footer() {
  return (
    <footer>
      <Link
        href="/"
        className="logo"
        transitionTypes={["nav-back"]}
        aria-label="Havey — home"
      >
        <img
          className="logo-mark"
          src="/brand/havey-badge.webp"
          alt=""
          width={36}
          height={36}
        />
        <img
          className="logo-text"
          src="/brand/havey-wordmark-text-light.webp"
          alt=""
          width={136}
          height={38}
        />
      </Link>

      <nav aria-label="Footer">
        {footerNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            transitionTypes={["nav-forward"]}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="social">
        <a href={site.emailHref} aria-label={`Email ${site.email}`}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 6 10-6" />
          </svg>
        </a>
        <span>Nairobi, Kenya</span>
      </div>
    </footer>
  );
}
