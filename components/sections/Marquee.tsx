import React from "react";

interface MarqueeProps {
  items?: string[];
  reverse?: boolean;
}

/**
 * Marquee ribbon — CREAM surface, dark italic text
 * Creates visual relief between dark sections
 */
export function Marquee({
  items = [
    "Modern Indian Cuisine",
    "Artisanal Cocktails",
    "Live Sufi & Acoustic",
    "Open-Air Terrace",
    "Nocturnal Vibes",
    "Sanpada · Navi Mumbai",
    "Clay Oven Grills",
    "Good Company",
  ],
  reverse = false,
}: MarqueeProps) {
  const list = [...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{
        backgroundColor: "#e8e0d0",
        borderTop: "1px solid rgba(26,23,16,0.07)",
        borderBottom: "1px solid rgba(26,23,16,0.07)",
        paddingTop: "18px",
        paddingBottom: "18px",
      }}
    >
      <div
        className="marquee-track flex w-max"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {list.map((text, idx) => (
          <div
            key={idx}
            className="flex items-center shrink-0"
            style={{ paddingLeft: "48px", paddingRight: "48px" }}
          >
            <span
              className="font-serif"
              style={{
                fontSize: "clamp(13px, 2vw, 17px)",
                letterSpacing: "0.16em",
                color: "rgba(26,23,16,0.28)",
                fontStyle: "italic",
                whiteSpace: "nowrap",
              }}
            >
              {text}
            </span>
            <span
              style={{
                marginLeft: "48px",
                color: "rgba(201,169,110,0.5)",
                fontSize: "8px",
              }}
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
