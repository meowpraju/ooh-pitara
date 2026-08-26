import React from "react";
import Image from "next/image";

interface HeroMediaProps {
  imageSrc?: string;
  altText?: string;
}

export function HeroMedia({
  imageSrc = "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw",
  altText = "Ooh Pitara Bar & Kitchen — nocturnal dining",
}: HeroMediaProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Image
        src={imageSrc}
        alt={altText}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center img-cinematic"
        style={{ opacity: 0.62 }}
      />

      {/* Single bottom fade — keeps sky legible, grounds the text */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#16130b] via-[#16130b]/30 to-transparent" />

      {/* Subtle radial vignette at edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, rgba(22,19,11,0.65) 100%)",
        }}
      />
    </div>
  );
}
