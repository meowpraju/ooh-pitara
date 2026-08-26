"use client";

import React from "react";
import { Clock } from "lucide-react";
import { TIME_SLOTS } from "@/lib/constants";

interface TimeSelectorProps {
  time: string;
  onChange: (time: string) => void;
  selectedDate?: string;
  error?: string;
}

export function TimeSelector({
  time,
  onChange,
  selectedDate,
  error,
}: TimeSelectorProps) {
  // Split slots into Brunch / Dinner
  const dinnerSlots = TIME_SLOTS.filter((t) => !t.startsWith("12") && !t.startsWith("01") && !t.startsWith("02"));
  const brunchSlots = TIME_SLOTS.filter((t) => t.startsWith("12") || t.startsWith("01") || t.startsWith("02"));

  // Check if selectedDate is a weekend
  const isWeekend = selectedDate
    ? [0, 6].includes(new Date(selectedDate).getDay())
    : true;

  return (
    <div className="space-y-4">
      <label className="block text-xs font-sans uppercase tracking-widest text-on-surface flex items-center space-x-2">
        <Clock className="h-3.5 w-3.5 text-tertiary" />
        <span>Select Time Slot</span>
      </label>

      {/* Dinner Service */}
      <div>
        <span className="text-[10px] uppercase tracking-widest text-tertiary font-sans block mb-2">
          Dinner &amp; Bar Service (5:00 PM – Late)
        </span>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {dinnerSlots.map((slot) => {
            const isSelected = time === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => onChange(slot)}
                className={`py-2 px-2 text-xs font-sans text-center transition-all duration-200 border ${
                  isSelected
                    ? "border-tertiary bg-tertiary/15 text-tertiary font-medium shadow-[0_0_12px_rgba(228,194,134,0.2)]"
                    : "border-outline-variant/30 bg-surface-container text-on-surface-variant hover:border-brass/40 hover:text-on-surface"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Weekend Brunch */}
      {isWeekend && (
        <div className="pt-2">
          <span className="text-[10px] uppercase tracking-widest text-secondary font-sans block mb-2">
            Weekend Afternoon Brunch (12:30 PM – 4:00 PM)
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {brunchSlots.map((slot) => {
              const isSelected = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onChange(slot)}
                  className={`py-2 px-2 text-xs font-sans text-center transition-all duration-200 border ${
                    isSelected
                      ? "border-secondary bg-secondary/15 text-secondary font-medium shadow-[0_0_12px_rgba(255,181,159,0.2)]"
                      : "border-outline-variant/30 bg-surface-container text-on-surface-variant hover:border-secondary/40 hover:text-on-surface"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {error && <p className="text-rose-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
