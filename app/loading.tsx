import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0906]">
      <div className="flex flex-col items-center gap-6">
        <span
          className="font-serif text-2xl sm:text-3xl text-[#ede8dd] italic tracking-wider animate-pulse"
          style={{ fontWeight: 300 }}
        >
          Ooh Pitara
        </span>
        <div className="h-[2px] w-24 overflow-hidden rounded-full bg-[rgba(201,169,110,0.15)]">
          <div className="h-full w-12 rounded-full bg-[#c9a96e] animate-[marquee-scroll_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
