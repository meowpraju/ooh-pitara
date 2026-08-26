"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-32 text-center">
      <div className="max-w-md mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-rose-400 font-sans border border-rose-500/30 px-3.5 py-1 mb-6 inline-block bg-rose-950/20">
          EXPERIENCE INTERRUPTED
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl text-on-surface mb-4">
          Something went wrong.
        </h1>

        <p className="text-sm text-on-surface-variant font-sans mb-8 leading-relaxed font-light">
          An unexpected glitch occurred while loading this experience. Please try refreshing, or contact us if the issue persists.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            className="inline-flex items-center space-x-2 bg-secondary-container text-on-surface hover:bg-secondary hover:text-on-secondary px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-colors border border-secondary/40"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center space-x-2 border border-brass/50 text-on-surface hover:bg-tertiary hover:text-surface-container-lowest px-6 py-3.5 text-xs font-sans uppercase tracking-widest transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Go to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
