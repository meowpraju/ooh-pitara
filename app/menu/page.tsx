"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { menuCategories, MenuItem } from "@/data/menu";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { MenuFilter } from "@/components/menu/MenuFilter";
import { MenuSearch } from "@/components/menu/MenuSearch";
import { DishDetailModal } from "@/components/menu/DishDetailModal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Sparkles, Calendar, Download, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const filteredCategories = useMemo(() => {
    return menuCategories
      .map((category) => {
        // Filter by category if selected
        if (activeCategory !== "all" && category.id !== activeCategory) {
          return null;
        }

        // Filter items
        const matchingItems = category.items.filter((item) => {
          // Dietary filter
          if (dietaryFilter === "veg" && item.dietary !== "veg" && item.dietary !== "vegan") {
            return false;
          }
          if (dietaryFilter === "non-veg" && item.dietary !== "non-veg" && item.dietary !== "egg") {
            return false;
          }

          // Search filter
          if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            const matchesName = item.name.toLowerCase().includes(q);
            const matchesDesc = item.description.toLowerCase().includes(q);
            const matchesPairing = item.pairing?.toLowerCase().includes(q);
            if (!matchesName && !matchesDesc && !matchesPairing) {
              return false;
            }
          }

          return true;
        });

        if (matchingItems.length === 0) return null;

        return {
          ...category,
          items: matchingItems,
        };
      })
      .filter(Boolean) as typeof menuCategories;
  }, [activeCategory, dietaryFilter, searchQuery]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-brass/30 pb-8 gap-6">
          <div>
            <span className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>THE CULINARY REPERTOIRE</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight">
              Food &amp; Bar Menu.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-on-surface-variant font-sans max-w-xl font-light">
              A thoughtful marriage of heritage Indian techniques, smoky charcoal grills, coastal curries, and artisanal cocktail craft.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/reservations"
              onClick={() => trackEvent("reservation_start", { source: "menu_header" })}
              className="btn-cream"
            >
              <Calendar className="h-4 w-4" />
              <span>Reserve Table</span>
            </Link>

            <a
              href={getWhatsAppUrl("Hi Ooh Pitara, please share your complete food and bar PDF menu.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask for PDF Menu</span>
            </a>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <MenuSearch
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        <MenuFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          dietaryFilter={dietaryFilter}
          onSelectDietary={setDietaryFilter}
        />

        {/* Category Sections */}
        {filteredCategories.length > 0 ? (
          <div className="space-y-20">
            {filteredCategories.map((category) => (
              <section key={category.id} id={category.id} className="scroll-mt-32">
                {/* Category Header */}
                <div className="mb-8 border-b border-brass/20 pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-on-surface tracking-tight">
                      {category.title}
                    </h2>
                    <p className="text-xs text-secondary font-sans uppercase tracking-widest mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="text-xs text-on-surface-variant/70 font-sans italic">
                    {category.tagline}
                  </span>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onSelect={setSelectedDish}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-surface-container border border-brass/30 p-8">
            <h3 className="font-serif text-2xl text-on-surface mb-2">
              No matching dishes found
            </h3>
            <p className="text-xs text-on-surface-variant font-sans mb-6">
              Try adjusting your search query or dietary filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setDietaryFilter("all");
                setSearchQuery("");
              }}
              className="text-xs font-sans uppercase tracking-widest text-tertiary border-b border-brass pb-1"
            >
              Reset All Filters
            </button>
          </div>
        )}
        {/* Dish Tasting Modal */}
        <DishDetailModal
          item={selectedDish}
          onClose={() => setSelectedDish(null)}
        />
      </div>
    </div>
  );
}
