"use client";

import React from "react";
import { Users, Minus, Plus } from "lucide-react";

interface GuestSelectorProps {
  guests: number;
  onChange: (count: number) => void;
  error?: string;
}

export function GuestSelector({ guests, onChange, error }: GuestSelectorProps) {
  const handleDecrement = () => {
    if (guests > 1) onChange(guests - 1);
  };

  const handleIncrement = () => {
    if (guests < 20) onChange(guests + 1);
  };

  const commonGuestCounts = [2, 4, 6, 8];

  return (
    <div className="space-y-3">
      <label className="block text-xs font-sans uppercase tracking-widest text-on-surface flex items-center justify-between">
        <span className="flex items-center space-x-2">
          <Users className="h-3.5 w-3.5 text-tertiary" />
          <span>Number of Guests</span>
        </span>
        <span className="text-tertiary font-serif text-sm">
          {guests} {guests === 1 ? "Guest" : "Guests"}
        </span>
      </label>

      {/* Counter + Quick Select */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex items-center justify-between sm:justify-start border border-brass/40 bg-surface-container">
          <button
            type="button"
            onClick={handleDecrement}
            disabled={guests <= 1}
            aria-label="Decrease guests"
            className="p-3 text-on-surface hover:text-tertiary hover:bg-surface-container-high disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-12 text-center font-serif text-lg text-on-surface">
            {guests}
          </span>
          <button
            type="button"
            onClick={handleIncrement}
            disabled={guests >= 20}
            aria-label="Increase guests"
            className="p-3 text-on-surface hover:text-tertiary hover:bg-surface-container-high disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Quick pill options */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {commonGuestCounts.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => onChange(count)}
              className={`px-3.5 py-2.5 text-xs font-sans transition-colors border ${
                guests === count
                  ? "border-tertiary bg-tertiary/15 text-tertiary font-medium"
                  : "border-outline-variant/30 text-on-surface-variant hover:border-brass/40 hover:text-on-surface"
              }`}
            >
              {count} Guests
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-rose-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
