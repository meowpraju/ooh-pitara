"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PILLARS = [
  { label: "Food" },
  { label: "Drinks" },
  { label: "Music" },
  { label: "People" },
];

const REVEAL_DURATION = 2200; // ms — auto-advance bridge screen

export function PitaraRevealIntro() {
  const [phase, setPhase] = useState<"curtain" | "bridge" | "exit" | "done">(
    "curtain"
  );
  const [hasDismissed, setHasDismissed] = useState(true); // true = SSR safe

  useEffect(() => {
    const seen = sessionStorage.getItem("pitara_intro_seen");
    if (!seen) setHasDismissed(false);
  }, []);

  const handleCurtainClick = useCallback(() => {
    if (phase !== "curtain") return;
    sessionStorage.setItem("pitara_intro_seen", "true");
    setPhase("bridge");

    // Auto-advance to exit after REVEAL_DURATION
    setTimeout(() => setPhase("exit"), REVEAL_DURATION);
    // Fully unmount after exit animation completes
    setTimeout(() => setPhase("done"), REVEAL_DURATION + 700);
  }, [phase]);

  if (hasDismissed || phase === "done") return null;

  return (
    <AnimatePresence mode="wait">
      {/* ─────────────────────────────────────────── */}
      {/* PHASE 1: CURTAIN — dark, click to open     */}
      {/* ─────────────────────────────────────────── */}
      {phase === "curtain" && (
        <motion.div
          key="curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden cursor-pointer select-none"
          style={{ backgroundColor: "#0a0906" }}
          onClick={handleCurtainClick}
        >
          {/* Very faint dot grid texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(201,169,110,0.07) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Vignette edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(10,9,6,0.85) 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Location micro-label */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-sans mb-8"
              style={{
                fontSize: "9px",
                letterSpacing: "0.38em",
                textTransform: "uppercase",
                color: "rgba(201,169,110,0.5)",
              }}
            >
              Sanpada &nbsp;·&nbsp; Navi Mumbai
            </motion.p>

            {/* Main wordmark */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif"
              style={{
                fontSize: "clamp(40px, 9.5vw, 120px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#ede8dd",
                lineHeight: 1,
                letterSpacing: "0.04em",
              }}
            >
              Ooh Pitara
            </motion.h1>

            {/* Thin brass rule */}
            <motion.span
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6, ease: "easeOut" }}
              className="block my-8"
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(201,169,110,0.45)",
                transformOrigin: "left",
              }}
            />

            {/* CTA text — readable, not too big */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.55, 0.35, 0.55] }}
              transition={{
                delay: 1.1,
                duration: 3,
                times: [0, 0.2, 0.6, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="font-sans"
              style={{
                fontSize: "11px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(237,232,221,0.55)",
              }}
            >
              Click to open Pitara
            </motion.p>
          </div>
        </motion.div>
      )}

      {/* ─────────────────────────────────────────── */}
      {/* PHASE 2: BRIDGE — cream, auto 2-sec screen */}
      {/* ─────────────────────────────────────────── */}
      {(phase === "bridge" || phase === "exit") && (
        <motion.div
          key="bridge"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "exit" ? 0 : 1 }}
          transition={
            phase === "exit"
              ? { duration: 0.65, ease: "easeInOut" }
              : { duration: 0.5, ease: "easeOut" }
          }
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{ backgroundColor: "#f2ede4" }}
        >
          {/* Subtle warm texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 100% 80% at 50% 60%, rgba(201,169,110,0.07) 0%, transparent 70%)",
            }}
          />

          {/* Faint top and bottom horizontal rules */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 h-px"
            style={{
              width: "min(600px, 80vw)",
              background:
                "linear-gradient(to right, transparent, rgba(26,23,16,0.1), transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px"
            style={{
              width: "min(600px, 80vw)",
              background:
                "linear-gradient(to right, transparent, rgba(26,23,16,0.1), transparent)",
            }}
          />

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Welcome label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.55, ease: "easeOut" }}
              className="font-sans mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.36em",
                textTransform: "uppercase",
                color: "rgba(130,95,50,0.6)",
              }}
            >
              Welcome to
            </motion.p>

            {/* Wordmark — dark on cream */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif"
              style={{
                fontSize: "clamp(36px, 8.5vw, 104px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#1a1710",
                lineHeight: 1,
                letterSpacing: "0.02em",
              }}
            >
              Ooh Pitara
            </motion.h2>

            {/* Brass rule */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
              className="block my-6 sm:my-8"
              style={{
                width: "32px",
                height: "1px",
                background: "rgba(201,169,110,0.6)",
                transformOrigin: "center",
              }}
            />

            {/* Four pillars — staggered float up */}
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 md:gap-8 max-w-sm sm:max-w-none">
              {PILLARS.map((pillar, i) => (
                <React.Fragment key={pillar.label}>
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.5 + i * 0.1,
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                    className="font-sans"
                    style={{
                      fontSize: "clamp(8px, 2.2vw, 10px)",
                      letterSpacing: "0.26em",
                      textTransform: "uppercase",
                      color: "rgba(26,23,16,0.55)",
                    }}
                  >
                    {pillar.label}
                  </motion.span>
                  {i < PILLARS.length - 1 && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.55 + i * 0.1, duration: 0.4 }}
                      style={{ color: "rgba(201,169,110,0.5)", fontSize: "8px" }}
                    >
                      ✦
                    </motion.span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Progress bar — thin 1px line at bottom that fills in REVEAL_DURATION
               Tells the user how long the moment lasts — intentional, not a delay */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{ height: "2px", backgroundColor: "rgba(201,169,110,0.1)" }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: REVEAL_DURATION / 1000,
                ease: "linear",
                delay: 0,
              }}
              style={{
                height: "100%",
                backgroundColor: "#c9a96e",
                opacity: 0.55,
                transformOrigin: "left",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
