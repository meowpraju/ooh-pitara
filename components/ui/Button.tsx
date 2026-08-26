import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "terracotta" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  external,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans tracking-widest text-xs uppercase font-medium transition-all duration-300 select-none disabled:opacity-50 disabled:pointer-events-none group";

  const sizeStyles = {
    sm: "px-4 py-2 text-[11px]",
    md: "px-6 py-3 text-xs",
    lg: "px-8 py-4 text-xs tracking-[0.15em]",
  };

  const variantStyles = {
    primary:
      "bg-tertiary text-surface-container-lowest hover:bg-tertiary-fixed hover:shadow-[0_0_20px_rgba(228,194,134,0.3)] active:scale-[0.98]",
    secondary:
      "bg-secondary-container text-on-surface hover:bg-secondary hover:text-on-secondary active:scale-[0.98]",
    terracotta:
      "bg-secondary text-surface-container-lowest hover:bg-secondary-fixed active:scale-[0.98]",
    outline:
      "bg-transparent border border-tertiary text-on-surface hover:bg-tertiary hover:text-surface-container-lowest active:scale-[0.98]",
    ghost:
      "bg-transparent text-on-surface hover:text-tertiary hover:bg-surface-container/60",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
