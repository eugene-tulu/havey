import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main id="main" className="relative overflow-hidden">
      <header className="relative z-20">
        <div className="wrap flex h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Havey Rehab Excellence Centre — home"
          >
            <span className="grid size-[42px] place-items-center rounded-[13px] bg-pine font-heading text-2xl leading-none text-paper">
              H
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[1.62rem] font-semibold tracking-[-0.02em]">
                Havey
              </span>
              <span className="mt-1 text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-ink-muted">
                Rehab Excellence Centre
              </span>
            </span>
          </Link>
          <span className="rounded-full border border-line px-4 py-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
            Foundation preview
          </span>
        </div>
      </header>

      <section className="relative border-t border-line pt-10 md:pt-14">
        <div className="wrap relative z-10 grid gap-10 pb-16 md:min-h-[68vh] md:grid-cols-12 md:items-end">
          <div className="md:col-span-7 md:pb-10">
            <h1 className="font-heading text-[clamp(3.2rem,7.4vw,7rem)] leading-[0.9] tracking-[-0.035em] text-ink">
              Healthy
              <br />
              people.
              <br />
              <em className="italic">Better work.</em>
            </h1>
            <p className="mt-6 max-w-[34ch] text-lg leading-relaxed font-medium text-ink">
              Corporate Ergonomics &amp; Occupational Musculoskeletal Health
              Solutions.
            </p>
            <div className="mt-5 flex items-start gap-3.5">
              <span
                className="mt-1 block h-11 w-1 rounded-[1px] bg-ember"
                aria-hidden
              />
              <p className="text-sm leading-relaxed font-bold text-ink">
                Preventing Workplace Pain.
                <br />
                Improving Workforce Performance.
              </p>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block"
          aria-hidden
        >
          <div className="absolute top-[10%] right-[8%] aspect-square w-[70%] rounded-full bg-sage-soft" />
          <Image
            src="/images/lady-hero.webp"
            alt=""
            width={864}
            height={717}
            priority
            className="absolute right-0 bottom-0 h-full w-auto max-w-none object-contain"
          />
        </div>
      </section>

      <footer className="relative z-10 border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-ink-muted">
          <span>
            © 2026 Havey Rehab Excellence Centre · Workplace Health is Business
            Health.
          </span>
          <span>Official build · Next.js · Motion · Tailwind CSS</span>
        </div>
      </footer>
    </main>
  );
}
