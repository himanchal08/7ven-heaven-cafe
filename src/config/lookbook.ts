import { assets } from "./assets";

export type LookbookCategory =
  | "All"
  | "Birthdays"
  | "Anniversary"
  | "Kids 3D"
  | "Photo Cakes"
  | "Multi-Tier";

export const LOOKBOOK_CATEGORIES: readonly LookbookCategory[] = [
  "All",
  "Birthdays",
  "Anniversary",
  "Kids 3D",
  "Photo Cakes",
  "Multi-Tier",
] as const;

export const LOOKBOOK_TAB_LABELS: Record<LookbookCategory, string> = {
  All: "ALL DESIGNS",
  Birthdays: "BIRTHDAYS",
  Anniversary: "ANNIVERSARY",
  "Kids 3D": "KIDS 3D",
  "Photo Cakes": "PHOTO CAKES",
  "Multi-Tier": "MULTI-TIER",
};

export interface LookbookDesign {
  id: string;
  flavourParam: string;
  num: string;
  title: string;
  categories: readonly Exclude<LookbookCategory, "All">[];
  priceLabel: string;
  flipLabel: string;
  note: string;
  image: string;
  alt: string;
  isCutout: boolean;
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
    id: "midnight-truffle-drip",
    flavourParam: "midnight-truffle",
    num: "01",
    title: "Midnight Truffle Drip",
    categories: ["Birthdays"],
    priceLabel: "FROM 500G · ₹800",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.tripleChocolate.src,
    alt: assets.wonders.tripleChocolate.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Triple Ganache",
      topping: "Chocolate Curls",
      weight: "500g",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "velvet-rose-tier",
    flavourParam: "velvet-rose",
    num: "02",
    title: "Velvet Rose Tier",
    categories: ["Anniversary", "Multi-Tier"],
    priceLabel: "FROM 1 KG · ₹1,450",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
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
    id: "paan-pistachio-fusion",
    flavourParam: "paan-pistachio",
    num: "03",
    title: "Paan Pistachio Fusion",
    categories: ["Birthdays"],
    priceLabel: "FROM 500G · ₹800",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.paan.src,
    alt: assets.wonders.paan.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Sweet Paan",
      frosting: "Gulkand Cream",
      topping: "Rose Petals & Vark",
      weight: "500g",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "golden-caramel-swirl",
    flavourParam: "golden-caramel",
    num: "04",
    title: "Golden Caramel Swirl",
    categories: ["Anniversary"],
    priceLabel: "FROM 500G · ₹800",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.caramelWhiteChoco.src,
    alt: assets.wonders.caramelWhiteChoco.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Salted Caramel",
      topping: "Chocolate Curls",
      weight: "500g",
      inscription: "Forever Us",
    },
  },
  {
    id: "mango-berry-glaze",
    flavourParam: "mango-berry",
    num: "05",
    title: "Mango & Berry Glaze",
    categories: ["Birthdays"],
    priceLabel: "FROM 500G · ₹800",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.mangoBlueberry.src,
    alt: assets.wonders.mangoBlueberry.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
      weight: "500g",
      inscription: "Happy 25th!",
    },
  },
  {
    id: "classic-pineapple-cloud",
    flavourParam: "pineapple-cloud",
    num: "06",
    title: "Classic Pineapple Cloud",
    categories: ["Birthdays"],
    priceLabel: "FROM 500G · ₹650",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.pineapple.src,
    alt: assets.wonders.pineapple.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
      weight: "500g",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "black-forest-cherry-crown",
    flavourParam: "black-forest",
    num: "07",
    title: "Black Forest Cherry Crown",
    categories: ["Birthdays"],
    priceLabel: "FROM 500G · ₹650",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.wonders.blackForest.src,
    alt: assets.wonders.blackForest.alt,
    isCutout: true,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
      weight: "500g",
      inscription: "Midnight Surprise 🍰",
    },
  },
  {
    id: "custom-edible-photo-sheet",
    flavourParam: "edible-photo",
    num: "08",
    title: "Custom Edible Photo Sheet",
    categories: ["Photo Cakes", "Kids 3D"],
    priceLabel: "FROM 1 KG · ₹1,350",
    flipLabel: "100% EGGLESS · SAME-DAY",
    note: "Change colours, flavour & piped name",
    image: assets.photos.boxingCake.src,
    alt: assets.photos.boxingCake.alt,
    isCutout: false,
    studioPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Midnight Sprinkles",
      weight: "1 kg",
      inscription: "Happy Birthday!",
    },
  },
  {
    id: "two-tier-pastel-celebration",
    flavourParam: "pastel-two-tier",
    num: "09",
    title: "2-Tier Pastel Celebration",
    categories: ["Multi-Tier", "Anniversary"],
    priceLabel: "FROM 2 KG · ₹2,800",
    flipLabel: "100% EGGLESS · CUSTOM PRE-ORDER",
    note: "Change colours, flavour & piped name",
    image: assets.photos.pipingInscription.src,
    alt: assets.photos.pipingInscription.alt,
    isCutout: false,
    studioPreset: {
      sponge: "Dark Cocoa",
      frosting: "Cream Cheese",
      topping: "Fresh Fruit & Cherries",
      weight: "Custom Tier",
      inscription: "Cheers To Us!",
    },
  },
] as const;
