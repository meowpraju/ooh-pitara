"use client";

import React, { useState } from "react";
import Image from "next/image";
import { galleryImages, GalleryImage } from "@/data/gallery";
import { LightboxModal } from "./LightboxModal";
import { Expand, Sparkles } from "lucide-react";

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "ambience", label: "Ambience & Bar" },
    { id: "terrace", label: "Terrace Lounge" },
    { id: "food", label: "Culinary" },
    { id: "cocktails", label: "Cocktails" },
    { id: "events", label: "Events & Nights" },
  ];

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const handlePrev = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) =>
        prev === 0 ? filteredImages.length - 1 : (prev as number) - 1
      );
    }
  };

  const handleNext = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) =>
        prev === filteredImages.length - 1 ? 0 : (prev as number) + 1
      );
    }
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-none border-b border-brass/30 justify-start sm:justify-center">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              setActiveImageIndex(null);
            }}
            className={`px-5 py-2.5 text-xs uppercase tracking-widest font-sans whitespace-nowrap transition-all duration-300 border-b-2 -mb-[2px] ${
              selectedCategory === cat.id
                ? "border-tertiary text-tertiary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => setActiveImageIndex(idx)}
            className="group relative aspect-[4/3] cursor-pointer overflow-hidden border border-brass/40 bg-surface-container"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />

            {/* Hover overlay with brass info & expand icon */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
              <div className="flex justify-end">
                <span className="p-2 rounded-full bg-surface-container/80 backdrop-blur-sm border border-brass/40 text-tertiary">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-secondary font-sans block mb-1">
                  {img.categoryLabel}
                </span>
                <h4 className="font-serif text-xl text-on-surface mb-1">
                  {img.title}
                </h4>
                <p className="text-xs text-on-surface-variant line-clamp-2 font-sans font-light">
                  {img.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        image={
          activeImageIndex !== null ? filteredImages[activeImageIndex] : null
        }
        onClose={() => setActiveImageIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
