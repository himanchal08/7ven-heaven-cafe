import { assets } from "@/config/assets";

export interface DishHoverTheme {
  /** Solid rich dark ground for card surface transitions */
  bgSolid: string;
  /** Radial stage spotlight matching cake/dish flavour & ingredients */
  hoverGradient: string;
  /** Soft halo glow behind the floating dish cutout */
  spotGlow: string;
  /** Three transparent ingredient garnish cutouts matching the dish */
  garnishes: [string, string, string];
}

/** Map a cake, pastry, or café dish descriptor to ingredient-matched colours & garnishes. */
export function getDishHoverTheme(descriptor: string): DishHoverTheme {
  const key = descriptor.toLowerCase();

  if (key.includes("red-velvet") || key.includes("velvet")) {
    return {
      bgSolid: "#320D18",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #561729 0%, #320D18 64%, #1A060C 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(244,201,210,0.28) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.redVelvetCrumbs,
        assets.garnish.cherry,
        assets.garnish.whiteChocoCurl,
      ],
    };
  }

  if (key.includes("paan") || key.includes("pistachio")) {
    return {
      bgSolid: "#16291D",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #274733 0%, #16291D 64%, #0C1810 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(168,213,146,0.28) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.paanPistachio,
        assets.garnish.rosePetal,
        assets.garnish.sprinkles,
      ],
    };
  }

  if (key.includes("mango") || key.includes("blueberry") || key.includes("berry")) {
    return {
      bgSolid: "#211533",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #3B2459 0%, #211533 64%, #110A1C 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(255,194,61,0.28) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.blueberries,
        assets.garnish.mangoCube,
        assets.garnish.cherry,
      ],
    };
  }

  if (key.includes("pineapple")) {
    return {
      bgSolid: "#38270D",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #5A3F15 0%, #38270D 64%, #1F1406 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(255,204,77,0.34) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.mangoCube,
        assets.garnish.cherry,
        assets.garnish.sprinkles,
      ],
    };
  }

  if (key.includes("caramel") || key.includes("butterscotch")) {
    return {
      bgSolid: "#331D0F",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #54311A 0%, #331D0F 64%, #1B0E07 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(235,165,78,0.3) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.whiteChocoCurl,
        assets.garnish.sprinkles,
        assets.garnish.chocoCurl,
      ],
    };
  }

  if (key.includes("black-forest") || key.includes("black forest")) {
    return {
      bgSolid: "#241115",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #421B22 0%, #241115 64%, #13080B 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(225,33,58,0.28) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.cherry,
        assets.garnish.chocoCurl,
        assets.garnish.whiteChocoCurl,
      ],
    };
  }

  if (key.includes("lychee") || key.includes("pastel") || key.includes("rose")) {
    return {
      bgSolid: "#301822",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #4E2738 0%, #301822 64%, #1A0C12 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(244,201,210,0.3) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.rosePetal,
        assets.garnish.cherry,
        assets.garnish.sprinkles,
      ],
    };
  }

  if (key.includes("brownie") || key.includes("choco") || key.includes("truffle") || key.includes("coffee") || key.includes("cocoa")) {
    return {
      bgSolid: "#22120E",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #3F221A 0%, #22120E 64%, #130907 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(255,194,61,0.26) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.chocoCurl,
        assets.garnish.whiteChocoCurl,
        key.includes("brownie") ? assets.garnish.walnutBrownie : assets.garnish.cherry,
      ],
    };
  }

  if (key.includes("ice") || key.includes("sundae")) {
    return {
      bgSolid: "#23172E",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #3A264D 0%, #23172E 64%, #130C1A 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(244,201,210,0.28) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.iceCreamSundae,
        assets.garnish.cherry,
        assets.garnish.sprinkles,
      ],
    };
  }

  if (key.includes("pizza") || key.includes("burger") || key.includes("pasta") || key.includes("sandwich") || key.includes("savour")) {
    return {
      bgSolid: "#291B12",
      hoverGradient:
        "radial-gradient(circle at 50% 48%, #472D1C 0%, #291B12 64%, #170F0A 100%)",
      spotGlow:
        "radial-gradient(circle at 50% 52%, rgba(255,194,61,0.24) 0%, transparent 62%)",
      garnishes: [
        assets.garnish.paneerPizza,
        assets.garnish.cherry,
        assets.garnish.sprinkles,
      ],
    };
  }

  return {
    bgSolid: "#211932",
    hoverGradient:
      "radial-gradient(circle at 50% 48%, #382A54 0%, #211932 64%, #120D1C 100%)",
    spotGlow:
      "radial-gradient(circle at 50% 52%, rgba(255,194,61,0.28) 0%, transparent 62%)",
    garnishes: [
      assets.garnish.sprinkles,
      assets.garnish.cherry,
      assets.garnish.whiteChocoCurl,
    ],
  };
}
