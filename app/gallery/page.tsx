import React from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Sparkles, Instagram, ArrowUpRight } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { trackEvent } from "@/lib/analytics";

export const metadata = {
  title: "Photo Gallery | Ambience, Food & Cocktails",
  description:
    "Explore the visual journey of Ooh Pitara Bar & Kitchen — from moody ambient dining rooms and breezy rooftop terrace to culinary masterpieces and signature cocktails in Sanpada.",
};

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brass/30 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>VISUAL ARCHIVE</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight">
              Moments at Pitara.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-on-surface-variant font-sans max-w-xl font-light">
              Step inside our nocturnal sanctuary. Glimpses of textured wood, aged brass, crafted cocktails, sizzling charcoal grills, and moonlit terrace dinners.
            </p>
          </div>

          <a
            href={restaurant.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-all duration-300 w-fit"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow @oohpitara</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Filterable Visual Grid */}
        <GalleryGrid />
      </div>
    </div>
  );
}
