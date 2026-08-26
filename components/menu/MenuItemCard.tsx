"use client";

import React from "react";
import Image from "next/image";
import { MenuItem } from "@/data/menu";
import { DietaryBadge } from "./DietaryBadge";
import { Sparkles, Eye } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
  onSelect?: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onSelect }: MenuItemCardProps) {
  return (
    <div
      onClick={() => onSelect && onSelect(item)}
      className={`bg-surface-container p-5 sm:p-6 border border-brass/30 hover:border-tertiary/70 transition-all duration-300 flex flex-col justify-between group ${
        onSelect ? "cursor-pointer active:scale-[0.99]" : ""
      }`}
    >
      <div>
        {/* Optional Image with quick inspect badge */}
        {item.image && (
          <div className="relative aspect-[16/10] mb-4 overflow-hidden bg-surface-container-high border border-outline-variant/20">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover img-cinematic group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {onSelect && (
              <div className="absolute inset-0 bg-[#0e0c07]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0e0c07]/85 border border-brass/40 text-[10px] uppercase tracking-wider text-[#c9a96e] font-sans font-medium">
                  <Eye className="h-3 w-3" />
                  <span>View Details</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* Header: Title & Badges */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <div className="flex items-center space-x-2 mb-1.5">
              <DietaryBadge
                type={item.dietary}
                isSpicy={item.isSpicy}
                isChefSpecial={item.isChefSpecial}
                isSignature={item.isSignature}
              />
            </div>
            <h4 className="font-serif text-xl sm:text-2xl text-on-surface group-hover:text-tertiary transition-colors">
              {item.name}
            </h4>
          </div>

          <span className="font-sans text-lg font-medium text-tertiary shrink-0">
            {item.formattedPrice}
          </span>
        </div>

        {/* Description */}
        <p className="text-on-surface-variant text-xs sm:text-sm font-sans font-light leading-relaxed mb-4">
          {item.description}
        </p>
      </div>

      {/* Sommelier / Chef Pairing Note */}
      {item.pairing && (
        <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between text-[11px] font-sans text-on-surface-variant/80">
          <span className="uppercase tracking-wider text-tertiary/90">
            Pairing:
          </span>
          <span className="italic text-on-surface line-clamp-1">{item.pairing}</span>
        </div>
      )}
    </div>
  );
}
