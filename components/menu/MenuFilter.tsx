"use client";

import React from "react";
import { menuCategories } from "@/data/menu";

interface MenuFilterProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  dietaryFilter: "all" | "veg" | "non-veg";
  onSelectDietary: (filter: "all" | "veg" | "non-veg") => void;
}

export function MenuFilter({
  activeCategory,
  onSelectCategory,
  dietaryFilter,
  onSelectDietary,
}: MenuFilterProps) {
  return (
    <div className="space-y-6 mb-12">
      {/* Category Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-none border-b border-outline-variant/30">
        <button
          onClick={() => onSelectCategory("all")}
          className={`px-5 py-2.5 text-xs uppercase tracking-widest font-sans whitespace-nowrap transition-all duration-300 border-b-2 -mb-[2px] ${
            activeCategory === "all"
              ? "border-tertiary text-tertiary font-semibold"
              : "border-transparent text-on-surface-variant hover:text-on-surface"
          }`}
        >
          All Categories
        </button>
        {menuCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-5 py-2.5 text-xs uppercase tracking-widest font-sans whitespace-nowrap transition-all duration-300 border-b-2 -mb-[2px] ${
              activeCategory === cat.id
                ? "border-tertiary text-tertiary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Dietary Quick Toggle Pills */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <div className="flex items-center space-x-2 text-xs font-sans">
          <span className="text-on-surface-variant uppercase tracking-wider mr-2 text-[11px]">
            Filter by:
          </span>
          <button
            onClick={() => onSelectDietary("all")}
            className={`px-3 py-1.5 rounded-full border text-xs tracking-wider transition-colors ${
              dietaryFilter === "all"
                ? "border-tertiary bg-tertiary/10 text-tertiary font-medium"
                : "border-outline-variant/40 text-on-surface-variant hover:text-on-surface"
            }`}
          >
            All Dishes
          </button>
          <button
            onClick={() => onSelectDietary("veg")}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-xs tracking-wider transition-colors ${
              dietaryFilter === "veg"
                ? "border-emerald-500 bg-emerald-950/30 text-emerald-400 font-medium"
                : "border-outline-variant/40 text-on-surface-variant hover:text-emerald-400"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Vegetarian</span>
          </button>
          <button
            onClick={() => onSelectDietary("non-veg")}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-xs tracking-wider transition-colors ${
              dietaryFilter === "non-veg"
                ? "border-rose-500 bg-rose-950/30 text-rose-400 font-medium"
                : "border-outline-variant/40 text-on-surface-variant hover:text-rose-400"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            <span>Non-Veg</span>
          </button>
        </div>
      </div>
    </div>
  );
}
