import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface EditorialSectionProps {
  badge?: string;
  title?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  reverse?: boolean;
}

/**
 * Editorial Section — DARK surface
 */
export function EditorialSection({
  badge = "THE EXPERIENCE",
  title = "Made for lingering.",
  description = "Our spaces are designed to transition seamlessly from early evening dinners to late-night conversations. The lights dim, the music rises slightly, and the atmosphere shifts. Sink into textured banquettes, take in the night air on the terrace, and let the hours dissolve.",
  ctaText = "EXPLORE THE SPACE",
  ctaHref = "/about",
  imageSrc = "https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q7xUJ84nzntdXaoGOfrPBWmAT3FATwBo7xDq-G3zBGIUwCxQO-G84COCgKvnEgZns77BSJ3SoyQMeeXVX7EnMlsUT8idUYwjbFkecnaZdn33IwdLI3itkw1ww6qj8EwievdxG5U6E8XhcFHi7YRaib7LxzBmkQuWzJXDGFKh3wzOpQfXNKCkEkOshzn6iVHqPs6yWDEV02RblthE1BTh-L2but1a0XW1_ha4G7jdj9nL-UDT45w4CQ",
  imageAlt = "Open-air terrace dining with warm amber lighting",
  reverse = false,
}: EditorialSectionProps) {
  return (
    <section
      style={{
        backgroundColor: "#16130b",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        overflow: "hidden",
      }}
    >
      <div
        style={{ maxWidth: "1320px", margin: "0 auto" }}
        className={`grid grid-cols-1 md:grid-cols-12 items-stretch gap-0`}
      >
        {/* Image */}
        <div
          className={`relative md:col-span-7 overflow-hidden ${
            reverse ? "md:order-2 md:ml-14" : "md:order-1 md:mr-14"
          }`}
          style={{ height: "clamp(300px, 55vw, 620px)" }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover img-cinematic transition-transform duration-1000 ease-out hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(22,19,11,0.5) 0%, transparent 45%)",
            }}
          />
        </div>

        {/* Text */}
        <div
          className={`md:col-span-5 flex flex-col justify-center pt-10 md:pt-0 ${
            reverse ? "md:order-1" : "md:order-2"
          }`}
        >
          {badge && (
            <p
              className="text-micro mb-8"
              style={{ color: "rgba(201,169,110,0.6)" }}
            >
              {badge}
            </p>
          )}

          <h3
            className="font-serif"
            style={{
              fontSize: "clamp(32px, 4.5vw, 60px)",
              color: "#ede8dd",
              lineHeight: 1.08,
              fontWeight: 400,
              letterSpacing: "-0.01em",
              marginBottom: "24px",
            }}
          >
            {title}
          </h3>

          <span className="brass-rule-dark mb-7" />

          <p
            className="font-sans"
            style={{
              fontSize: "13px",
              lineHeight: 1.9,
              color: "rgba(237,232,221,0.45)",
              marginBottom: "36px",
            }}
          >
            {description}
          </p>

          <Link href={ctaHref} className="btn-link-cream w-fit group">
            {ctaText}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
