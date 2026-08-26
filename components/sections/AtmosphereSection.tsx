import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Atmosphere/Bar section — DARK, image-forward
 */
export function AtmosphereSection() {
  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{
        minHeight: "90vh",
        backgroundColor: "#0e0c07",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
      }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB59aVtYUiifkj_aLHz-f7T317F5YFwo2_GH17bgUPay5RnKvZ3uZ9KMfopW07m0JyMHFKeNYs_P8tqHAhapi4zYEElqECL-fswzSLyuhX0XvQ_5t5s9I-WLwPC6nDUq7I-Okg0GjG1SpSkFYVXJViDqmrbZNJfbmS-XBL2hCeSd-_j_2IWCRWU-GP-rq0XjkXPRegMaFxwvhdx9CkLwKUyfulLFjuJs4SNBBS-xUpVFL2xhPZMKsbDuQ"
          alt="Nocturnal cocktail bar — amber lit glassware"
          fill
          sizes="100vw"
          className="object-cover img-cinematic"
          style={{ opacity: 0.72 }}
        />
        {/* Left directional fade so text stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #0e0c07 0%, rgba(14,12,7,0.82) 38%, rgba(14,12,7,0.38) 68%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(14,12,7,0.65) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 w-full"
        style={{ maxWidth: "1320px", margin: "0 auto" }}
      >
        <div style={{ maxWidth: "520px" }}>
          <p
            className="text-micro mb-10"
            style={{ color: "rgba(201,169,110,0.6)" }}
          >
            The Bar & Cellar
          </p>

          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(42px, 8.5vw, 120px)",
              color: "#ede8dd",
              lineHeight: 0.96,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              marginBottom: "28px",
            }}
          >
            After
            <br />
            <em style={{ fontStyle: "italic", color: "#c9a96e" }}>hours.</em>
          </h2>

          <span className="brass-rule-dark mb-7 block" />

          <p
            className="font-sans"
            style={{
              fontSize: "clamp(13px, 1.8vw, 14px)",
              lineHeight: 1.85,
              color: "rgba(237,232,221,0.5)",
              marginBottom: "36px",
            }}
          >
            Curated spirits, house botanicals, and classic cocktails reimagined.
            From smoky barrel-aged infusions to vibrant kokum spritzes —
            crafted for palates that appreciate intentional mixology.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link href="/menu#cocktails" className="btn-cream w-full sm:w-auto justify-center group">
              <span>Drinks Menu</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/reservations" className="btn-ghost-brass w-full sm:w-auto justify-center text-center">
              Reserve Bar Seats
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
