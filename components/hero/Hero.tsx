"use client";

import React from "react";
import { HeroMedia } from "./HeroMedia";
import { HeroHeadline } from "./HeroHeadline";
import { HeroCTA } from "./HeroCTA";

interface HeroProps {
  badgeText?: string;
  title?: React.ReactNode;
  description?: string;
  imageSrc?: string;
  altText?: string;
  showCTA?: boolean;
}

export function Hero({
  badgeText,
  title,
  description,
  imageSrc,
  altText,
  showCTA = true,
}: HeroProps) {
  return (
    <header
      className="relative flex items-center overflow-hidden"
      style={{
        minHeight: "100svh",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        paddingBottom: "clamp(60px, 7vw, 100px)",
        paddingTop: "clamp(120px, 14vw, 180px)",
      }}
    >
      <HeroMedia imageSrc={imageSrc} altText={altText} />

      {/* Directional gradient behind text block for crisp contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, rgba(10,9,6,0.78) 0%, rgba(10,9,6,0.6) 45%, rgba(10,9,6,0.2) 75%, transparent 100%)",
        }}
      />
      {/* Bottom fade anchor */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{
          height: "35%",
          background:
            "linear-gradient(to top, rgba(22,19,11,0.85) 0%, transparent 100%)",
        }}
      />

      {/* Content — guaranteed visible & prominent */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto animate-fade-up">
        <HeroHeadline
          badgeText={badgeText}
          title={title}
          description={description}
        />
        {showCTA && <HeroCTA />}
      </div>
    </header>
  );
}
