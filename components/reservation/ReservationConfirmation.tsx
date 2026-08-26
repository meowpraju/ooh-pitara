"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  MapPin,
  MessageCircle,
  Phone,
  ArrowRight,
  Share2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { restaurant } from "@/data/restaurant";
import { formatDate } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/constants";

interface ConfirmationData {
  referenceId: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: string;
  occasion?: string;
  message?: string;
}

interface ReservationConfirmationProps {
  data: ConfirmationData;
  onReset: () => void;
}

export function ReservationConfirmation({
  data,
  onReset,
}: ReservationConfirmationProps) {
  useEffect(() => {
    // Fire celebratory brass-gold confetti on booking confirmation
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#e4c286", "#ffdea6", "#ffb59f", "#ffffff"],
      });
    } catch {
      // safe fallback if confetti fails in certain environments
    }
  }, []);

  const shareWhatsAppMessage = `Hi Ooh Pitara, my reservation reference is ${data.referenceId} for ${data.guests} guests on ${formatDate(data.date)} at ${data.time}. Looking forward to dining!`;

  return (
    <div className="bg-surface-container p-8 md:p-12 border border-brass/50 text-center max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
      {/* Glow highlight */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-tertiary/10 blur-3xl rounded-full pointer-events-none"
      />

      {/* Success Badge */}
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-tertiary/10 border border-tertiary text-tertiary mb-6">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <span className="text-xs uppercase tracking-[0.25em] text-secondary font-sans block mb-2 font-medium">
        TABLE RESERVATION REQUEST RECEIVED
      </span>

      <h3 className="font-serif text-3xl sm:text-4xl text-on-surface mb-3 tracking-tight">
        We&apos;re getting your table ready.
      </h3>

      <p className="text-sm text-on-surface-variant font-sans max-w-md mx-auto mb-8 font-light">
        Thank you, <strong className="text-on-surface">{data.name}</strong>. A confirmation SMS &amp; WhatsApp has been initiated. Our host will hold your table for 15 minutes past your reserved time.
      </p>

      {/* Reference Box */}
      <div className="bg-surface-container-lowest border border-brass/40 p-5 mb-8 text-left">
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-4">
          <span className="text-xs font-sans uppercase tracking-widest text-on-surface-variant">
            Booking Reference:
          </span>
          <span className="font-serif text-lg text-tertiary tracking-wider font-semibold">
            {data.referenceId}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs font-sans">
          <div className="flex items-center space-x-2 text-on-surface">
            <Calendar className="h-4 w-4 text-tertiary" />
            <span>{formatDate(data.date)}</span>
          </div>

          <div className="flex items-center space-x-2 text-on-surface">
            <Clock className="h-4 w-4 text-tertiary" />
            <span>{data.time}</span>
          </div>

          <div className="flex items-center space-x-2 text-on-surface">
            <Users className="h-4 w-4 text-tertiary" />
            <span>{data.guests} Guests</span>
          </div>

          <div className="flex items-center space-x-2 text-on-surface capitalize">
            <MapPin className="h-4 w-4 text-tertiary" />
            <span>{data.seatingArea} Seating</span>
          </div>
        </div>

        {data.occasion && (
          <div className="mt-4 pt-3 border-t border-outline-variant/20 text-xs font-sans text-secondary">
            <strong>Occasion:</strong> {data.occasion}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <a
          href={getWhatsAppUrl(shareWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-950/60 border border-emerald-700/80 text-emerald-300 hover:bg-emerald-900/60 px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Confirm on WhatsApp</span>
        </a>

        <a
          href={restaurant.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 border border-brass/50 text-on-surface hover:bg-tertiary hover:text-surface-container-lowest px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-colors"
        >
          <MapPin className="h-4 w-4" />
          <span>Get Directions</span>
        </a>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-xs text-on-surface-variant hover:text-tertiary font-sans uppercase tracking-widest border-b border-outline-variant/40 pb-1 transition-colors"
      >
        Make Another Booking
      </button>
    </div>
  );
}
