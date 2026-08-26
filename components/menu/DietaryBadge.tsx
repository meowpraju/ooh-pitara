import React from "react";
import { Flame, Sparkles, Leaf } from "lucide-react";

interface DietaryBadgeProps {
  type: "veg" | "non-veg" | "vegan" | "egg";
  isSpicy?: boolean;
  isChefSpecial?: boolean;
  isSignature?: boolean;
}

export function DietaryBadge({
  type,
  isSpicy,
  isChefSpecial,
  isSignature,
}: DietaryBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5">
      {/* Standard Veg / Non-Veg Indian Restaurant Symbol */}
      {type === "veg" && (
        <span
          title="Vegetarian"
          className="inline-flex items-center justify-center h-4 w-4 border border-emerald-500 rounded-sm p-[2px]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </span>
      )}

      {type === "non-veg" && (
        <span
          title="Non-Vegetarian"
          className="inline-flex items-center justify-center h-4 w-4 border border-rose-600 rounded-sm p-[2px]"
        >
          <span className="h-0 w-0 border-x-[4px] border-x-transparent border-b-[8px] border-b-rose-600" />
        </span>
      )}

      {type === "vegan" && (
        <span
          title="Vegan / Plant Based"
          className="inline-flex items-center justify-center h-4 w-4 border border-teal-500 rounded-sm p-[1px] text-teal-400"
        >
          <Leaf className="h-3 w-3" />
        </span>
      )}

      {/* Spicy Indicator */}
      {isSpicy && (
        <span
          title="Spicy"
          className="text-rose-400 inline-flex items-center"
        >
          <Flame className="h-3.5 w-3.5 fill-rose-500" />
        </span>
      )}

      {/* Signature Tag */}
      {isSignature && (
        <span className="border border-brass px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-tertiary font-sans bg-tertiary/5">
          Signature
        </span>
      )}

      {/* Chef's Special Tag */}
      {isChefSpecial && (
        <span className="border border-secondary px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-secondary font-sans bg-secondary/10">
          Chef&apos;s Pick
        </span>
      )}
    </div>
  );
}
