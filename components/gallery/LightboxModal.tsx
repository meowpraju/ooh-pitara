"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage } from "@/data/gallery";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxModalProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  image,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    if (image) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [image, onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4 md:p-8"
        onClick={onClose}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container border border-brass/50 text-on-surface hover:text-tertiary transition-colors"
          aria-label="Close Lightbox"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Previous Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container border border-brass/40 text-on-surface hover:text-tertiary transition-colors"
          aria-label="Previous Image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Next Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container border border-brass/40 text-on-surface hover:text-tertiary transition-colors"
          aria-label="Next Image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Image Content Container */}
        <div
          className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden border border-brass/60 bg-surface-container-lowest">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1200px) 90vw, 1200px"
              className="object-contain"
            />
          </div>

          <div className="mt-4 text-center max-w-xl">
            <span className="text-xs uppercase tracking-widest text-secondary font-sans block mb-1">
              {image.categoryLabel}
            </span>
            <h3 className="font-serif text-2xl text-on-surface mb-1">
              {image.title}
            </h3>
            <p className="text-xs text-on-surface-variant font-sans font-light">
              {image.description}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
