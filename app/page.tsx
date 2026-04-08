"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(200,169,110,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="animate-fade-up"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3rem",
          textAlign: "center",
          maxWidth: "480px",
          width: "100%",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.8rem, 8vw, 4.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              lineHeight: 1,
            }}
          >
            yourtype
          </span>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--muted)",
              fontWeight: 300,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            12 questions &nbsp;·&nbsp; 4 minutes &nbsp;·&nbsp; your personality
          </p>
        </div>

        {/* Start button */}
        <Link href="/test">
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(240, 235, 227, 0.18)",
              color: "var(--text)",
              padding: "1rem 3rem",
              fontSize: "0.95rem",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.25s ease",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--gold)";
              el.style.color = "var(--gold)";
              el.style.letterSpacing = "0.12em";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(240, 235, 227, 0.18)";
              el.style.color = "var(--text)";
              el.style.letterSpacing = "0.08em";
            }}
          >
            Start test
          </button>
        </Link>

        {/* Footer note */}
        <p
          style={{
            fontSize: "0.78rem",
            color: "rgba(240, 235, 227, 0.2)",
            letterSpacing: "0.04em",
          }}
        >
          Free &nbsp;·&nbsp; No account needed
        </p>
      </div>
    </main>
  );
}
