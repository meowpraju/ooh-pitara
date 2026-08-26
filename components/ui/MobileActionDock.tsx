"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Calendar } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

export function MobileActionDock() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show dock once user scrolls past initial hero height (280px)
      setIsVisible(window.scrollY > 280);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute live open status
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const isMonday = day === 1;
  const isDinnerHours = hours >= 17 || hours < 2;
  const isWeekendBrunch = (day === 0 || day === 6) && hours >= 12 && hours < 16;
  const isOpen = !isMonday && (isDinnerHours || isWeekendBrunch);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-40 md:hidden animate-fade-up pointer-events-auto"
      style={{ animationDuration: "0.4s" }}
    >
      <div
        className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        style={{
          backgroundColor: "rgba(14, 12, 7, 0.94)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(201, 169, 110, 0.3)",
        }}
      >
        {/* Live status badge */}
        <div className="flex items-center gap-2 pl-2 pr-1">
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{
              backgroundColor: isOpen ? "#25D366" : "rgba(237,232,221,0.3)",
              boxShadow: isOpen ? "0 0 8px #25D366" : "none",
            }}
          />
          <div className="flex flex-col">
            <span
              className="text-[9px] font-sans font-medium uppercase tracking-wider leading-tight"
              style={{ color: isOpen ? "#ede8dd" : "rgba(237,232,221,0.5)" }}
            >
              {isOpen ? "Open Now" : "Opens 5 PM"}
            </span>
            <span
              className="text-[8px] font-sans tracking-wide leading-none"
              style={{ color: "rgba(201,169,110,0.7)" }}
            >
              Sanpada
            </span>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="flex items-center gap-2">
          {/* WhatsApp Direct */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "mobile_dock" })}
            className="flex items-center justify-center h-9 w-9 rounded-full transition-transform active:scale-95"
            style={{
              backgroundColor: "rgba(37, 211, 102, 0.15)",
              border: "1px solid rgba(37, 211, 102, 0.5)",
              color: "#25D366",
            }}
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>

          {/* Book Table Button */}
          <Link
            href="/reservations"
            onClick={() => trackEvent("reservation_start", { source: "mobile_dock" })}
            className="btn-cream flex items-center gap-1.5 transition-transform active:scale-95"
            style={{
              padding: "8px 18px",
              fontSize: "9px",
              letterSpacing: "0.2em",
              borderRadius: "9999px",
            }}
          >
            <Calendar className="h-3 w-3 text-espresso" />
            <span>Book Table</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
