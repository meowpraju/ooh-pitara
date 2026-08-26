import React from "react";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 py-32 text-center bg-[#0a0906]">
      <div className="max-w-md mx-auto">
        <span
          className="text-micro mb-6 inline-block"
          style={{ color: "rgba(201, 169, 110, 0.7)", letterSpacing: "0.32em" }}
        >
          404 · Table Not Found
        </span>

        <h1
          className="font-serif text-5xl sm:text-6xl text-[#ede8dd] mb-4 tracking-tight leading-tight"
          style={{ fontWeight: 400 }}
        >
          Lost in the night?
        </h1>

        <div
          className="mx-auto my-6"
          style={{ width: "32px", height: "1px", backgroundColor: "rgba(201, 169, 110, 0.4)" }}
        />

        <p className="text-xs sm:text-sm text-[#ede8dd]/60 font-sans mb-10 leading-relaxed font-light">
          The page or dish you are looking for may have vanished into the nocturnal air.
          Allow us to guide you back to the sanctuary of Ooh Pitara.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <Link href="/" className="btn-cream justify-center">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Sanctuary</span>
          </Link>

          <Link href="/menu" className="btn-ghost-brass justify-center">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>Explore Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
