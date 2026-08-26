export interface RestaurantInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  location: string;
  suburb: string;
  city: string;
  fullAddress: string;
  landmark: string;
  phone: string;
  displayPhone: string;
  email: string;
  whatsappNumber: string;
  whatsappPrefilledMessage: string;
  googleMapsUrl: string;
  googleMapsEmbedQuery: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  averageCostForTwo: string;
  cuisines: string[];
  features: string[];
  hours: {
    days: string;
    dinner: string;
    brunch?: string;
    closedOn?: string;
  };
  social: {
    instagram: string;
    facebook: string;
    zomato: string;
    tripadvisor?: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const restaurant: RestaurantInfo = {
  name: "Ooh Pitara Bar & Kitchen",
  shortName: "Ooh Pitara",
  tagline: "Modern Indian flavours, cocktails, music and good company in a space designed for lingering.",
  description:
    "Nestled in Sanpada, Navi Mumbai, Ooh Pitara Bar & Kitchen is a nocturnal haven marrying progressive Indian culinary heritage with craft cocktail alchemy, soulful ambient rhythms, and an enchanting terrace lounge.",
  location: "Sanpada, Navi Mumbai",
  suburb: "Sanpada",
  city: "Navi Mumbai",
  fullAddress: "Plot No. 18, Palm Beach Galleria Road, Sector 19D, Sanpada, Navi Mumbai, Maharashtra 400705",
  landmark: "Near Moraj Residency & Palm Beach Road Junction",
  phone: "+919820012345",
  displayPhone: "+91 98200 12345 / 022 2775 8899",
  email: "hello@oohpitara.in",
  whatsappNumber: "919820012345",
  whatsappPrefilledMessage: "Hi, I'd like to enquire about a table at Ooh Pitara.",
  googleMapsUrl: "https://maps.google.com/?q=Ooh+Pitara+Bar+%26+Kitchen+Sanpada+Navi+Mumbai",
  googleMapsEmbedQuery: "Ooh Pitara Bar & Kitchen, Sector 19D, Sanpada, Navi Mumbai",
  rating: 4.5,
  reviewCount: 478,
  priceRange: "₹₹₹",
  averageCostForTwo: "₹1,600 for two (approx.) with alcohol",
  cuisines: [
    "Modern Indian",
    "Progressive Regional",
    "Small Plates & Tapas",
    "Craft Cocktails",
    "Clay Oven & Grills",
  ],
  features: [
    "Open-Air Terrace Lounge",
    "Nocturnal Amber Cocktails Bar",
    "Live Sufi & Acoustic Nights",
    "Valet Parking Available",
    "Private Dining & Celebration Alcoves",
    "Artisanal House Infusions",
  ],
  hours: {
    days: "Tuesday – Sunday",
    dinner: "5:00 PM – 1:30 AM",
    brunch: "Saturday & Sunday: 12:30 PM – 4:00 PM",
    closedOn: "Monday",
  },
  social: {
    instagram: "https://instagram.com/oohpitara",
    facebook: "https://facebook.com/oohpitara",
    zomato: "https://www.zomato.com/mumbai/ooh-pitara-sanpada-navi-mumbai",
  },
  coordinates: {
    lat: 19.0688,
    lng: 73.0118,
  },
};
