"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/lib/questions";
import { calculateType } from "@/lib/calculate";
import type { Direction } from "@/lib/questions";

const dimensionLabel: Record<string, string> = {
  EI: "Energy",
  SN: "Perception",
  TF: "Judgment",
  JP: "Lifestyle",
};

// Track which option index was selected per question
type Selections = Record<number, number>; // questionId -> optionIndex

export default function TestPage() {
  const router = useRouter();
  // selectedIdx[questionId] = index of selected option
  const [selectedIdx, setSelectedIdx] = useState<Selections>({});
  const [submitting, setSubmitting] = useState(false);

  const answeredCount = Object.keys(selectedIdx).length;
  const total = questions.length;
  const allAnswered = answeredCount === total;
  const progress = (answeredCount / total) * 100;

  function handleSelect(questionId: number, optionIndex: number) {
    setSelectedIdx((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  function handleSubmit() {
    if (!allAnswered || submitting) return;
    setSubmitting(true);

    // Build answers: questionId -> direction
    const answers: Record<number, Direction> = {};
    questions.forEach((q) => {
      const idx = selectedIdx[q.id];
      if (idx !== undefined) {
        answers[q.id] = q.options[idx].direction;
      }
    });

    const type = calculateType(answers);
    router.push(`/result?type=${type}`);
  }

  return (
    <main style={{ minHeight: "100vh", paddingBottom: "8rem" }}>
      {/* Sticky header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "rgba(9,9,9,0.9)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "1.1rem",
            color: "var(--text)",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          yourtype
        </a>

        <div
          style={{
            flex: 1,
            height: "1px",
            background: "var(--border)",
            overflow: "hidden",
            borderRadius: "1px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "var(--gold)",
              transition: "width 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </div>

        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--muted)",
            letterSpacing: "0.05em",
            flexShrink: 0,
          }}
        >
          {answeredCount}/{total}
        </span>
      </div>

      {/* Question list */}
      <div
        style={{
          maxWidth: "620px",
          margin: "0 auto",
          padding: "4.5rem 1.5rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "5.5rem",
        }}
      >
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(idx * 0.05, 0.4)}s` }}
          >
            <p
              style={{
                fontSize: "0.68rem",
                color: "var(--gold)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "0.8rem",
                opacity: 0.65,
              }}
            >
              {dimensionLabel[q.dimension]}
            </p>

            <div
              style={{
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                marginBottom: "2rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "0.95rem",
                  color: "rgba(240,235,227,0.2)",
                  lineHeight: 1.7,
                  flexShrink: 0,
                  paddingTop: "0.1rem",
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1.2rem, 3.2vw, 1.5rem)",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: "var(--text)",
                  letterSpacing: "-0.01em",
                }}
              >
                {q.text}
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.625rem",
              }}
            >
              {q.options.map((opt, oIdx) => {
                const isSelected = selectedIdx[q.id] === oIdx;
                return (
                  <OptionButton
                    key={oIdx}
                    text={opt.text}
                    isSelected={isSelected}
                    onClick={() => handleSelect(q.id, oIdx)}
                  />
                );
              })}
            </div>
          </div>
        ))}

        {/* Reveal button */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            paddingTop: "1rem",
          }}
        >
          {!allAnswered && (
            <p
              style={{
                fontSize: "0.78rem",
                color: "var(--muted)",
                letterSpacing: "0.04em",
              }}
            >
              {total - answeredCount} unanswered
            </p>
          )}
          <button
            onClick={handleSubmit}
            disabled={!allAnswered || submitting}
            style={{
              background: allAnswered ? "var(--gold)" : "transparent",
              border: `1px solid ${allAnswered ? "var(--gold)" : "var(--border)"}`,
              color: allAnswered ? "#090909" : "rgba(240,235,227,0.2)",
              padding: "1.05rem 3.5rem",
              fontSize: "0.85rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: allAnswered && !submitting ? "pointer" : "not-allowed",
              transition: "all 0.3s ease",
              fontFamily: "inherit",
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? "Revealing…" : "Reveal my type"}
          </button>
        </div>
      </div>
    </main>
  );
}

function OptionButton({
  text,
  isSelected,
  onClick,
}: {
  text: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: isSelected
          ? "rgba(200,169,110,0.07)"
          : hovered
          ? "rgba(240,235,227,0.025)"
          : "transparent",
        border: `1px solid ${
          isSelected
            ? "rgba(200,169,110,0.7)"
            : hovered
            ? "rgba(240,235,227,0.12)"
            : "var(--border)"
        }`,
        color: isSelected ? "var(--gold)" : hovered ? "var(--text)" : "rgba(240,235,227,0.65)",
        padding: "0.9rem 1.1rem",
        textAlign: "left",
        fontSize: "0.85rem",
        lineHeight: 1.5,
        fontWeight: 300,
        cursor: "pointer",
        transition: "all 0.18s ease",
        fontFamily: "inherit",
        borderRadius: "1px",
      }}
    >
      {text}
    </button>
  );
}
