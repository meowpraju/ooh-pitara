import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brass" | "terracotta" | "dark" | "outline" | "subtle";
  size?: "sm" | "md";
}

export function Badge({
  children,
  className,
  variant = "brass",
  size = "md",
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center uppercase tracking-widest font-sans font-medium transition-colors";

  const sizeStyles = {
    sm: "text-[10px] px-2 py-0.5 tracking-wider",
    md: "text-xs px-3 py-1 tracking-widest",
  };

  const variantStyles = {
    brass: "border border-tertiary text-tertiary bg-tertiary/5",
    terracotta: "border border-secondary text-secondary bg-secondary/10",
    dark: "bg-surface-container text-on-surface border border-outline-variant/40",
    outline: "border border-outline-variant/60 text-on-surface-variant",
    subtle: "bg-surface-container-high text-on-surface-variant text-[11px]",
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
