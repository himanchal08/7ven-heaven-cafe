export type MenuCategory =
  | "Classic Cakes"
  | "Exotic Cakes"
  | "Pastries & Brownies"
  | "Ice Cream"
  | "Café Savouries"
  | "Shakes & Coffee";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceInr: number;
  pricePrefix?: string;
  weightOrSize?: string;
  description: string;
  badge?: string;
  image: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  guests: string;
  startingPrice: string;
  badge: string;
  image: string;
  includes: string[];
}

export const MENU_CATEGORIES: readonly ("All" | MenuCategory)[] = [
  "All",
  "Classic Cakes",
  "Exotic Cakes",
  "Pastries & Brownies",
  "Ice Cream",
  "Café Savouries",
  "Shakes & Coffee",
] as const;

export const siteConfig = {
  brandName: "7ven Heaven",
  fullName: "7ven Heaven Cafe",
  tagline: "Heaven is one floor down.",
  established: 2018,
  city: "Jhansi",
  area: "Civil Lines",
  address: {
    line1: "1081, Semi Basement, Opposite Pramod Petrol Pump",
    line2: "Shivpuri Road, Civil Lines, Jhansi, UP 284001",
    full: "1081, Semi Basement, Opposite Pramod Petrol Pump, Shivpuri Road, Civil Lines, Jhansi, UP 284001",
    short: "1081, Semi Basement, Opp. Pramod Petrol Pump, Civil Lines, Jhansi",
    landmark:
      "Right opposite Pramod Petrol Pump on Shivpuri Road (easy two-wheeler & car pull-up access).",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=7ven+Heaven+Cafe+1081+Shivpuri+Road+Civil+Lines+Jhansi+284001",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=7ven+Heaven+Cafe+Civil+Lines+Jhansi+UP+284001&output=embed",
    geo: {
      latitude: 25.4484,
      longitude: 78.5685,
    },
  },
  contact: {
    phoneDisplay: "12345 67898",
    phoneInternational: "+91 12345 67898",
    phoneHref: "tel:+911234567898",
    whatsappNumber: "911234567898",
    whatsappPrefill: (message: string) =>
      `https://wa.me/911234567898?text=${encodeURIComponent(message)}`,
    swiggyUrl:
      "https://www.swiggy.com/city/jhansi/7ven-heaven-cafe-shivpuri-rd-civil-lines-rest104802",
  },
  hours: {
    openHour: 10,
    closeHour: 24,
    closeLabel: "12 AM",
    compact: "10 AM - 12 AM",
    fullRange: "10:00 AM - 12:00 AM",
    weekly: [
      { day: "Monday", hours: "10:00 AM - 12:00 AM" },
      { day: "Tuesday", hours: "10:00 AM - 12:00 AM" },
      { day: "Wednesday", hours: "10:00 AM - 12:00 AM" },
      { day: "Thursday", hours: "10:00 AM - 12:00 AM" },
      { day: "Friday", hours: "10:00 AM - 12:00 AM" },
      { day: "Saturday", hours: "10:00 AM - 12:00 AM" },
      { day: "Sunday", hours: "10:00 AM - 12:00 AM" },
    ],
  },
  menu: [
    {
      id: "pineapple-classic",
      name: "Pineapple Classic Cake",
      category: "Classic Cakes",
      priceInr: 650,
      weightOrSize: "500g",
      description:
        "Soft vanilla sponge layered with juicy golden pineapple compote and whipped cream rosettes.",
      badge: "Bestseller",
      image: "/images/wonders/wonder-04-pineapple.webp",
    },
    {
      id: "black-forest-classic",
      name: "Black Forest Classic Cake",
      category: "Classic Cakes",
      priceInr: 650,
      weightOrSize: "500g",
      description:
        "Moist chocolate sponge, whipped cream, dark chocolate shavings, and sweet cherries.",
      badge: "7th Wonder",
      image: "/images/wonders/wonder-07-black-forest.webp",
    },
    {
      id: "butterscotch-classic",
      name: "Butterscotch Classic Cake",
      category: "Classic Cakes",
      priceInr: 650,
      weightOrSize: "500g",
      description:
        "Caramelised praline crunch folded into rich butterscotch cream.",
      image: "/images/wonders/wonder-05-caramel-white-choco.webp",
    },
    {
      id: "mixed-berries-classic",
      name: "Mixed Berries Classic",
      category: "Classic Cakes",
      priceInr: 700,
      weightOrSize: "500g",
      description:
        "Tangy berry compote balanced with fluffy vanilla frosting.",
      image: "/images/wonders/wonder-06-mango-blueberry.webp",
    },
    {
      id: "chocolate-vanilla-fusion",
      name: "Chocolate Vanilla Fusion",
      category: "Classic Cakes",
      priceInr: 700,
      weightOrSize: "500g",
      description:
        "Half-and-half layered chocolate and vanilla sponge for split tables.",
      image: "/images/wonders/wonder-01-triple-chocolate.webp",
    },

    {
      id: "triple-chocolate",
      name: "Triple Chocolate Indulgence",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Dark, milk, and white chocolate ganache layered over dense cocoa sponge.",
      badge: "Our pick",
      image: "/images/wonders/wonder-01-triple-chocolate.webp",
    },
    {
      id: "red-velvet",
      name: "Red Velvet Cake",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Plush cocoa-kissed crimson sponge with tangy, silky cream cheese frosting.",
      badge: "Fan fave",
      image: "/images/wonders/wonder-02-red-velvet.webp",
    },
    {
      id: "refreshing-paan",
      name: "Refreshing Paan Exotic",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Aromatic sweet paan cream finished with rose petals and gulkand notes.",
      badge: "Unique",
      image: "/images/wonders/wonder-03-paan.webp",
    },
    {
      id: "caramel-white-choco",
      name: "Caramel White Choco Chip",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Salted-caramel glaze, velvety cream, and crisp white chocolate chips in every slice.",
      image: "/images/wonders/wonder-05-caramel-white-choco.webp",
    },
    {
      id: "mango-blueberry",
      name: "Mango & Blueberry Exotic",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Bright tropical mango paired with tart blueberry compote.",
      badge: "Seasonal",
      image: "/images/wonders/wonder-06-mango-blueberry.webp",
    },
    {
      id: "lychee-exotic",
      name: "Lychee Exotic Cake",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Light floral cream layered with chilled sweet lychee chunks.",
      image: "/images/wonders/wonder-03-paan.webp",
    },
    {
      id: "chocolate-caramel-exotic",
      name: "Chocolate Caramel Exotic",
      category: "Exotic Cakes",
      priceInr: 800,
      weightOrSize: "500g",
      description:
        "Rich chocolate sponge ribboned with slow-cooked golden caramel.",
      image: "/images/wonders/wonder-05-caramel-white-choco.webp",
    },

    {
      id: "dutch-truffle-pastry",
      name: "Dutch Truffle Pastry",
      category: "Pastries & Brownies",
      priceInr: 140,
      weightOrSize: "1 slice",
      description:
        "Glossy dark ganache slice, served chilled or slightly warmed.",
      image: "/images/garnish/chocolate-pastry-slice.webp",
    },
    {
      id: "red-velvet-pastry",
      name: "Red Velvet Pastry",
      category: "Pastries & Brownies",
      priceInr: 150,
      weightOrSize: "1 slice",
      description:
        "Single-serve crimson sponge with signature cream cheese swirl.",
      image: "/images/wonders/wonder-02-red-velvet.webp",
    },
    {
      id: "black-forest-pastry",
      name: "Black Forest Pastry",
      category: "Pastries & Brownies",
      priceInr: 110,
      weightOrSize: "1 slice",
      description: "Classic layered chocolate cream slice.",
      image: "/images/wonders/wonder-07-black-forest.webp",
    },
    {
      id: "warm-walnut-brownie",
      name: "Warm Walnut / Chocolate Brownie",
      category: "Pastries & Brownies",
      priceInr: 120,
      weightOrSize: "1 pc",
      description: "Fudgy crinkle-top brownie heated fresh at the counter.",
      image: "/images/garnish/walnut-brownie.webp",
    },
    {
      id: "sizzling-brownie",
      name: "Sizzling Brownie with Vanilla Ice Cream",
      category: "Pastries & Brownies",
      priceInr: 200,
      weightOrSize: "1 serving",
      description:
        "Warm chocolate brownie crowned with a chilled scoop and hot fudge pour.",
      badge: "Hot",
      image: "/images/garnish/walnut-brownie.webp",
    },

    {
      id: "ice-cream-scoops",
      name: "Ice Cream Scoops & Sundaes",
      category: "Ice Cream",
      priceInr: 90,
      pricePrefix: "From ",
      weightOrSize: "Scoop / Sundae",
      description:
        "Belgian Chocolate, Vanilla Bean, Strawberry, Butterscotch & Loaded Sundae Cups.",
      image: "/images/garnish/ice-cream-sundae.webp",
    },

    {
      id: "margherita-pizza",
      name: 'Classic Margherita Pizza (8")',
      category: "Café Savouries",
      priceInr: 200,
      weightOrSize: '8"',
      description: "Crisp crust, herbed tomato sauce, and bubbling mozzarella.",
      image: "/images/garnish/paneer-pizza.webp",
    },
    {
      id: "paneer-tikka-pizza",
      name: 'Veggie Overload / Paneer Tikka Pizza (8")',
      category: "Café Savouries",
      priceInr: 280,
      weightOrSize: '8"',
      description:
        "Bell peppers, sweet corn, onions, spiced paneer, and melted cheese.",
      image: "/images/garnish/paneer-pizza.webp",
    },
    {
      id: "cheese-blast-burger",
      name: "Crispy Veg / Cheese Blast Burger",
      category: "Café Savouries",
      priceInr: 145,
      weightOrSize: "1 pc",
      description:
        "Toasted bun, crunchy spiced patty, creamy dressing, and melted cheese slice.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "veg-cheese-sandwich",
      name: "Veg Cheese Grilled Sandwich",
      category: "Café Savouries",
      priceInr: 190,
      weightOrSize: "Triple layer",
      description:
        "Golden-pressed triple-layer sandwich stuffed with spiced veggies and cheese.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "alfredo-pasta",
      name: "Creamy White Sauce Alfredo Pasta",
      category: "Café Savouries",
      priceInr: 220,
      weightOrSize: "1 bowl",
      description:
        "Penne tossed in garlicky herb cream sauce with olives and sweet corn.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "arrabbiata-pasta",
      name: "Red Sauce Arrabbiata Pasta",
      category: "Café Savouries",
      priceInr: 210,
      weightOrSize: "1 bowl",
      description: "Slow-simmered spicy tomato-basil sauce over penne.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "garlic-bread-fries",
      name: "Cheesy Garlic Bread / Peri-Peri Fries",
      category: "Café Savouries",
      priceInr: 150,
      weightOrSize: "1 sharer",
      description: "Ideal table sharers with shakes.",
      image: "/images/photos/interior-wide.webp",
    },

    {
      id: "belgian-choco-shake",
      name: "Belgian Chocolate Thick Shake",
      category: "Shakes & Coffee",
      priceInr: 210,
      weightOrSize: "350 ml",
      description:
        "Thick velvety Belgian cocoa blended cold with rich chocolate drizzle.",
      image: "/images/photos/counter-display.webp",
    },
    {
      id: "oreo-crumble-shake",
      name: "Oreo Crumble Shake",
      category: "Shakes & Coffee",
      priceInr: 190,
      weightOrSize: "350 ml",
      description:
        "Crunchy chocolate cookie crumble spun into chilled creamy milk.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "cold-coffee",
      name: "Classic Cold Coffee with Ice Cream",
      category: "Shakes & Coffee",
      priceInr: 180,
      weightOrSize: "350 ml",
      description:
        "Thick café-blended iced coffee crowned with a chilled vanilla scoop.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "strawberry-kitkat-shake",
      name: "Strawberry / KitKat Shake",
      category: "Shakes & Coffee",
      priceInr: 200,
      weightOrSize: "350 ml",
      description:
        "Choose bright strawberry cream or crispy KitKat wafer thick shake.",
      image: "/images/photos/interior-wide.webp",
    },
    {
      id: "mint-mojito-iced-tea",
      name: "Mint Mojito / Peach Iced Tea",
      category: "Shakes & Coffee",
      priceInr: 140,
      weightOrSize: "350 ml",
      description:
        "Crisp garden mint cooler or chilled peach iced tea brewed fresh.",
      image: "/images/photos/interior-wide.webp",
    },
  ] as MenuItem[],
  cateringPackages: [
    {
      id: "house-party-box",
      name: "The House Party Box",
      guests: "15 - 25 Guests",
      startingPrice: "From ₹2,499",
      badge: "Popular",
      image: "/images/photos/counter-display.webp",
      includes: [
        "1 kg Exotic Cake (choice of Triple Chocolate, Red Velvet, or Paan Exotic)",
        "12 Warm Chocolate Brownie Bites",
        "12 Veg Cheese Grilled Sandwich Halves",
        "Candles, cake knife & serving napkins packed ready",
      ],
    },
    {
      id: "birthday-celebration-spread",
      name: "Birthday & Theme Celebration Spread",
      guests: "30 - 60 Guests",
      startingPrice: "From ₹5,499",
      badge: "Bestseller",
      image: "/images/photos/piping-inscription.webp",
      includes: [
        "2 kg Custom Theme or Edible Photo Cake (100% eggless)",
        "24 Assorted Mini Pastries / Cupcakes",
        "24 Crispy Mini Burgers or Savoury Puffs",
        "Custom colour-matched cake topper & return treat boxes",
      ],
    },
    {
      id: "weddings-corporate-gifting",
      name: "Weddings, Sangeet & Corporate Gifting",
      guests: "60 - 300+ Guests",
      startingPrice: "Custom Quote",
      badge: "Bespoke",
      image: "/images/photos/boxing-cake.webp",
      includes: [
        "2-tier or 3-tier sculptural celebration cake",
        "Curated dessert counter (brownies, pastry bites, ice cream sundae bar)",
        "Ribbon-tied festive gift boxes for wedding guests or office teams",
        "Scheduled delivery across Civil Lines, Sipri, Sadar Bazar & Jhansi Cantt",
      ],
    },
  ] as CateringPackage[],
  testimonials: [
    {
      quote:
        "Picked up a Triple Chocolate cake at 10:30 PM for a surprise birthday in Civil Lines. Super fresh sponge, rich ganache, and zero overly sweet icing.",
      author: "Riya S.",
      location: "Civil Lines, Jhansi",
    },
    {
      quote:
        "Refreshing Paan Exotic sounded unusual at first, and it ended up being the fastest-finished cake at our family dinner. Easily our regular spot now.",
      author: "Tarun A.",
      location: "Jhansi",
    },
    {
      quote:
        "Great place to hang out with friends for warm brownies, shakes, and grilled sandwiches after coaching. Cozy seating and genuinely friendly staff.",
      author: "Neha V.",
      location: "Jhansi",
    },
    {
      quote:
        "Ordered a 2 kg custom birthday cake for my dad's 60th. Exact weight, neat lettering, and ready right on time when we drove up Shivpuri Road.",
      author: "Ankit M.",
      location: "Jhansi",
    },
    {
      quote:
        "Red Velvet cream cheese and cold coffee after late tuition is our ritual. Easily the coziest semi-basement spot in Civil Lines.",
      author: "Priya K.",
      location: "Sadar Bazar, Jhansi",
    },
  ],
  faqs: [
    {
      q: "Are all your cakes 100% eggless?",
      a: "Yes. Every classic, exotic, and custom celebration cake at 7ven Heaven Cafe is 100% eggless and vegetarian, baked for a soft, moist crumb.",
    },
    {
      q: "How late are you open for midnight birthday cakes?",
      a: "Our Civil Lines counter stays open daily until 12:00 AM so you can grab last-minute birthday cakes, brownies, ice cream, and shakes. For guaranteed flavour availability after 10 PM, drop us a quick WhatsApp message earlier in the evening.",
    },
    {
      q: "How far ahead should I book a custom or multi-tier cake?",
      a: "Standard classic and exotic cakes (500g & 1 kg) are available daily or within a few hours. For photo cakes, sculpted fondant themes, or 2 kg+ multi-tier cakes, please reach out 24-48 hours ahead.",
    },
    {
      q: "Is my order confirmed when I submit the form?",
      a: "Submitting the form sends your request directly to our counter team. Your slot is officially locked once we confirm design, exact weight, and timing on WhatsApp (+91 12345 67898).",
    },
    {
      q: "Do you offer delivery in Jhansi?",
      a: "Yes. You can order direct local pickup from Civil Lines, arrange local cake delivery via WhatsApp for larger celebration orders, or order our everyday menu on Swiggy.",
    },
    {
      q: "What about nut allergies and ingredient details?",
      a: "Let us know about any allergies in the order form or at the counter. While we can prepare nut-free cakes on request, our kitchen handles almonds, walnuts, hazelnuts, and pistachios daily, so trace cross-contact is possible.",
    },
  ],
} as const;

export function formatInrPrice(
  item: Pick<MenuItem, "priceInr" | "pricePrefix">
): string {
  const formatted = `₹${item.priceInr.toLocaleString("en-IN")}`;
  return item.pricePrefix ? `${item.pricePrefix}${formatted}` : formatted;
}
