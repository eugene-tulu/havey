import Link from "next/link";
import { footerNav } from "@/content/site";

export function Footer() {
  return (
    <footer>
      <Link
        href="/"
        className="logo"
        transitionTypes={["nav-back"]}
        aria-label="Havey — home"
      >
        <b>H</b>
        <div>
          <strong>Havey</strong>
          <small>REHAB EXCELLENCE CENTRE</small>
        </div>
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
        <a href="#" aria-label="LinkedIn">
          in
        </a>
        <a href="#" aria-label="YouTube">
          ▶
        </a>
        <span>Nairobi, Kenya</span>
      </div>
    </footer>
  );
}
