"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RestaurantEvent } from "@/data/events";
import { trackEvent } from "@/lib/analytics";

interface EventCardProps {
  event: RestaurantEvent;
}

/**
 * EventCard — lives in dark section
 */
export function EventCard({ event }: EventCardProps) {
  return (
    <div
      className="flex flex-col overflow-hidden group"
      style={{
        background: "rgba(255,255,255,0.018)",
        border: "1px solid rgba(201,169,110,0.1)",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(201,169,110,0.3)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(201,169,110,0.1)")
      }
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover img-cinematic transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Category */}
        <div
          className="absolute top-4 left-4 font-sans"
          style={{
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#c9a96e",
            background: "rgba(14,12,7,0.8)",
            backdropFilter: "blur(8px)",
            padding: "5px 10px",
            border: "1px solid rgba(201,169,110,0.3)",
          }}
        >
          {event.category}
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(22,19,11,0.6) 0%, transparent 50%)",
          }}
        />
      </div>

      {/* Info */}
      <div
        className="flex-1 flex flex-col justify-between"
        style={{ padding: "clamp(18px, 2.5vw, 26px)" }}
      >
        <div>
          <p
            className="font-sans mb-4"
            style={{
              fontSize: "9px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(201,169,110,0.5)",
            }}
          >
            {event.dayOfWeek}&nbsp;&nbsp;·&nbsp;&nbsp;{event.time}
            {event.performer && (
              <>&nbsp;&nbsp;·&nbsp;&nbsp;{event.performer}</>
            )}
          </p>

          <h3
            className="font-serif transition-colors duration-300 group-hover:text-[#c9a96e]"
            style={{
              fontSize: "clamp(18px, 2.5vw, 24px)",
              fontWeight: 400,
              color: "#ede8dd",
              lineHeight: 1.15,
              marginBottom: "10px",
            }}
          >
            {event.title}
          </h3>

          <p
            className="font-sans"
            style={{
              fontSize: "12px",
              color: "rgba(237,232,221,0.38)",
              lineHeight: 1.85,
            }}
          >
            {event.description}
          </p>
        </div>

        {/* Footer */}
        <div
          className="mt-6 pt-5 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(201,169,110,0.08)" }}
        >
          <span
            className="font-sans"
            style={{
              fontSize: "10px",
              color: "rgba(237,232,221,0.28)",
              letterSpacing: "0.1em",
            }}
          >
            {event.entry}
          </span>

          <Link
            href="/reservations"
            onClick={() => trackEvent("event_view", { eventId: event.id })}
            className="btn-link-cream group/link"
            style={{ fontSize: "9px" }}
          >
            Reserve Table
            <ArrowRight className="h-3 w-3 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
