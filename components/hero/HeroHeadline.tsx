import React from "react";

interface HeroHeadlineProps {
  badgeText?: string;
  title?: React.ReactNode;
  description?: string;
}

export function HeroHeadline({
  badgeText = "SANPADA · NAVI MUMBAI",
  title,
  description = "A treasure box of culinary delights, artisanal cocktails, and soulful nights in Sanpada — crafted for lingering conversations and unforgettable flavours.",
}: HeroHeadlineProps) {
  const defaultTitle = (
    <>
      Welcome to{" "}
      <br className="hidden sm:inline" />
      <em className="font-serif" style={{ fontStyle: "italic", color: "#c9a96e" }}>
        Ooh Pitara.
      </em>
    </>
  );

  return (
    <div className="w-full max-w-[820px]">
      {/* Location micro-label */}
      <p
        className="text-micro mb-4 sm:mb-8"
        style={{
          color: "rgba(201,169,110,0.85)",
          letterSpacing: "0.32em",
          textShadow: "0 1px 8px rgba(0,0,0,0.4)",
        }}
      >
        {badgeText}
      </p>

      {/* Main headline — responsive clamp for mobile and desktop */}
      <h1
        className="font-serif"
        style={{
          fontSize: "clamp(36px, 7.5vw, 104px)",
          lineHeight: 1.02,
          letterSpacing: "-0.01em",
          color: "#f5f0e8",
          fontWeight: 400,
          textShadow: "0 2px 32px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.3)",
        }}
      >
        {title ?? defaultTitle}
      </h1>

      {/* Brass divider */}
      <div
        className="my-5 sm:my-7"
        style={{
          width: "36px",
          height: "1px",
          background: "rgba(201,169,110,0.6)",
        }}
      />

      {/* Description — high legibility and fluid font sizing */}
      <p
        className="font-sans"
        style={{
          fontSize: "clamp(13px, 1.8vw, 14.5px)",
          color: "rgba(245,240,232,0.82)",
          lineHeight: 1.82,
          maxWidth: "480px",
          letterSpacing: "0.015em",
          textShadow: "0 1px 12px rgba(0,0,0,0.35)",
        }}
      >
        {description}
      </p>
    </div>
  );
}
