"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface MenuSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function MenuSearch({ searchQuery, onSearchChange }: MenuSearchProps) {
  return (
    <div className="relative max-w-md w-full">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant/60" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search dishes, cocktails, ingredients..."
        className="w-full bg-surface-container border border-outline-variant/50 pl-11 pr-10 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-tertiary transition-colors"
      />
      {searchQuery && (
        <button
          onClick={() => onSearchChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
