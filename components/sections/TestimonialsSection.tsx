"use client";

import React from "react";
import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { restaurant } from "@/data/restaurant";

/**
 * Testimonials — CREAM surface
 * Dark text on parchment cards — editorial and premium
 */
export function TestimonialsSection() {
  return (
    <section
      style={{
        backgroundColor: "#f2ede4",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          style={{ marginBottom: "52px" }}
        >
          <div>
            <p
              className="text-micro mb-5"
              style={{ color: "rgba(130,95,50,0.7)" }}
            >
              Guest Experiences
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(34px, 5vw, 64px)",
                color: "#1a1710",
                fontWeight: 400,
                letterSpacing: "-0.01em",
                lineHeight: 1.04,
              }}
            >
              Words from our guests.
            </h2>
          </div>

          {/* Rating block */}
          <div className="flex items-baseline gap-4 pb-1">
            <span
              className="font-serif"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 400,
                lineHeight: 1,
                color: "#c9a96e",
              }}
            >
              {restaurant.rating}
            </span>
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-2.5 w-2.5 fill-current"
                    style={{ color: "#c9a96e" }}
                  />
                ))}
              </div>
              <span
                className="font-sans"
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "rgba(130,95,50,0.55)",
                  textTransform: "uppercase",
                }}
              >
                {restaurant.reviewCount}+ Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Review cards — parchment on cream */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="group flex flex-col justify-between"
              style={{
                backgroundColor: "#ede7d7",
                border: "1px solid rgba(26,23,16,0.08)",
                padding: "clamp(18px, 2.5vw, 28px)",
                transition: "border-color 0.3s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(26,23,16,0.2)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(26,23,16,0.08)")
              }
            >
              <div>
                {/* Stars + source */}
                <div
                  className="flex items-center justify-between"
                  style={{ marginBottom: "18px" }}
                >
                  <div className="flex gap-0.5">
                    {[...Array(Math.floor(rev.rating))].map((_, i) => (
                      <Star
                        key={i}
                        className="h-2.5 w-2.5 fill-current"
                        style={{ color: "#c9a96e" }}
                      />
                    ))}
                  </div>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "rgba(130,95,50,0.55)",
                    }}
                  >
                    {rev.source}
                  </span>
                </div>

                {/* Review copy */}
                <p
                  className="font-sans"
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.85,
                    color: "rgba(26,23,16,0.48)",
                    marginBottom: "20px",
                  }}
                >
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div>
                {rev.highlightDish && (
                  <p
                    className="font-sans"
                    style={{
                      fontSize: "10px",
                      color: "rgba(130,95,50,0.6)",
                      borderTop: "1px solid rgba(26,23,16,0.08)",
                      paddingTop: "12px",
                      marginBottom: "8px",
                    }}
                  >
                    {rev.highlightDish}
                  </p>
                )}
                <p
                  className="font-serif"
                  style={{ fontSize: "14px", fontWeight: 400, color: "#1a1710" }}
                >
                  {rev.author}
                </p>
                <p
                  className="font-sans"
                  style={{ fontSize: "10px", color: "rgba(26,23,16,0.35)", marginTop: "2px" }}
                >
                  {rev.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
