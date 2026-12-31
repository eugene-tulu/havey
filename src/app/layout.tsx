import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haveyrehab.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Havey Rehab Excellence Centre — Healthy people. Better work.",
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
    title: "Havey — Healthy people. Better work.",
    description:
      "Workplace ergonomics and musculoskeletal health programmes for Kenyan and East African employers.",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Havey — Healthy people. Better work.",
    description:
      "Workplace ergonomics and musculoskeletal health programmes for Kenyan and East African employers.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0ea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable}`}
    >
      <body>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        {children}
      </body>
    </html>
  );
}
