import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  overlay?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className,
  aspectRatio = "aspect-[16/9]",
  overlay = true,
}: ParallaxImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-brass/30 group",
        aspectRatio,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 80vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
      )}
    </div>
  );
}
