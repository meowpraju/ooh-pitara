"use client";

import React from "react";
import { Calendar } from "lucide-react";

interface DateSelectorProps {
  date: string;
  onChange: (date: string) => void;
  error?: string;
}

export function DateSelector({ date, onChange, error }: DateSelectorProps) {
  // Generate next 14 available dates
  const dates: { dateStr: string; dayName: string; dayNumber: string; monthName: string; isMonday: boolean }[] = [];
  const today = new Date();

  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
    const dayNumber = String(d.getDate());
    const monthName = d.toLocaleDateString("en-US", { month: "short" });
    const isMonday = d.getDay() === 1;

    dates.push({ dateStr, dayName, dayNumber, monthName, isMonday });
  }

  return (
    <div className="space-y-3">
      <label className="block text-xs font-sans uppercase tracking-widest text-on-surface flex items-center space-x-2">
        <Calendar className="h-3.5 w-3.5 text-tertiary" />
        <span>Select Date</span>
      </label>

      {/* Horizontal scrolling date picker pills */}
      <div className="flex space-x-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-brass/20">
        {dates.map((item) => {
          const isSelected = date === item.dateStr;
          return (
            <button
              key={item.dateStr}
              type="button"
              disabled={item.isMonday}
              onClick={() => onChange(item.dateStr)}
              className={`flex-none w-20 py-3 px-2 flex flex-col items-center justify-center border text-center transition-all duration-200 ${
                item.isMonday
                  ? "opacity-30 border-outline-variant/20 cursor-not-allowed bg-surface-container-low"
                  : isSelected
                  ? "border-tertiary bg-tertiary/15 text-tertiary font-semibold shadow-[0_0_15px_rgba(228,194,134,0.2)]"
                  : "border-outline-variant/30 bg-surface-container text-on-surface-variant hover:border-brass/50 hover:text-on-surface"
              }`}
            >
              <span className="text-[10px] uppercase font-sans tracking-wider">
                {item.dayName}
              </span>
              <span className="font-serif text-xl my-0.5 text-on-surface">
                {item.dayNumber}
              </span>
              <span className="text-[9px] uppercase font-sans tracking-wider text-on-surface-variant/70">
                {item.isMonday ? "Closed" : item.monthName}
              </span>
            </button>
          );
        })}
      </div>

      {error && <p className="text-rose-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
