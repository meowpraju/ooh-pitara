import React from "react";
import { events } from "@/data/events";
import { EventCard } from "@/components/events/EventCard";
import { PrivateEventCTA } from "@/components/events/PrivateEventCTA";
import { Sparkles, Music } from "lucide-react";

export const metadata = {
  title: "Events & Live Music Nights in Sanpada",
  description:
    "Experience live Sufi music, Bollywood unplugged bands, DJ deep house sets, and Sunday sundowners at Ooh Pitara Bar & Kitchen in Sanpada, Navi Mumbai.",
};

export default function EventsPage() {
  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 border-b border-brass/30 pb-8 max-w-3xl">
          <div className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
            <Music className="h-3.5 w-3.5" />
            <span>THE NOCTURNAL SCHEDULE</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight mb-4">
            Live Music &amp; Events.
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant font-sans font-light leading-relaxed">
            Every week at Ooh Pitara brings soulful acoustic melodies, vibrant weekend DJ sets, and relaxed open-air rooftop vibes. Reserve your table early to secure front-row seats.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Private Event CTA */}
        <PrivateEventCTA />
      </div>
    </div>
  );
}
