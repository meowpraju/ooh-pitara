export interface Review {
  id: string;
  author: string;
  role: string;
  source: "Google" | "Zomato" | "Dineout" | "TripAdvisor";
  rating: number;
  date: string;
  comment: string;
  highlightDish?: string;
  avatarUrl?: string;
}

export const reviews: Review[] = [
  {
    id: "rev-1",
    author: "Rohan & Shruti Mehta",
    role: "Regular Guests · Sanpada",
    source: "Google",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Ooh Pitara has elevated the Navi Mumbai dining scene completely. The Pepper Garlic Chicken and Truffle Kulchas are out of this world, and the terrace ambience at night with warm amber lighting is unparalleled.",
    highlightDish: "Pepper Garlic Chicken & Truffle Kulcha",
  },
  {
    id: "rev-2",
    author: "Ananya Deshmukh",
    role: "Food & Cocktail Enthusiast",
    source: "Zomato",
    rating: 5,
    date: "1 month ago",
    comment:
      "One of the best cocktail bars in Navi Mumbai! 'The Nocturnal Pitara' cocktail is pure genius. The staff is attentive, the music playlist is tasteful, and the space feels truly luxurious without being pretentious.",
    highlightDish: "The Nocturnal Pitara Cocktail",
  },
  {
    id: "rev-3",
    author: "Vikram Singhania",
    role: "Private Event Host",
    source: "Google",
    rating: 5,
    date: "Last month",
    comment:
      "Hosted our anniversary dinner here on the rooftop terrace. The management orchestrated the evening seamlessly — the Dal Pitara and Awadhi Gosht Biryani received unanimous praise from all our 25 guests.",
    highlightDish: "Awadhi Gosht Dum Biryani",
  },
  {
    id: "rev-4",
    author: "Pooja Kulkarni",
    role: "Verified Diner",
    source: "Zomato",
    rating: 4.5,
    date: "3 weeks ago",
    comment:
      "Thursday Sufi nights are pure magic. Great acoustic clarity, soulful vibe, and fantastic small plates. Will definitely keep coming back!",
    highlightDish: "Malai Broccoli & Kokum Gin Highball",
  },
];
