"use client";

import React from "react";
import { Sparkles, Wine, Sun, GlassWater } from "lucide-react";
import { SEATING_OPTIONS } from "@/lib/constants";

interface SeatingSelectorProps {
  seatingArea: string;
  onChange: (area: "any" | "indoor" | "terrace" | "bar") => void;
}

export function SeatingSelector({ seatingArea, onChange }: SeatingSelectorProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "wine":
        return <Wine className="h-4 w-4" />;
      case "sun":
        return <Sun className="h-4 w-4" />;
      case "glass":
        return <GlassWater className="h-4 w-4" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-sans uppercase tracking-widest text-on-surface">
        Seating Area Preference
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SEATING_OPTIONS.map((opt) => {
          const isSelected = seatingArea === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                onChange(opt.id as "any" | "indoor" | "terrace" | "bar")
              }
              className={`p-4 text-left border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "border-tertiary bg-tertiary/10 text-on-surface shadow-[0_0_15px_rgba(228,194,134,0.15)]"
                  : "border-outline-variant/30 bg-surface-container text-on-surface-variant hover:border-brass/40 hover:text-on-surface"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-serif text-base text-on-surface font-medium flex items-center space-x-2">
                  <span className={isSelected ? "text-tertiary" : "text-on-surface-variant"}>
                    {getIcon(opt.icon)}
                  </span>
                  <span>{opt.title}</span>
                </span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                )}
              </div>
              <p className="text-xs text-on-surface-variant/80 font-sans font-light">
                {opt.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
