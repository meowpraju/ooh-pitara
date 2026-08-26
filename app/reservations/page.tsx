import React from "react";
import { ReservationForm } from "@/components/reservation/ReservationForm";
import { Sparkles, Phone, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { getWhatsAppUrl } from "@/lib/constants";

export const metadata = {
  title: "Book a Table | Table Reservations Sanpada",
  description:
    "Reserve your table online at Ooh Pitara Bar & Kitchen, Sanpada, Navi Mumbai. Choose indoor dining, rooftop terrace lounge, or bar counter seating.",
};

export default function ReservationsPage() {
  const policies = [
    {
      title: "Table Holding Time",
      desc: "Reserved tables are held for up to 15 minutes past the booking time before being released.",
    },
    {
      title: "Large Parties (8+ Guests)",
      desc: "For corporate parties or large celebrations, kindly contact our team on WhatsApp for tailored set menus.",
    },
    {
      title: "Terrace Seating",
      desc: "Terrace seating is subject to weather conditions. Covered patio areas are available during monsoon.",
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>EXCLUSIVE DINING EXPERIENCE</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight mb-4">
            Reserve Your Table.
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant font-sans font-light leading-relaxed">
            Select your date, preferred seating area, and group size. We look forward to creating an unforgettable evening for you in Sanpada.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto mb-20">
          <ReservationForm />
        </div>

        {/* Alternate Quick WhatsApp Booking */}
        <div className="max-w-3xl mx-auto p-6 bg-surface-container border border-brass/30 flex flex-col sm:flex-row items-center justify-between gap-4 mb-16">
          <div className="flex items-center space-x-3 text-left">
            <div className="h-10 w-10 rounded-full bg-emerald-950/60 border border-emerald-700 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-serif text-base text-on-surface">
                Prefer WhatsApp?
              </h4>
              <p className="text-xs text-on-surface-variant font-sans">
                Send a quick direct message to our host desk.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto btn-whatsapp justify-center"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat with Host</span>
          </a>
        </div>

        {/* Booking Guidelines & Policies */}
        <div className="max-w-3xl mx-auto border-t border-brass/20 pt-12">
          <h3 className="font-serif text-2xl text-on-surface mb-6 text-center">
            Reservation Guidelines
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {policies.map((p, idx) => (
              <div
                key={idx}
                className="p-5 bg-surface-container border border-outline-variant/20"
              >
                <h4 className="font-serif text-base text-tertiary mb-2">
                  {p.title}
                </h4>
                <p className="text-xs text-on-surface-variant font-sans font-light leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
