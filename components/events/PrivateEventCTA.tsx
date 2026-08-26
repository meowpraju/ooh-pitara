"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, MessageCircle, Phone, Users, Wine, Calendar } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { getWhatsAppUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

export function PrivateEventCTA() {
  const privatePartyMsg =
    "Hi Ooh Pitara, I'd like to enquire about hosting a private gathering / celebration at your venue.";

  return (
    <div className="bg-surface-container-high border border-brass/50 p-8 sm:p-12 relative overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 bg-tertiary/10 blur-[100px] rounded-full pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center space-x-2 text-secondary text-xs uppercase tracking-[0.25em] font-sans mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>PRIVATE CELEBRATIONS &amp; GATHERINGS</span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-on-surface mb-4 tracking-tight">
            Host your bespoke event at Pitara.
          </h3>

          <p className="text-on-surface-variant text-sm font-sans font-light leading-relaxed mb-6">
            From intimate birthday sundowners on the open-air terrace to corporate dinners and cocktail parties, our culinary and mixology teams craft personalized menus and dedicated bar setups.
          </p>

          <div className="grid grid-cols-3 gap-4 text-xs font-sans text-on-surface border-t border-brass/20 pt-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-tertiary" />
              <span>Up to 80 Guests</span>
            </div>
            <div className="flex items-center space-x-2">
              <Wine className="h-4 w-4 text-secondary" />
              <span>Custom Cocktails</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-tertiary" />
              <span>Private Terrace</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <a
            href={getWhatsAppUrl(privatePartyMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "private_events" })}
            className="btn-whatsapp justify-center"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire on WhatsApp</span>
          </a>

          <Link
            href="/contact"
            className="btn-cream justify-center text-center"
          >
            <span>Send Event Inquiry</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
