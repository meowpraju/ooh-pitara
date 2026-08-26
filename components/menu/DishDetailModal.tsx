"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MenuItem } from "@/data/menu";
import { DietaryBadge } from "./DietaryBadge";
import { X, Sparkles, MessageCircle, Calendar } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function DishDetailModal({ item, onClose }: DishDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0a0906]/85 backdrop-blur-md animate-fade-up"
      style={{ animationDuration: "0.25s" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded border border-brass/40 bg-[#16130b] text-[#ede8dd] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0e0c07]/80 text-[#ede8dd] hover:text-[#c9a96e] border border-brass/30 transition-colors"
          aria-label="Close details"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Dish Image */}
        {item.image && (
          <div className="relative aspect-[16/9] w-full bg-[#0e0c07] overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover img-cinematic"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16130b] via-transparent to-transparent opacity-80" />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-brass/20 pb-5">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <DietaryBadge
                  type={item.dietary}
                  isSpicy={item.isSpicy}
                  isChefSpecial={item.isChefSpecial}
                  isSignature={item.isSignature}
                />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#ede8dd]">
                {item.name}
              </h3>
            </div>
            <span className="font-sans text-2xl font-medium text-[#c9a96e] shrink-0">
              {item.formattedPrice}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm font-sans font-light leading-relaxed text-[#ede8dd]/80">
            {item.description}
          </p>

          {/* Sommelier Pairing Note */}
          {item.pairing && (
            <div className="p-4 rounded bg-[#0e0c07] border border-brass/20 flex items-start gap-3 text-xs font-sans">
              <Sparkles className="h-4 w-4 text-[#c9a96e] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#c9a96e] block font-medium">
                  Chef & Sommelier Pairing
                </span>
                <p className="text-[#ede8dd]/80 italic mt-0.5">{item.pairing}</p>
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/reservations"
              onClick={() => {
                trackEvent("reservation_start", { source: "dish_modal", dishId: item.id });
                onClose();
              }}
              className="btn-cream w-full sm:w-auto justify-center"
            >
              <Calendar className="h-4 w-4" />
              <span>Reserve Table for this Dish</span>
            </Link>

            <a
              href={getWhatsAppUrl(
                `Hi Ooh Pitara, I'm interested in ordering/inquiring about the "${item.name}" dish for our upcoming visit.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "dish_modal", dishId: item.id })}
              className="btn-whatsapp w-full sm:w-auto justify-center"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
