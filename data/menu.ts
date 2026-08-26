export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  formattedPrice: string;
  category: string;
  dietary: "veg" | "non-veg" | "vegan" | "egg";
  isSignature?: boolean;
  isSpicy?: boolean;
  isChefSpecial?: boolean;
  image?: string;
  pairing?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    title: "Small Plates & Starters",
    subtitle: "Tapas & Flavours to Begin",
    tagline: "Designed for sharing, lingering, and sparking conversation.",
    items: [
      {
        id: "starter-1",
        name: "Pepper Garlic Chicken",
        description:
          "Tender morsels of chicken glazed in black pepper reduction, roasted crispy garlic slivers, and tempered coastal curry leaves.",
        price: 550,
        formattedPrice: "₹550",
        category: "starters",
        dietary: "non-veg",
        isSignature: true,
        isSpicy: true,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuC4KO3oqTnEwOIbqZFV9kcvaNpM9g7nAIxpXXjOaCHdzDF_99WJ80I-YkW_ILALof9iJQ5pNbVE3Lai6yBGC3UeG0aKLkIbrqW-A07NtWugnFXRK--rBuRN0P6YjEYFRxT1X4XosLh9XYe1k2BS18amVY_F9bXCtamZsW-gkQu2009NKY1xuKkmF5NySWW1J_pKDG8Fb30IaPRTVy60jZm1q1gKjA1s_0wlHUfIGM-QZGp-15vP9xdCbQ",
        pairing: "Smoked Old Fashioned",
      },
      {
        id: "starter-2",
        name: "Truffle Mushroom Kulcha",
        description:
          "Mini crisp tandoor-baked kulchas stuffed with wild porcini, cremini mushrooms, finished with aromatic truffle butter and micro herbs.",
        price: 420,
        formattedPrice: "₹420",
        category: "starters",
        dietary: "veg",
        isSignature: true,
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        pairing: "Pinot Noir",
      },
      {
        id: "starter-3",
        name: "Ghee Roast Mutton Boti",
        description:
          "Slow-cooked tender baby mutton chunks tossed in Kundapur-style spiced byadgi chilli masala and pure organic bilona ghee.",
        price: 680,
        formattedPrice: "₹680",
        category: "starters",
        dietary: "non-veg",
        isSignature: true,
        isSpicy: true,
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
        pairing: "Kokum Spiced Highball",
      },
      {
        id: "starter-4",
        name: "Avocado & Edamame Chaat",
        description:
          "Hass avocado cubes, sea-salted edamame, crisp lotus stem chips, tossed with sweet tamarind glaze, mint emulsion, and nylon sev.",
        price: 460,
        formattedPrice: "₹460",
        category: "starters",
        dietary: "veg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
        pairing: "Rhubarb & Rose Gin Fizz",
      },
      {
        id: "starter-5",
        name: "Prawns Thecha Crisp",
        description:
          "Succulent butterflied king prawns coated in spicy Kolhapuri green chilli thecha and roasted peanuts, served with tender coconut dip.",
        price: 690,
        formattedPrice: "₹690",
        category: "starters",
        dietary: "non-veg",
        isSpicy: true,
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "starter-6",
        name: "Burrata & Tomato Rasam Confit",
        description:
          "Fresh creamy artisan burrata seated on a slow-roasted heirloom tomato bed infused with tempered curry leaves and rasam spices.",
        price: 520,
        formattedPrice: "₹520",
        category: "starters",
        dietary: "veg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "grills",
    title: "Clay Oven & Grills",
    subtitle: "Charred by Fire & Charcoal",
    tagline: "Marinated overnight, roasted over embers in clay tandoors.",
    items: [
      {
        id: "grill-1",
        name: "Pitara Smoked Bhatti Tangdi",
        description:
          "Charcoal-roasted chicken drumsticks marinated in Kashmiri chilli, hung curd, and roasted garam masala, finished with smoked clove butter.",
        price: 580,
        formattedPrice: "₹580",
        category: "grills",
        dietary: "non-veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "grill-2",
        name: "Malai Broccoli & Gorgonzola",
        description:
          "Tender broccoli florets marinated in velvety cream cheese, roasted cardamom, and gorgonzola melt, charred over hot coals.",
        price: 460,
        formattedPrice: "₹460",
        category: "grills",
        dietary: "veg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "grill-3",
        name: "Kasundi Mustard Fish Tikka",
        description:
          "Fresh river sole fillet marinated in pungent Bengal kasundi mustard, crushed yellow mustard seeds, and ajwain oil.",
        price: 650,
        formattedPrice: "₹650",
        category: "grills",
        dietary: "non-veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "grill-4",
        name: "Tandoori Paneer Pesto Tikka",
        description:
          "Malai cottage cheese cubes infused with fresh basil-coriander pesto, charcoal-charred and served with spiced hung curd relish.",
        price: 480,
        formattedPrice: "₹480",
        category: "grills",
        dietary: "veg",
        image:
          "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "mains",
    title: "Mains & Curries",
    subtitle: "Heritage Recipes Reimagined",
    tagline: "Slow-simmered gravies that capture the soul of regional India.",
    items: [
      {
        id: "main-1",
        name: "Smoked Butter Chicken 'Pitara Style'",
        description:
          "Clay oven pulled chicken simmered in velvety San Marzano tomato gravy with fenugreek butter, smoked with cinnamon charcoal.",
        price: 640,
        formattedPrice: "₹640",
        category: "mains",
        dietary: "non-veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "main-2",
        name: "24-Hour Dal Pitara (Dal Makhani)",
        description:
          "Organic black lentils slow-cooked overnight over glowing charcoal with churned white butter and mild Kashmiri spices.",
        price: 460,
        formattedPrice: "₹460",
        category: "mains",
        dietary: "veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "main-3",
        name: "Nalli Rogan Josh",
        description:
          "Melt-in-mouth slow-braised lamb shanks infused with ratanjot, Kashmiri dried ginger, and aromatic fennel bouquet.",
        price: 790,
        formattedPrice: "₹790",
        category: "mains",
        dietary: "non-veg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "main-4",
        name: "Paneer Lababdar Makhana",
        description:
          "Handmade cottage cheese batons tossed with toasted makhana in rich cashew and onion tomato masala.",
        price: 490,
        formattedPrice: "₹490",
        category: "mains",
        dietary: "veg",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "main-5",
        name: "Alleppey Coastal Prawn Curry",
        description:
          "Jumbo prawns poached in raw mango, turmeric, coconut milk and tempered mustard seed curry with fragrant curry leaves.",
        price: 720,
        formattedPrice: "₹720",
        category: "mains",
        dietary: "non-veg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "biryani",
    title: "Dum Biryani & Artisanal Breads",
    subtitle: "Fragrant Grains & Clay Oven Breads",
    tagline: "Sealed in earthen pots with dough, baked to fragrant perfection.",
    items: [
      {
        id: "biryani-1",
        name: "Awadhi Gosht Dum Biryani",
        description:
          "Long grain aged basmati rice layered with marinated tender mutton, saffron strands, rose water, and kewra essence in sealed handi.",
        price: 740,
        formattedPrice: "₹740",
        category: "biryani",
        dietary: "non-veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "biryani-2",
        name: "Subz Tarkari Handi Biryani",
        description:
          "Garden vegetables, green peas, paneer and baby potatoes cooked with mint, brown onions, and saffron infused rice.",
        price: 520,
        formattedPrice: "₹520",
        category: "biryani",
        dietary: "veg",
        image:
          "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "bread-1",
        name: "Chilli Olive & Garlic Naan",
        description: "Tandoor charred sourdough naan topped with black olives, green chilli, and confit garlic.",
        price: 160,
        formattedPrice: "₹160",
        category: "biryani",
        dietary: "veg",
      },
      {
        id: "bread-2",
        name: "Chur Chur Malabar Parotta",
        description: "Flaky, layered multi-fold flaky bread crushed with clarified butter.",
        price: 140,
        formattedPrice: "₹140",
        category: "biryani",
        dietary: "veg",
      },
    ],
  },
  {
    id: "cocktails",
    title: "Signature Cocktails & Spirits",
    subtitle: "Nocturnal Alchemy & Infusions",
    tagline: "House cordials, botanical distillates, and classic cocktails reimagined.",
    items: [
      {
        id: "drink-1",
        name: "The Nocturnal Pitara",
        description:
          "Bourbon whiskey, smoked jaggery reduction, aromatic bitters, star anise mist, served over crystal clear ice rock.",
        price: 680,
        formattedPrice: "₹680",
        category: "cocktails",
        dietary: "vegan",
        isSignature: true,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuB59aVtYUiifkj_aLHz-f7T317F5YFwo2_GH17bgUPay5RnKvZ3uZ9KMfopW07m0JyMHFKeNYs_P8tqHAhapi4zYEElqECL-fswzSLyuhX0XvQ_5t5s9I-WLwPC6nDUq7I-Okg0GjG1SpSkFYVXJViDqmrbZNJfbmS-XBL2hCeSd-_j_2IWCRWU-GP-rq0XjkXPRegMaFxwvhdx9CkLwKUyfulLFjuJs4SNBBS-xUpVFL2xhPZMKsbDuQ",
      },
      {
        id: "drink-2",
        name: "Kokum & Kafir Lime Gin Highball",
        description:
          "Artisanal Indian gin, fresh Konkan kokum extract, kaffir lime leaf cordial, clarified tonic, rimmed with rock salt.",
        price: 620,
        formattedPrice: "₹620",
        category: "cocktails",
        dietary: "vegan",
        isSignature: true,
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "drink-3",
        name: "Saffron & Cardamom Mezcalita",
        description:
          "Smoky Mezcal, fresh pressed Valencia orange, saffron honey cordial, green cardamom smoke, black volcanic salt.",
        price: 740,
        formattedPrice: "₹740",
        category: "cocktails",
        dietary: "vegan",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "drink-4",
        name: "Tamarind & Bird's Eye Chilli Margarita",
        description:
          "Reposado Tequila, sour tamarind puree, fresh lime, agave nectar, flaming bird's eye chilli garnish.",
        price: 640,
        formattedPrice: "₹640",
        category: "cocktails",
        dietary: "vegan",
        isSpicy: true,
        image:
          "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "desserts",
    title: "Artisanal Desserts",
    subtitle: "Sweet Finales",
    tagline: "Modern interpretations of timeless festive Indian sweets.",
    items: [
      {
        id: "dessert-1",
        name: "Deconstructed Shahi Tukda",
        description:
          "Crisp brioche pain perdu, saffron rabri foam, pistachio praline, edible 24k gold leaf, and rose petal crunch.",
        price: 390,
        formattedPrice: "₹390",
        category: "desserts",
        dietary: "veg",
        isSignature: true,
        image:
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "dessert-2",
        name: "Dark Chocolate & Filter Coffee Fondant",
        description:
          "Molten 70% dark Belgian chocolate lava cake infused with Chikmagalur single-estate espresso, served with cardamom ice cream.",
        price: 440,
        formattedPrice: "₹440",
        category: "desserts",
        dietary: "egg",
        isChefSpecial: true,
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];
