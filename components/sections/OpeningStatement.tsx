import React from "react";

/**
 * Opening Statement — CREAM surface section
 * Dark espresso text, gold italic accent in centre
 */
export function OpeningStatement() {
  return (
    <section
      style={{
        backgroundColor: "#f2ede4",
        paddingTop: "clamp(80px, 12vw, 160px)",
        paddingBottom: "clamp(80px, 12vw, 160px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        <h2
          className="font-serif"
          style={{
            fontSize: "clamp(40px, 7.5vw, 100px)",
            lineHeight: 1.06,
            letterSpacing: "-0.01em",
            fontWeight: 400,
          }}
        >
          {/* Line 1 — muted dark */}
          <span style={{ display: "block", color: "rgba(26,23,16,0.22)" }}>
            Good food.
          </span>

          {/* Line 2 — the emotional peak in brass italic */}
          <span
            style={{
              display: "block",
              color: "#c9a96e",
              fontStyle: "italic",
            }}
          >
            Good music.
          </span>

          {/* Line 3 — muted again */}
          <span style={{ display: "block", color: "rgba(26,23,16,0.22)" }}>
            Good people.
          </span>
        </h2>

        {/* Micro attribution */}
        <p
          className="text-micro mt-10"
          style={{ color: "rgba(130,95,50,0.6)", letterSpacing: "0.32em" }}
        >
          The Pitara Promise
        </p>
      </div>
    </section>
  );
}
