export interface GalleryImage {
  id: string;
  title: string;
  category: "all" | "ambience" | "food" | "cocktails" | "terrace" | "events";
  categoryLabel: string;
  src: string;
  alt: string;
  description: string;
  span?: "tall" | "wide" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    id: "gal-1",
    title: "The Main Dining Room",
    category: "ambience",
    categoryLabel: "Ambience",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhThf_IUv1BwqXz8q3ki5d0KEkHDabV2uX_Xi56AMootH9xAViexndIpvg6c7HUzJ4lcYWaX9OutNYV83ASCpbvzIG3yzSnqvZPc-knL5BuwFupWuPewQvvctBH3J-MgHfaNiJLLmEoARct-GJmestJt0MrZw46iddeZ1Hopk1Ad0Jmwh3Xx_p7Z7TlQbeUO0pIF0oLvj_I4gGBSu050U_KycfV0x2Znkt4iBmAYgAlCvVM3lHpfhhw",
    alt: "Warm amber lighting illuminating espresso wood finishes and brass accents in the dining area",
    description: "Tactile luxury, dim ambient sconces, and custom brass partitions designed for intimate conversations.",
    span: "wide",
  },
  {
    id: "gal-2",
    title: "Open-Air Terrace Lounge",
    category: "terrace",
    categoryLabel: "Terrace",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q7xUJ84nzntdXaoGOfrPBWmAT3FATwBo7xDq-G3zBGIUwCxQO-G84COCgKvnEgZns77BSJ3SoyQMeeXVX7EnMlsUT8idUYwjbFkecnaZdn33IwdLI3itkw1ww6qj8EwievdxG5U6E8XhcFHi7YRaib7LxzBmkQuWzJXDGFKh3wzOpQfXNKCkEkOshzn6iVHqPs6yWDEV02RblthE1BTh-L2but1a0XW1_ha4G7jdj9nL-UDT45w4CQ",
    alt: "Lively outdoor terrace dining under warm string lights surrounded by lush planters",
    description: "An intimate rooftop escape overlooking the Navi Mumbai skyline with breeze and botanical charm.",
    span: "tall",
  },
  {
    id: "gal-3",
    title: "Signature Pepper Garlic Chicken",
    category: "food",
    categoryLabel: "Culinary",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4KO3oqTnEwOIbqZFV9kcvaNpM9g7nAIxpXXjOaCHdzDF_99WJ80I-YkW_ILALof9iJQ5pNbVE3Lai6yBGC3UeG0aKLkIbrqW-A07NtWugnFXRK--rBuRN0P6YjEYFRxT1X4XosLh9XYe1k2BS18amVY_F9bXCtamZsW-gkQu2009NKY1xuKkmF5NySWW1J_pKDG8Fb30IaPRTVy60jZm1q1gKjA1s_0wlHUfIGM-QZGp-15vP9xdCbQ",
    alt: "High-end editorial close-up of Pepper Garlic Chicken on rustic stoneware with curry leaf garnish",
    description: "Bold coastal pepper glaze roasted with crispy whole garlic cloves.",
    span: "normal",
  },
  {
    id: "gal-4",
    title: "Nocturnal Craft Cocktails",
    category: "cocktails",
    categoryLabel: "Cocktails",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB59aVtYUiifkj_aLHz-f7T317F5YFwo2_GH17bgUPay5RnKvZ3uZ9KMfopW07m0JyMHFKeNYs_P8tqHAhapi4zYEElqECL-fswzSLyuhX0XvQ_5t5s9I-WLwPC6nDUq7I-Okg0GjG1SpSkFYVXJViDqmrbZNJfbmS-XBL2hCeSd-_j_2IWCRWU-GP-rq0XjkXPRegMaFxwvhdx9CkLwKUyfulLFjuJs4SNBBS-xUpVFL2xhPZMKsbDuQ",
    alt: "Amber glowing cocktail in crystal cut glass with orange peel and thyme garnish",
    description: "House-infused botanical spirits and clarified cordials served with hand-cut crystal ice.",
    span: "normal",
  },
  {
    id: "gal-5",
    title: "Live Sufi & Acoustic Evening",
    category: "events",
    categoryLabel: "Events",
    src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    alt: "Live acoustic musicians performing under warm stage lights",
    description: "Soulful rhythms and timeless poetry every Thursday on the terrace.",
    span: "normal",
  },
  {
    id: "gal-6",
    title: "Charcoal Clay Oven Grills",
    category: "food",
    categoryLabel: "Culinary",
    src: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1200&q=80",
    alt: "Tandoori chicken skewers sizzling fresh out of the clay oven",
    description: "Overnight marinades cooked over glowing wood charcoal.",
    span: "wide",
  },
  {
    id: "gal-7",
    title: "The Brass Bar Counter",
    category: "ambience",
    categoryLabel: "Ambience",
    src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
    alt: "Atmospheric cocktail bar counter with backlit liquor bottles and brass details",
    description: "Where our mixologists craft house syrups, botanical extracts, and classic pours.",
    span: "tall",
  },
  {
    id: "gal-8",
    title: "Celebration Evenings",
    category: "events",
    categoryLabel: "Events",
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    alt: "Group of friends cheering drinks during a birthday celebration",
    description: "Intimate private alcoves and rooftop tables tailored for birthdays and anniversaries.",
    span: "normal",
  },
];
