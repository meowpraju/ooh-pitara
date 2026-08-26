import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Utensils, Wine, Music, Users, ArrowRight, MapPin, Calendar } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { Marquee } from "@/components/sections/Marquee";

export const metadata = {
  title: "About Our Story & Philosophy",
  description:
    "Discover the story behind Ooh Pitara Bar & Kitchen in Sanpada, Navi Mumbai. A treasure trove of Modern Indian cuisine, craft cocktail mixology, and nocturnal atmosphere.",
};

export default function AboutPage() {
  const pillars = [
    {
      icon: Utensils,
      title: "The Kitchen",
      tagline: "Heritage Reimagined",
      description:
        "We honour ancient Indian cooking techniques — slow charcoal dum, earthen pot infusions, coastal spice grinding — while introducing modern culinary finesse and delicate balance.",
    },
    {
      icon: Wine,
      title: "The Bar",
      tagline: "Botanical Alchemy",
      description:
        "Our cocktail cellar combines house-crafted botanical syrups, smoked spices, local Kokum infusions, and aged spirits into balanced nocturnal libations.",
    },
    {
      icon: Music,
      title: "The Rhythms",
      tagline: "Soulful Soundscapes",
      description:
        "From hypnotic acoustic Sufi renditions on breezy Thursday evenings to progressive deep house on weekend nights, sound is fundamental to the Pitara spirit.",
    },
    {
      icon: Users,
      title: "The Company",
      tagline: "Made for Lingering",
      description:
        "A hospitality ethos founded on warmth, unhurried dinners, and spaces designed for conversations that flow effortlessly into the midnight hours.",
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      {/* Hero Header */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-6 bg-tertiary/5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>THE PITARA PHILOSOPHY</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-on-surface tracking-tight leading-[1.1] mb-6">
            A treasure chest of flavours, rhythm, &amp; warmth.
          </h1>

          <p className="text-on-surface-variant text-base sm:text-lg font-sans font-light leading-relaxed">
            In Indian tradition, a <em>&apos;Pitara&apos;</em> is a treasured box overflowing with precious memories, rare trinkets, and unexpected surprises. 
            At Ooh Pitara Bar &amp; Kitchen, we opened this box to create an oasis where modern Indian flavours, nocturnal cocktails, and soulful company meet in Sanpada, Navi Mumbai.
          </p>
        </div>
      </section>

      {/* Main Feature Image Collage */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 relative h-[450px] md:h-[550px] border border-brass/40 overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw"
              alt="Intimate nocturnal dining hall of Ooh Pitara with amber lighting"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-5 relative h-[450px] md:h-[550px] border border-brass/40 overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q7xUJ84nzntdXaoGOfrPBWmAT3FATwBo7xDq-G3zBGIUwCxQO-G84COCgKvnEgZns77BSJ3SoyQMeeXVX7EnMlsUT8idUYwjbFkecnaZdn33IwdLI3itkw1ww6qj8EwievdxG5U6E8XhcFHi7YRaib7LxzBmkQuWzJXDGFKh3wzOpQfXNKCkEkOshzn6iVHqPs6yWDEV02RblthE1BTh-L2but1a0XW1_ha4G7jdj9nL-UDT45w4CQ"
              alt="Lush open-air rooftop terrace under the Navi Mumbai night sky"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* The 4 Pillars */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-28">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-secondary font-sans block mb-2">
            CORE ESSENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-on-surface tracking-tight">
            The Four Pillars of Pitara
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-surface-container p-8 border border-brass/30 hover:border-tertiary transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-full bg-tertiary/10 border border-brass/40 flex items-center justify-center text-tertiary mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-secondary block mb-1">
                    {pillar.tagline}
                  </span>
                  <h3 className="font-serif text-2xl text-on-surface mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant font-sans font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Typographic Marquee */}
      <Marquee />

      {/* The Space Narrative */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <span className="text-xs uppercase tracking-[0.25em] text-tertiary font-sans block mb-3">
              THE SANPADA VENUE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-on-surface mb-6 tracking-tight">
              Designed for unhurried evenings.
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant font-sans font-light leading-relaxed mb-6">
              Located conveniently off the Palm Beach Galleria stretch in Sector 19D Sanpada, Ooh Pitara features two distinct zones:
            </p>
            <div className="space-y-4 text-xs sm:text-sm font-sans mb-8">
              <div className="p-4 bg-surface-container border-l-2 border-tertiary">
                <strong className="text-on-surface block font-medium mb-1">
                  1. The Nocturnal Dining Room &amp; Brass Bar
                </strong>
                <span className="text-on-surface-variant">
                  Textured espresso timber, tactile aged brass accents, moody ambient lighting, and an intimate bar counter.
                </span>
              </div>
              <div className="p-4 bg-surface-container border-l-2 border-secondary">
                <strong className="text-on-surface block font-medium mb-1">
                  2. The Open-Air Terrace Lounge
                </strong>
                <span className="text-on-surface-variant">
                  Breezy rooftop tables surrounded by lush foliage and fairy string lights — perfect for Sufi nights and sundowners.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/reservations"
                className="inline-flex items-center space-x-2 bg-secondary-container text-on-surface hover:bg-secondary hover:text-on-secondary px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-colors border border-secondary/40"
              >
                <Calendar className="h-4 w-4" />
                <span>Reserve a Table</span>
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center space-x-1.5 text-xs font-sans uppercase tracking-widest text-tertiary hover:text-on-surface border-b border-brass pb-1"
              >
                <span>View Photo Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 relative aspect-square border border-brass/40 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80"
              alt="Cocktail Bar interior with aged brass and crystal glassware"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
