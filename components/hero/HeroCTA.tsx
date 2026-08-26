"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

export function HeroCTA() {
  return (
    <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
      {/* Primary — Reserve (cream) */}
      <Link
        href="/reservations"
        onClick={() => trackEvent("reservation_start", { source: "hero" })}
        className="btn-cream w-full sm:w-auto justify-center group"
      >
        <span>Reserve a Table</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </Link>

      {/* Secondary — Explore Menu (brass ghost) */}
      <Link
        href="/menu"
        onClick={() => trackEvent("menu_view", { source: "hero" })}
        className="btn-ghost-brass w-full sm:w-auto justify-center"
      >
        Explore Menu
      </Link>

      {/* WhatsApp — green brand identity */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
        className="btn-whatsapp w-full sm:w-auto justify-center group"
      >
        <MessageCircle className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
        <span>WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
