import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        display: "grid",
        minHeight: "100dvh",
        placeItems: "center",
        padding: "2rem",
        background: "#f6f2e9",
        color: "#12211c",
        fontFamily: "var(--font-manrope), system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: "32rem" }}>
        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#0f3d33",
          }}
        >
          404
        </p>
        <h1
          style={{
            margin: "0.5rem 0 1rem",
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontSize: "2.5rem",
            lineHeight: 1.05,
          }}
        >
          That page has moved — or never existed.
        </h1>
        <p style={{ lineHeight: 1.6, color: "#55645d" }}>
          Start from the home page, or book a 30-minute corporate consultation.
        </p>
        <p
          style={{
            display: "flex",
            gap: "1.25rem",
            marginTop: "1.5rem",
            fontWeight: 700,
          }}
        >
          <Link href="/" style={{ color: "#0f3d33" }}>
            Back to home
          </Link>
          <Link href="/consultation" style={{ color: "#0f3d33" }}>
            Book a consultation
          </Link>
        </p>
      </div>
    </main>
  );
}
