"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { NAV_LINKS, getWhatsAppUrl } from "@/lib/constants";

/**
 * Footer — CREAM surface, dark espresso text
 * The light footer after a dark CTA banner creates a warm, papery close.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const isMonday = day === 1;
  const isDinnerHours = hours >= 17 || hours < 2;
  const isWeekendBrunch = (day === 0 || day === 6) && hours >= 12 && hours < 16;
  const isOpen = !isMonday && (isDinnerHours || isWeekendBrunch);

  return (
    <footer
      style={{
        backgroundColor: "#f2ede4",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(40px, 5vw, 72px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto", position: "relative" }}>
        {/* ── Big statement ── */}
        <div
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10"
          style={{
            paddingBottom: "clamp(48px, 6vw, 72px)",
            marginBottom: "clamp(48px, 6vw, 72px)",
            borderBottom: "1px solid rgba(26,23,16,0.1)",
          }}
        >
          <div>
            <p
              className="text-micro mb-5"
              style={{ color: "rgba(130,95,50,0.65)" }}
            >
              Sanpada · Navi Mumbai
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(44px, 7vw, 96px)",
                color: "#1a1710",
                fontWeight: 400,
                lineHeight: 0.97,
                letterSpacing: "-0.01em",
              }}
            >
              See you at
              <br />
              <em style={{ fontStyle: "italic", color: "#c9a96e" }}>
                Pitara.
              </em>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto lg:pb-2">
            <Link href="/reservations" className="btn-espresso w-full sm:w-auto justify-center text-center">
              Reserve a Table
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto justify-center text-center"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Hours */}
          <div>
            <h3
              className="font-sans mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "rgba(130,95,50,0.6)",
              }}
            >
              Hours
            </h3>
            {/* Live status */}
            <p
              className="font-sans flex items-center gap-2 mb-5"
              style={{
                fontSize: "11px",
                color: isOpen ? "rgba(60,120,70,0.7)" : "rgba(26,23,16,0.35)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full inline-block"
                style={{
                  background: isOpen
                    ? "rgba(60,140,80,0.75)"
                    : "rgba(26,23,16,0.2)",
                }}
              />
              {isOpen ? "Open Now" : "Closed · Opens 5 PM"}
            </p>
            <div
              className="space-y-3 font-sans"
              style={{ fontSize: "12px", color: "rgba(26,23,16,0.42)", lineHeight: 1.7 }}
            >
              <p>
                <span style={{ color: "rgba(26,23,16,0.7)" }}>Tue – Sun</span>
                <br />5:00 PM – 1:30 AM
              </p>
              <p>
                <span style={{ color: "rgba(26,23,16,0.7)" }}>Sat & Sun Brunch</span>
                <br />12:30 PM – 4:00 PM
              </p>
              <p style={{ color: "rgba(130,95,50,0.5)", fontSize: "11px" }}>
                Mondays closed
              </p>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3
              className="font-sans mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "rgba(130,95,50,0.6)",
              }}
            >
              Location
            </h3>
            <p
              className="font-sans mb-5"
              style={{ fontSize: "12px", lineHeight: 1.85, color: "rgba(26,23,16,0.45)" }}
            >
              {restaurant.fullAddress}
            </p>
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link-dark"
              style={{ fontSize: "9px" }}
            >
              Get Directions
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-sans mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "rgba(130,95,50,0.6)",
              }}
            >
              Contact
            </h3>
            <div
              className="space-y-3 font-sans"
              style={{ fontSize: "12px", color: "rgba(26,23,16,0.42)" }}
            >
              <a
                href={`tel:${restaurant.phone}`}
                className="flex items-center gap-2 transition-colors duration-200"
                style={{ color: "rgba(26,23,16,0.42)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#1a1710")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(26,23,16,0.42)")
                }
              >
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: "rgba(130,95,50,0.5)" }} />
                {restaurant.displayPhone}
              </a>
              <a
                href={`mailto:${restaurant.email}`}
                className="flex items-center gap-2 transition-colors duration-200"
                style={{ color: "rgba(26,23,16,0.42)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#1a1710")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(26,23,16,0.42)")
                }
              >
                <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: "rgba(130,95,50,0.5)" }} />
                {restaurant.email}
              </a>
              <p style={{ color: "rgba(26,23,16,0.25)", fontSize: "11px" }}>
                Valet parking available
              </p>
            </div>
          </div>

          {/* Navigation & social */}
          <div>
            <h3
              className="font-sans mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "rgba(130,95,50,0.6)",
              }}
            >
              Explore
            </h3>
            <ul className="space-y-2.5 mb-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans transition-colors duration-200"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "rgba(26,23,16,0.38)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "rgba(26,23,16,0.75)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(26,23,16,0.38)")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              {[
                { href: restaurant.social.instagram, Icon: Instagram, label: "Instagram" },
                { href: restaurant.social.facebook, Icon: Facebook, label: "Facebook" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-colors duration-200"
                  style={{ color: "rgba(26,23,16,0.3)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#c9a96e")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(26,23,16,0.3)")
                  }
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-8"
          style={{ borderTop: "1px solid rgba(26,23,16,0.07)" }}
        >
          <p
            className="font-sans"
            style={{ fontSize: "11px", color: "rgba(26,23,16,0.2)" }}
          >
            © {currentYear} Ooh Pitara Bar & Kitchen. All rights reserved.
          </p>
          <p
            className="font-sans"
            style={{ fontSize: "10px", color: "rgba(26,23,16,0.15)" }}
          >
            Modern Indian Restaurant & Cocktail Lounge · Sanpada, Navi Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}
