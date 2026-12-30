import type { ReactNode } from "react";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { ZoomShell } from "@/components/landing/zoom-shell";
import "./landing.css";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <ZoomShell>
      <Header />
      {children}
      <Footer />
    </ZoomShell>
  );
}
