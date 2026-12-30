import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://havey.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Havey Rehab Excellence Centre — Healthy Workplaces. Stronger Workforces.",
    template: "%s · Havey Workplace Health",
  },
  description:
    "Havey partners with Kenyan employers to find workplace ergonomic risks, reduce musculoskeletal pain and absence, and build healthier, more productive teams — with documented, audit-ready results.",
  keywords: [
    "workplace ergonomics Kenya",
    "ergonomics consultancy Nairobi",
    "workplace musculoskeletal health",
    "occupational health Kenya",
    "OSH Act 2007",
    "corporate wellness Kenya",
  ],
  openGraph: {
    type: "website",
    siteName: "Havey Rehab Excellence Centre",
    title: "Havey — Healthy Workplaces. Stronger Workforces.",
    description:
      "Workplace ergonomics and musculoskeletal health programmes for Kenyan and East African employers.",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Havey — Healthy Workplaces. Stronger Workforces.",
    description:
      "Workplace ergonomics and musculoskeletal health programmes for Kenyan and East African employers.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2e9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable}`}
    >
      <body className="min-h-dvh bg-paper font-sans text-ink">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
