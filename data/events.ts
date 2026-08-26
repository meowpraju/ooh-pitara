export interface RestaurantEvent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "Live Music" | "Sufi Night" | "DJ & Beats" | "Sundowner" | "Special";
  dayOfWeek: string;
  dateStr?: string;
  time: string;
  performer?: string;
  entry: string;
  image: string;
  isFeatured?: boolean;
}

export const events: RestaurantEvent[] = [
  {
    id: "event-sufi-thursday",
    title: "Sufi & Ghazal Nights",
    subtitle: "Acoustic Soul Under the Stars",
    description:
      "Lose yourself in mesmerizing qawwalis, timeless ghazals, and soulful acoustic melodies performed live by guest artists on our open-air terrace.",
    category: "Sufi Night",
    dayOfWeek: "Every Thursday",
    time: "8:30 PM onwards",
    performer: "The Qalandar Collective",
    entry: "Table Reservation Recommended",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    isFeatured: true,
  },
  {
    id: "event-friday-grooves",
    title: "Nocturnal Grooves & Deep House",
    subtitle: "High-Energy Weekend Kickoff",
    description:
      "Transition from dinner to night vibes with curated deep house, afro-beats, and progressive tracks spun by resident DJs alongside signature cocktails.",
    category: "DJ & Beats",
    dayOfWeek: "Every Friday",
    time: "9:00 PM – 1:30 AM",
    performer: "DJ Varun & Guests",
    entry: "Cover charge applicable after 10 PM",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
    isFeatured: true,
  },
  {
    id: "event-saturday-bollywood",
    title: "Retro & Contemporary Bollywood Melodies",
    subtitle: "Live Unplugged Band",
    description:
      "An electric Saturday celebration featuring unplugged renditions of golden retro classics, 90s nostalgia, and contemporary chartbusters.",
    category: "Live Music",
    dayOfWeek: "Every Saturday",
    time: "8:45 PM – 12:30 AM",
    performer: "The Sanpada Unplugged Project",
    entry: "Table Reservation Mandatory",
    image:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80",
    isFeatured: false,
  },
  {
    id: "event-sunday-sundowner",
    title: "Golden Hour Sundowner & Jazz Brunch",
    subtitle: "Craft Cocktails & Breeze",
    description:
      "Wind down your weekend on the breezy rooftop with artisanal sangrias, bespoke gin infusions, and mellow jazz & lounge saxophone sets.",
    category: "Sundowner",
    dayOfWeek: "Every Sunday",
    time: "5:00 PM – 9:00 PM",
    performer: "Saxophonist Ryan & DJ Zen",
    entry: "Open Entry / A La Carte",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80",
    isFeatured: false,
  },
];
