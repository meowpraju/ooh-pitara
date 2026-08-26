"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { menuCategories } from "@/data/menu";

/**
 * HorizontalGallery — CREAM surface section
 * Signature dishes on parchment cards with dark typography
 */
export function HorizontalGallery() {
  const signatureDishes = menuCategories
    .flatMap((cat) => cat.items)
    .filter((item) => item.isSignature || item.isChefSpecial)
    .slice(0, 6);

  return (
    <section
      style={{
        backgroundColor: "#f2ede4",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          maxWidth: "1320px",
          margin: "0 auto 40px",
        }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-5"
      >
        <div>
          <p
            className="text-micro mb-5"
            style={{ color: "rgba(130,95,50,0.7)" }}
          >
            Culinary Highlights
          </p>
          <h3
            className="font-serif"
            style={{
              fontSize: "clamp(34px, 5vw, 64px)",
              color: "#1a1710",
              fontWeight: 400,
              letterSpacing: "-0.01em",
              lineHeight: 1.04,
            }}
          >
            From the kitchen.
          </h3>
        </div>

        <Link
          href="/menu"
          className="btn-link-dark shrink-0 self-start sm:self-auto"
          style={{ marginBottom: "4px" }}
        >
          View Full Menu
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Scrollable dish track */}
      <div
        className="flex overflow-x-auto scrollbar-none snap-x snap-mandatory"
        style={{
          paddingLeft: "clamp(24px, 5vw, 80px)",
          gap: "14px",
          paddingBottom: "4px",
        }}
      >
        {signatureDishes.map((dish) => (
          <div
            key={dish.id}
            className="flex-none snap-center flex flex-col overflow-hidden group w-[78vw] sm:w-[300px] md:w-[340px]"
            style={{
              backgroundColor: "#ede7d7",
              border: "1px solid rgba(26,23,16,0.1)",
              transition: "border-color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor =
                "rgba(26,23,16,0.25)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor =
                "rgba(26,23,16,0.1)")
            }
          >
            {/* Image */}
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              {dish.image ? (
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="36vw"
                  className="object-cover img-cinematic transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              ) : (
                <div
                  className="h-full w-full flex items-center justify-center font-sans"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    color: "rgba(26,23,16,0.2)",
                    backgroundColor: "#ddd5c3",
                  }}
                >
                  OOH PITARA
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                {dish.isSignature && (
                  <span
                    className="font-sans"
                    style={{
                      fontSize: "8px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#c9a96e",
                      background: "rgba(242,237,228,0.9)",
                      padding: "4px 8px",
                      border: "1px solid rgba(201,169,110,0.4)",
                    }}
                  >
                    Signature
                  </span>
                )}
                {dish.isChefSpecial && (
                  <span
                    className="font-sans"
                    style={{
                      fontSize: "8px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#1a1710",
                      background: "rgba(242,237,228,0.9)",
                      padding: "4px 8px",
                      border: "1px solid rgba(26,23,16,0.2)",
                    }}
                  >
                    Chef&apos;s Special
                  </span>
                )}
              </div>
            </div>

            {/* Info */}
            <div
              className="flex-1 flex flex-col justify-between"
              style={{ padding: "18px 20px 20px" }}
            >
              <div>
                <div
                  className="flex items-start justify-between gap-3"
                  style={{ marginBottom: "8px" }}
                >
                  <h4
                    className="font-serif transition-colors duration-300"
                    style={{
                      fontSize: "clamp(16px, 2.2vw, 21px)",
                      fontWeight: 400,
                      color: "#1a1710",
                      lineHeight: 1.2,
                    }}
                  >
                    {dish.name}
                  </h4>
                  <span
                    className="font-sans shrink-0"
                    style={{
                      fontSize: "13px",
                      color: "#c9a96e",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {dish.formattedPrice}
                  </span>
                </div>
                <p
                  className="font-sans line-clamp-2"
                  style={{
                    fontSize: "11px",
                    color: "rgba(26,23,16,0.42)",
                    lineHeight: 1.8,
                  }}
                >
                  {dish.description}
                </p>
              </div>

              {dish.pairing && (
                <p
                  className="font-sans italic mt-4 pt-4"
                  style={{
                    fontSize: "10px",
                    color: "rgba(130,95,50,0.6)",
                    borderTop: "1px solid rgba(26,23,16,0.1)",
                  }}
                >
                  Pairs with {dish.pairing}
                </p>
              )}
            </div>
          </div>
        ))}

        {/* End spacer */}
        <div
          className="flex-none"
          style={{ width: "clamp(24px, 5vw, 80px)" }}
        />
      </div>
    </section>
  );
}
