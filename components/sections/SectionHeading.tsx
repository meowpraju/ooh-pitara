import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div className={cn("flex flex-col mb-12 max-w-3xl", alignStyles[align], className)}>
      {badge && (
        <span className="inline-block text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-on-surface tracking-tight leading-[1.15]",
          titleClassName
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-on-surface-variant font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
