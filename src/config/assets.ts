export interface AssetSlot {
  src: string;
  alt: string;
}

export interface GlbSlot {
  glb: string | null;
  fallbackImage: string;
  alt: string;
}

export const assets = {
  brand: {
    markSvg: "/assets/logos/logo-7ven-heaven-mark.svg",
    wordmarkSvg: "/assets/logos/logo-7ven-heaven-wordmark.svg",
    wordmarkDarkSvg: "/assets/logos/logo-7ven-heaven-wordmark-dark.svg",
    faviconSvg: "/assets/logos/favicon.svg",
    ogImage: "/assets/og-image.png",
  },

  three: {
    heroSlice: {
      glb: null,
      fallbackImage: "/images/hero/hero-slice-cutout.webp",
      alt: "Multi-layer dark chocolate and red velvet cake slice topped with a glacé cherry at 7ven Heaven Cafe",
    } satisfies GlbSlot,
  },

  garnish: {
    cherry: "/images/garnish/cherry.webp",
    sprinkles: "/images/garnish/sprinkles.webp",
    chocoCurl: "/images/garnish/choco-curl.webp",
    rosePetal: "/images/garnish/rose-petal.webp",
    paanPistachio: "/images/garnish/paan-pistachio.webp",
    whiteChocoCurl: "/images/garnish/white-choco-curl.webp",
    mangoCube: "/images/garnish/mango-cube.webp",
    blueberries: "/images/garnish/blueberries.webp",
    redVelvetCrumbs: "/images/garnish/red-velvet-crumbs.webp",
    walnutBrownie: "/images/garnish/walnut-brownie.webp",
    chocolatePastrySlice: "/images/garnish/chocolate-pastry-slice.webp",
    iceCreamSundae: "/images/garnish/ice-cream-sundae.webp",
    paneerPizza: "/images/garnish/paneer-pizza.webp",
  },

  illustrations: {
    jhansiSkyline: "/assets/illustrations/jhansi-fort-skyline.svg",
    candleSeven: "/assets/illustrations/candle-7.svg",
  },

  wonders: {
    tripleChocolate: {
      src: "/images/wonders/wonder-01-triple-chocolate.webp",
      alt: "Triple Chocolate Indulgence: glossy dark ganache drip with chocolate curls",
    },
    redVelvet: {
      src: "/images/wonders/wonder-02-red-velvet.webp",
      alt: "Red Velvet Cake: creamy frosting crown dusted with deep crimson velvet crumbs",
    },
    paan: {
      src: "/images/wonders/wonder-03-paan.webp",
      alt: "Refreshing Paan Exotic: pistachio-paan cream with rose petals and silver vark",
    },
    pineapple: {
      src: "/images/wonders/wonder-04-pineapple.webp",
      alt: "Pineapple Classic: golden pineapple glaze drip with whipped rosettes and cherries",
    },
    caramelWhiteChoco: {
      src: "/images/wonders/wonder-05-caramel-white-choco.webp",
      alt: "Caramel White Choco Chip: salted caramel drip with white chocolate curls",
    },
    mangoBlueberry: {
      src: "/images/wonders/wonder-06-mango-blueberry.webp",
      alt: "Mango & Blueberry Exotic: dual tropical mango and blueberry drips with fresh fruit",
    },
    blackForest: {
      src: "/images/wonders/wonder-07-black-forest.webp",
      alt: "Black Forest Classic: whipped cream, dark chocolate shavings, and long-stem cherries",
    },
  } satisfies Record<string, AssetSlot>,

  photos: {
    entranceStairs: {
      src: "/images/photos/entrance-stairs-down.webp",
      alt: "Stone stairs descending at night into the warmly lit semi-basement 7ven Heaven Cafe",
    },
    signboardNight: {
      src: "/images/photos/signboard-night.webp",
      alt: "7ven Heaven Cafe signboard lit up at night above the semi-basement steps on Shivpuri Road",
    },
    interiorWide: {
      src: "/images/photos/interior-wide.webp",
      alt: "Warm tufted leather semi-basement booths and cake counter inside 7ven Heaven Cafe",
    },
    counterDisplay: {
      src: "/images/photos/counter-display.webp",
      alt: "Brass-framed glowing cake display counter stocked with fresh eggless cakes and brownies",
    },
    storefrontStreet: {
      src: "/images/photos/storefront-street.webp",
      alt: "Evening Shivpuri Road street-level view looking down into 7ven Heaven Cafe, Civil Lines, Jhansi",
    },
    pipingInscription: {
      src: "/images/photos/piping-inscription.webp",
      alt: "Cake artist hand-piping rich chocolate ganache rosettes at 7ven Heaven Cafe",
    },
    boxingCake: {
      src: "/images/photos/boxing-cake.webp",
      alt: "Fresh Triple Chocolate celebration cake being boxed at the Civil Lines counter",
    },
    teamPortrait: {
      src: "/images/photos/team-portrait.webp",
      alt: "The 7ven Heaven Cafe Civil Lines team holding a sparkler-lit chocolate cake",
    },
  } satisfies Record<string, AssetSlot>,

  audio: {
    liftDing: "/audio/lift-ding.wav",
    candleWhoosh: "/audio/candle-whoosh.wav",
    pop: "/audio/pop.wav",
  },
} as const;
