import { assets } from "./assets";

export type LookbookCategory =
  | "All"
  | "Birthdays"
  | "Anniversary"
  | "Kids 3D & Theme"
  | "Photo Cakes"
  | "Multi-Tier";

export const LOOKBOOK_CATEGORIES: readonly LookbookCategory[] = [
  "All",
  "Birthdays",
  "Anniversary",
  "Kids 3D & Theme",
  "Photo Cakes",
  "Multi-Tier",
] as const;

export const LOOKBOOK_TAB_LABELS: Record<LookbookCategory, string> = {
  All: "ALL DESIGNS",
  Birthdays: "BIRTHDAYS",
  Anniversary: "ANNIVERSARY",
  "Kids 3D & Theme": "KIDS 3D & THEME",
  "Photo Cakes": "PHOTO CAKES",
  "Multi-Tier": "MULTI-TIER",
};

export interface LookbookDesign {
  id: string;
  num: string;
  title: string;
  category: Exclude<LookbookCategory, "All">;
  priceLabel: string;
  note: string;
  description: string;
  image: string;
  alt: string;
  isCutout: boolean;
  darkStage?: boolean;
  featured?: boolean;
  studioPreset: {
    sponge: string;
    frosting: string;
    topping: string;
    weight: string;
    inscription: string;
  };
}

export const CAKE_LOOKBOOK_DESIGNS: readonly LookbookDesign[] = [
  {
    id: "midnight-ganache-drip",
    num: "01",
    title: "Midnight Triple Ganache",
    category: "Birthdays",
    priceLabel: "FROM 500G · ₹800",
    note: "Change drip colour, gold leaf & piped name",
    description:
      "Glossy dark-chocolate drip poured thick over three 100% eggless cocoa layers, topped with hand-shaved curls and custom birthday piping.",
    image: assets.wonders.tripleChocolate.src,
    alt: assets.wonders.tripleChocolate.alt,
    isCutout: true,
    featured: true,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Triple Ganache",
      topping: "Chocolate Curls",
      weight: "500g",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "crimson-velvet-rosette",
    num: "02",
    title: "Crimson Velvet Rosette",
    category: "Anniversary",
    priceLabel: "FROM 500G · ₹800",
    note: "Swap velvet crumbs for pastel cream florals",
    description:
      "Plush red velvet sponge wrapped in whipped cream cheese rosettes and crushed ruby crumb - a Civil Lines anniversary favourite.",
    image: assets.wonders.redVelvet.src,
    alt: assets.wonders.redVelvet.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Red Velvet",
      frosting: "Cream Cheese",
      topping: "Velvet Crumbs",
      weight: "1 kg",
      inscription: "Happy Anniversary",
    },
  },
  {
    id: "piped-script-celebration",
    num: "03",
    title: "Piped Name & Heart Platter",
    category: "Birthdays",
    priceLabel: "1 KG · ₹1,450",
    note: "Pick your font colour, icing drip & candle",
    description:
      "Minimalist Korean-style buttercream finish hand-piped live to order at our B1 Civil Lines counter, ready even for 11 PM rescues.",
    image: assets.photos.pipingInscription.src,
    alt: assets.photos.pipingInscription.alt,
    isCutout: false,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Triple Ganache",
      topping: "Midnight Sprinkles",
      weight: "1 kg",
      inscription: "Happy 25th!",
    },
  },
  {
    id: "mango-blueberry-splash",
    num: "04",
    title: "Twin Splash Kids Theme",
    category: "Kids 3D & Theme",
    priceLabel: "FROM 1 KG · ₹1,550",
    note: "Add cartoon toppers, fondant stars or sprinkles",
    description:
      "Bright dual-glaze canvas loaded with fresh fruit and playful colour-blocked cream swirls - built to hold themed birthday toppers.",
    image: assets.wonders.mangoBlueberry.src,
    alt: assets.wonders.mangoBlueberry.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
      weight: "1 kg",
      inscription: "Happy Birthday Champ!",
    },
  },
  {
    id: "salted-caramel-crown",
    num: "05",
    title: "Golden Caramel & White Curl",
    category: "Anniversary",
    priceLabel: "FROM 500G · ₹800",
    note: "Custom biscuit topper, walnut crunch or pearls",
    description:
      "Slow-cooked amber salted caramel ribboned over fluffy vanilla sponge with ivory white chocolate curls and roasted crunch.",
    image: assets.wonders.caramelWhiteChoco.src,
    alt: assets.wonders.caramelWhiteChoco.alt,
    isCutout: true,
    darkStage: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Salted Caramel",
      topping: "Chocolate Curls",
      weight: "500g",
      inscription: "Forever Us",
    },
  },
  {
    id: "edible-photo-classic",
    num: "06",
    title: "Edible Sugar-Sheet Photo Cake",
    category: "Photo Cakes",
    priceLabel: "FROM 1 KG · ₹1,550",
    note: "Send any HD photo on WhatsApp + frame border",
    description:
      "Crisp food-grade edible sugar print sealed over chilled whipped vanilla cream and framed in custom rosette piping.",
    image: assets.photos.boxingCake.src,
    alt: assets.photos.boxingCake.alt,
    isCutout: false,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Midnight Sprinkles",
      weight: "1 kg",
      inscription: "Best Memories!",
    },
  },
  {
    id: "royal-paan-festive",
    num: "07",
    title: "Nawaabi Paan & Rose Vark",
    category: "Multi-Tier",
    priceLabel: "FROM 1.5 KG · CUSTOM",
    note: "Great for engagement, sangeet & family elders",
    description:
      "Our signature gulkand-pistachio paan cream dressed with dried damask rose petals and edible silver vark for Jhansi family feasts.",
    image: assets.wonders.paan.src,
    alt: assets.wonders.paan.alt,
    isCutout: true,
    darkStage: true,
    studioPreset: {
      sponge: "Sweet Paan",
      frosting: "Gulkand Cream",
      topping: "Rose Petals & Vark",
      weight: "1.5 kg+",
      inscription: "Warm Wishes",
    },
  },
  {
    id: "grand-two-tier-atelier",
    num: "08",
    title: "Two-Tier Celebration Tower",
    category: "Multi-Tier",
    priceLabel: "FROM 2 KG · CUSTOM",
    note: "Mix two flavours across tiers + venue delivery",
    description:
      "Sculptural double-tier celebration centerpiece boxed chilled from Civil Lines with dowel support and matching cupcake platters.",
    image: assets.photos.counterDisplay.src,
    alt: assets.photos.counterDisplay.alt,
    isCutout: false,
    featured: true,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Cream Cheese",
      topping: "Fresh Fruit & Cherries",
      weight: "Custom Tier",
      inscription: "Cheers To Us!",
    },
  },
  {
    id: "sunshine-pineapple-pinata",
    num: "09",
    title: "Sunny Pineapple Bento / Classic",
    category: "Kids 3D & Theme",
    priceLabel: "FROM 500G · ₹650",
    note: "Switch to comic-cake outline or rainbow dots",
    description:
      "Light golden pineapple soak with bright tropical glaze and glacé cherries - playful, crowd-pleasing, and never heavy.",
    image: assets.wonders.pineapple.src,
    alt: assets.wonders.pineapple.alt,
    isCutout: true,
    darkStage: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
      weight: "500g",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "polaroid-collage-photo",
    num: "10",
    title: "Black Forest Polaroid Frame",
    category: "Photo Cakes",
    priceLabel: "FROM 1 KG · ₹1,350",
    note: "Send 1 main photo + chocolate bark border",
    description:
      "Timeless dark chocolate shavings and cherries bordering your printed milestone photo on 100% eggless cocoa sponge.",
    image: assets.wonders.blackForest.src,
    alt: assets.wonders.blackForest.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Whipped Vanilla",
      topping: "Chocolate Curls",
      weight: "1 kg",
      inscription: "Midnight Surprise 🍰",
    },
  },
] as const;
