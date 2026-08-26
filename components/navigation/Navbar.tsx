"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { restaurant } from "@/data/restaurant";
import { MobileMenu } from "./MobileMenu";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-700"
        style={{
          paddingTop: isScrolled ? "14px" : "26px",
          paddingBottom: isScrolled ? "14px" : "26px",
          background: isScrolled
            ? "rgba(14,12,7,0.94)"
            : "linear-gradient(to bottom, rgba(14,12,7,0.8) 0%, transparent 100%)",
          backdropFilter: isScrolled ? "blur(14px)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(201,169,110,0.08)"
            : "none",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            paddingLeft: "clamp(24px, 5vw, 80px)",
            paddingRight: "clamp(24px, 5vw, 80px)",
          }}
        >
          {/* Logo */}
          <Link href="/" aria-label="Ooh Pitara Home" className="group flex flex-col items-start">
            <span
              className="font-serif transition-colors duration-300 group-hover:text-[#c9a96e]"
              style={{
                fontSize: "19px",
                letterSpacing: "0.14em",
                color: "#ede8dd",
                fontWeight: 300,
                lineHeight: 1,
              }}
            >
              OOH PITARA
            </span>
            <span
              className="font-sans"
              style={{
                fontSize: "8px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(201,169,110,0.5)",
                marginTop: "3px",
              }}
            >
              BAR &amp; KITCHEN
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative font-sans transition-colors duration-300"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: isActive
                      ? "#c9a96e"
                      : "rgba(237,232,221,0.6)",
                    paddingBottom: "2px",
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 h-px"
                      style={{
                        bottom: "-1px",
                        background: "rgba(201,169,110,0.55)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href={`tel:${restaurant.phone}`}
              onClick={() => trackEvent("call_click", { location: "navbar" })}
              className="font-sans transition-colors duration-300 hover:text-[#ede8dd]"
              style={{
                fontSize: "10px",
                letterSpacing: "0.16em",
                color: "rgba(237,232,221,0.38)",
              }}
            >
              {restaurant.displayPhone}
            </a>

            <Link
              href="/reservations"
              onClick={() => trackEvent("reservation_start", { source: "navbar" })}
              className="btn-cream"
              style={{ padding: "10px 22px", fontSize: "9px" }}
            >
              Reserve
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              href="/reservations"
              className="btn-cream"
              style={{ padding: "8px 14px", fontSize: "9px" }}
            >
              Book
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              className="p-2 -mr-1 transition-colors hover:text-[#c9a96e]"
              style={{ color: "rgba(237,232,221,0.85)" }}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
