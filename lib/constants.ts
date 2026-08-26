import { restaurant } from "@/data/restaurant";

export const SITE_NAME = "Ooh Pitara Bar & Kitchen";
export const SITE_URL = "https://oohpitara.in";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const TIME_SLOTS = [
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
  "09:00 PM",
  "09:30 PM",
  "10:00 PM",
  "10:30 PM",
  "11:00 PM",
  "11:30 PM",
];

export const SEATING_OPTIONS = [
  {
    id: "any",
    title: "Best Available",
    description: "Let the host seat you at the best open table",
    icon: "sparkles",
  },
  {
    id: "indoor",
    title: "Main Dining Room",
    description: "Intimate nocturnal ambience with warm amber glow",
    icon: "wine",
  },
  {
    id: "terrace",
    title: "Open-Air Terrace",
    description: "Breezy rooftop under string lights & green planters",
    icon: "sun",
  },
  {
    id: "bar",
    title: "The Brass Bar Counter",
    description: "Front-row seats to cocktail alchemy & master mixologists",
    icon: "glass",
  },
];

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || restaurant.whatsappPrefilledMessage);
  return `https://wa.me/${restaurant.whatsappNumber}?text=${text}`;
}

export function generateRestaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    image: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q7xUJ84nzntdXaoGOfrPBWmAT3FATwBo7xDq-G3zBGIUwCxQO-G84COCgKvnEgZns77BSJ3SoyQMeeXVX7EnMlsUT8idUYwjbFkecnaZdn33IwdLI3itkw1ww6qj8EwievdxG5U6E8XhcFHi7YRaib7LxzBmkQuWzJXDGFKh3wzOpQfXNKCkEkOshzn6iVHqPs6yWDEV02RblthE1BTh-L2but1a0XW1_ha4G7jdj9nL-UDT45w4CQ",
    ],
    "@id": SITE_URL,
    url: SITE_URL,
    telephone: restaurant.phone,
    menu: `${SITE_URL}/menu`,
    acceptsReservations: "True",
    priceRange: "₹₹₹",
    servesCuisine: restaurant.cuisines,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.fullAddress,
      addressLocality: restaurant.suburb,
      addressRegion: "Maharashtra",
      postalCode: "400705",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.coordinates.lat,
      longitude: restaurant.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "17:00",
        closes: "01:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "12:30",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.rating,
      reviewCount: restaurant.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [restaurant.social.instagram, restaurant.social.facebook],
  };
}
