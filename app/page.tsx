import React from "react";
import Link from "next/link";
import { PitaraRevealIntro } from "@/components/hero/PitaraRevealIntro";
import { Hero } from "@/components/hero/Hero";
import { OpeningStatement } from "@/components/sections/OpeningStatement";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { AtmosphereSection } from "@/components/sections/AtmosphereSection";
import { Marquee } from "@/components/sections/Marquee";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { EventCard } from "@/components/events/EventCard";
import { events } from "@/data/events";
import { restaurant } from "@/data/restaurant";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function HomePage() {
  const featuredEvents = events.slice(0, 2);

  return (
    <>
      <PitaraRevealIntro />

      {/* DARK — Hero */}
      <Hero
        badgeText="SANPADA · NAVI MUMBAI"
        title={
          <>
            Welcome to{" "}
            <br className="hidden sm:inline" />
            <em className="font-serif" style={{ fontStyle: "italic", color: "#c9a96e" }}>
              Ooh Pitara.
            </em>
          </>
        }
        description="A treasure box of culinary delights, artisanal cocktails, and soulful nights in Sanpada — crafted for lingering conversations and unforgettable flavours."
        showCTA={true}
      />

      {/* CREAM — Opening Statement */}
      <OpeningStatement />

      {/* DARK — Editorial "Made for lingering" */}
      <EditorialSection
        badge="THE EXPERIENCE"
        title="Made for lingering."
        description="Our spaces are designed to transition seamlessly from early evening dinners to late-night conversations. The lights dim, the music rises slightly, and the atmosphere shifts into a warm amber sanctuary."
        ctaText="EXPLORE THE SPACE"
        ctaHref="/about"
      />

      {/* CREAM — Kitchen horizontal gallery */}
      <HorizontalGallery />

      {/* DARK — Bar / Atmosphere */}
      <AtmosphereSection />

      {/* CREAM (parchment) — Marquee ribbon */}
      <Marquee />

      {/* DARK — Events preview */}
      <section
        style={{
          backgroundColor: "#16130b",
          paddingTop: "clamp(80px, 10vw, 140px)",
          paddingBottom: "clamp(80px, 10vw, 140px)",
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
            style={{ marginBottom: "52px" }}
          >
            <div>
              <p
                className="text-micro mb-5"
                style={{ color: "rgba(201,169,110,0.6)" }}
              >
                Experience the Night
              </p>
              <h3
                className="font-serif"
                style={{
                  fontSize: "clamp(34px, 5vw, 64px)",
                  color: "#ede8dd",
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                  lineHeight: 1.04,
                }}
              >
                Upcoming at Pitara.
              </h3>
            </div>
            <Link
              href="/events"
              className="btn-link-cream shrink-0 self-start sm:self-auto"
              style={{ marginBottom: "4px" }}
            >
              All Events
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CREAM — Guest reviews */}
      <TestimonialsSection />

      {/* DARK — Reservation CTA close */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundColor: "#0e0c07",
          paddingTop: "clamp(100px, 12vw, 160px)",
          paddingBottom: "clamp(100px, 12vw, 160px)",
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
        }}
      >
        {/* Top ambient brass rule */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px"
          style={{
            width: "min(800px, 90vw)",
            background:
              "linear-gradient(to right, transparent, rgba(201,169,110,0.22), transparent)",
          }}
        />

        <div
          className="relative text-center mx-auto"
          style={{ maxWidth: "860px" }}
        >
          <p
            className="text-micro mb-8"
            style={{ color: "rgba(201,169,110,0.5)" }}
          >
            Your Table Awaits
          </p>

          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(40px, 7vw, 96px)",
              color: "#ede8dd",
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
              marginBottom: "28px",
            }}
          >
            Reserve your evening
            <br />
            <em style={{ fontStyle: "italic", color: "rgba(201,169,110,0.8)" }}>
              at Ooh Pitara.
            </em>
          </h2>

          <span
            className="block h-px mx-auto mb-10"
            style={{
              width: "40px",
              background: "rgba(201,169,110,0.4)",
            }}
          />

          <p
            className="font-sans mx-auto mb-12"
            style={{
              fontSize: "13px",
              lineHeight: 1.9,
              color: "rgba(237,232,221,0.38)",
              maxWidth: "460px",
            }}
          >
            An intimate dinner, rooftop drinks under Navi Mumbai&apos;s open sky,
            or a milestone celebration. We look forward to hosting you.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-md sm:max-w-none mx-auto">
            <Link href="/reservations" className="btn-cream w-full sm:w-auto justify-center text-center">
              Book a Table Online
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto justify-center text-center"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat on WhatsApp
            </a>
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link-cream w-full sm:w-auto justify-center text-center pt-2 sm:pt-0"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* Bottom ambient rule */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px"
          style={{
            width: "min(800px, 90vw)",
            background:
              "linear-gradient(to right, transparent, rgba(201,169,110,0.1), transparent)",
          }}
        />
      </section>

      {/* CREAM — Footer (rendered from layout) */}
    </>
  );
}
