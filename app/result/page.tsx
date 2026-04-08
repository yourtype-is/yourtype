"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useRef } from "react";
import { personalities } from "@/lib/personalities";

function ResultContent() {
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type")?.toUpperCase() ?? "INFJ";
  const personality = personalities[rawType] ?? personalities["INFJ"];

  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/result?type=${personality.type}`
      : `/result?type=${personality.type}`;

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setEmailLoading(true);
    setEmailError("");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, type: personality.type }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send");
      }
      setEmailSent(true);
    } catch (err: unknown) {
      setEmailError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setEmailLoading(false);
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleDownloadPDF() {
    // Dynamic import to avoid SSR issues
    const { default: jsPDF } = await import("jspdf");

    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const w = 210;
    const accent = personality.accent;

    // Helper to hex to RGB
    function hexToRgb(hex: string) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return [r, g, b] as [number, number, number];
    }

    // Dark background
    doc.setFillColor(9, 9, 9);
    doc.rect(0, 0, 210, 297, "F");

    // Accent top bar
    const [r, g, b] = hexToRgb(accent);
    doc.setFillColor(r, g, b);
    doc.rect(0, 0, 210, 3, "F");

    // yourtype header
    doc.setTextColor(200, 169, 110);
    doc.setFontSize(11);
    doc.setFont("times", "italic");
    doc.text("yourtype", 20, 18);

    // Type letters
    doc.setTextColor(r, g, b);
    doc.setFontSize(52);
    doc.setFont("times", "bold");
    doc.text(personality.type, 20, 55);

    // Name
    doc.setTextColor(240, 235, 227);
    doc.setFontSize(20);
    doc.setFont("times", "normal");
    doc.text(personality.name, 20, 68);

    // Tagline
    doc.setTextColor(150, 140, 130);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(personality.tagline, 20, 78);

    // Divider
    doc.setDrawColor(50, 46, 42);
    doc.line(20, 85, w - 20, 85);

    // Description
    doc.setTextColor(220, 215, 207);
    doc.setFontSize(10);
    const descLines = doc.splitTextToSize(personality.description, w - 40);
    doc.text(descLines, 20, 95);

    const afterDesc = 95 + descLines.length * 5.5 + 10;

    // Strengths
    doc.setTextColor(r, g, b);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("STRENGTHS", 20, afterDesc);

    doc.setTextColor(220, 215, 207);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    personality.strengths.forEach((s, i) => {
      doc.text(`· ${s}`, 20, afterDesc + 8 + i * 7);
    });

    const afterStrengths = afterDesc + 8 + personality.strengths.length * 7 + 8;

    // Challenges
    doc.setTextColor(150, 140, 130);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("CHALLENGES", 20, afterStrengths);

    doc.setTextColor(200, 195, 187);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    personality.challenges.forEach((c, i) => {
      doc.text(`· ${c}`, 20, afterStrengths + 8 + i * 7);
    });

    const afterChallenges = afterStrengths + 8 + personality.challenges.length * 7 + 12;

    // Famous
    doc.setTextColor(150, 140, 130);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("NOTABLE " + personality.type + "s", 20, afterChallenges);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(200, 195, 187);
    doc.text(personality.famous.join("  ·  "), 20, afterChallenges + 8);

    // Footer
    doc.setTextColor(60, 56, 52);
    doc.setFontSize(8);
    doc.text("yourtype.app  ·  discover your personality", 20, 285);

    doc.save(`yourtype-${personality.type}.pdf`);
  }

  return (
    <main
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "1.1rem",
            color: "var(--text)",
            textDecoration: "none",
          }}
        >
          yourtype
        </a>
        <a
          href="/test"
          style={{
            fontSize: "0.75rem",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Retake
        </a>
      </div>

      {/* Result card */}
      <div
        ref={resultRef}
        className="animate-fade-up"
        style={{
          maxWidth: "680px",
          width: "100%",
          margin: "0 auto",
          padding: "4rem 1.5rem 3rem",
          flex: 1,
        }}
      >
        {/* Type + accent */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: "1.25rem",
              marginBottom: "0.75rem",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(3.5rem, 12vw, 6rem)",
                fontWeight: 400,
                lineHeight: 1,
                color: personality.accent,
                letterSpacing: "0.04em",
              }}
            >
              {personality.type}
            </span>
            <div style={{ paddingBottom: "0.5rem" }}>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1rem, 3vw, 1.35rem)",
                  color: "var(--text)",
                  fontWeight: 400,
                  marginBottom: "0.2rem",
                }}
              >
                {personality.name}
              </p>
              <p
                style={{
                  fontSize: "0.78rem",
                  color: personality.accent,
                  opacity: 0.7,
                  letterSpacing: "0.06em",
                  fontStyle: "italic",
                }}
              >
                {personality.tagline}
              </p>
            </div>
          </div>

          <div
            style={{
              height: "1px",
              background: `linear-gradient(to right, ${personality.accent}40, transparent)`,
              marginBottom: "2rem",
            }}
          />

          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "rgba(240,235,227,0.8)",
              fontWeight: 300,
              maxWidth: "560px",
            }}
          >
            {personality.description}
          </p>
        </div>

        {/* Strengths / Challenges */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.68rem",
                color: personality.accent,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                opacity: 0.8,
              }}
            >
              Strengths
            </p>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {personality.strengths.map((s) => (
                <li
                  key={s}
                  style={{
                    fontSize: "0.88rem",
                    color: "rgba(240,235,227,0.7)",
                    fontWeight: 300,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                  }}
                >
                  <span style={{ color: personality.accent, opacity: 0.5, flexShrink: 0 }}>·</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              style={{
                fontSize: "0.68rem",
                color: "var(--muted)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                opacity: 0.8,
              }}
            >
              Challenges
            </p>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {personality.challenges.map((c) => (
                <li
                  key={c}
                  style={{
                    fontSize: "0.88rem",
                    color: "rgba(240,235,227,0.45)",
                    fontWeight: 300,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                  }}
                >
                  <span style={{ color: "var(--muted)", opacity: 0.5, flexShrink: 0 }}>·</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Famous */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
            marginBottom: "3rem",
          }}
        >
          <p
            style={{
              fontSize: "0.68rem",
              color: "var(--muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Notable {personality.type}s
          </p>
          <p style={{ fontSize: "0.88rem", color: "rgba(240,235,227,0.5)", fontWeight: 300 }}>
            {personality.famous.join(" · ")}
          </p>
        </div>

        {/* Email section */}
        <div
          style={{
            border: "1px solid var(--border)",
            padding: "2rem",
            marginBottom: "2rem",
          }}
        >
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text)",
              marginBottom: "0.4rem",
              fontWeight: 400,
            }}
          >
            Get your report via email
          </p>
          <p
            style={{
              fontSize: "0.78rem",
              color: "var(--muted)",
              marginBottom: "1.5rem",
              fontWeight: 300,
            }}
          >
            We'll send your full {personality.type} personality report to your inbox.
          </p>

          {emailSent ? (
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--gold)",
                letterSpacing: "0.04em",
              }}
            >
              Sent. Check your inbox.
            </p>
          ) : (
            <form
              onSubmit={handleEmailSubmit}
              style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{
                  flex: 1,
                  minWidth: "200px",
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  padding: "0.75rem 1rem",
                  fontSize: "0.85rem",
                  fontFamily: "inherit",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={emailLoading}
                style={{
                  background: "transparent",
                  border: `1px solid ${personality.accent}`,
                  color: personality.accent,
                  padding: "0.75rem 1.5rem",
                  fontSize: "0.8rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  opacity: emailLoading ? 0.6 : 1,
                  transition: "opacity 0.2s",
                  flexShrink: 0,
                }}
              >
                {emailLoading ? "Sending…" : "Send report"}
              </button>
            </form>
          )}

          {emailError && (
            <p
              style={{
                fontSize: "0.78rem",
                color: "#EF5350",
                marginTop: "0.75rem",
              }}
            >
              {emailError}
            </p>
          )}
        </div>

        {/* Share / PDF actions */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
          }}
        >
          <ActionButton onClick={handleCopyLink} label={copied ? "Copied!" : "Copy link"} />
          <ActionButton onClick={handleDownloadPDF} label="Download PDF" />
          <ActionButton
            onClick={() => (window.location.href = "/test")}
            label="Retake test"
            muted
          />
        </div>
      </div>
    </main>
  );
}

function ActionButton({
  onClick,
  label,
  muted = false,
}: {
  onClick: () => void;
  label: string;
  muted?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "transparent",
        border: `1px solid ${
          hovered
            ? muted
              ? "rgba(240,235,227,0.2)"
              : "rgba(240,235,227,0.3)"
            : "var(--border)"
        }`,
        color: hovered
          ? muted
            ? "rgba(240,235,227,0.5)"
            : "var(--text)"
          : muted
          ? "rgba(240,235,227,0.25)"
          : "var(--muted)",
        padding: "0.65rem 1.25rem",
        fontSize: "0.78rem",
        letterSpacing: "0.07em",
        textTransform: "uppercase",
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.18s ease",
        borderRadius: "1px",
      }}
    >
      {label}
    </button>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--muted)",
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
          }}
        >
          Loading…
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
