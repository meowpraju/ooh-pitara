import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { MobileActionDock } from "@/components/ui/MobileActionDock";
import { generateRestaurantJsonLd, SITE_NAME, SITE_URL } from "@/lib/constants";
import { restaurant } from "@/data/restaurant";

export const viewport: Viewport = {
  themeColor: "#16130b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${restaurant.name} | Restaurant & Bar in Sanpada, Navi Mumbai`,
    template: `%s | ${restaurant.name}`,
  },
  description:
    "Ooh Pitara Bar & Kitchen in Sanpada, Navi Mumbai. Modern Indian cuisine, artisanal cocktails, live Sufi music, and an open-air terrace lounge designed for lingering.",
  keywords: [
    "Ooh Pitara",
    "Restaurant in Sanpada",
    "Bar and Kitchen Navi Mumbai",
    "Modern Indian Restaurant Mumbai",
    "Terrace Lounge Sanpada",
    "Cocktail Bar Navi Mumbai",
    "Live Music Sanpada",
    "Sufi Nights Navi Mumbai",
    "Best Restaurant Palm Beach Road",
  ],
  authors: [{ name: restaurant.name }],
  creator: restaurant.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${restaurant.name} | Modern Indian Bar & Kitchen, Sanpada`,
    description:
      "Modern Indian flavours, craft cocktails, live music, and good company in a nocturnal space designed for lingering.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw",
        width: 1200,
        height: 630,
        alt: "Ooh Pitara Bar & Kitchen interior nocturnal ambiance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${restaurant.name} | Sanpada, Navi Mumbai`,
    description:
      "Modern Indian flavours, craft cocktails, and an enchanting rooftop terrace in Sanpada, Navi Mumbai.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateRestaurantJsonLd();

  return (
    <html lang="en" className="dark">
      <head>
        {/* Preconnect & Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..800;1,400..800&family=Manrope:wght@200..800&display=swap"
          rel="stylesheet"
        />
        {/* Schema.org Restaurant JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-on-surface antialiased selection:bg-secondary selection:text-on-secondary relative min-h-screen flex flex-col font-sans">
        <SmoothScroll>
          <NoiseOverlay />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <MobileActionDock />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
