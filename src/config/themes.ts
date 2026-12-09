export type SitePaletteId = "light" | "dark" | "christmas";

export interface SitePaletteSpec {
  id: SitePaletteId;
  num: string;
  label: string;
  name: string;
  mood: string;
  isLightHero: boolean;
  swatches: {
    night: string;
    buttercream: string;
    halo: string;
    cherry: string;
    sugar: string;
  };
  wondersBg: [string, string, string, string, string, string, string];
}

export const SITE_PALETTES: readonly SitePaletteSpec[] = [
  {
    id: "light",
    num: "#1",
    label: "Light",
    name: "Roasted Espresso & Pistachio",
    mood: "Primary Light · Oat Milk · Espresso · Pistachio · Guava",
    isLightHero: true,
    swatches: {
      night: "#231712",
      buttercream: "#FBF3E4",
      halo: "#8AB17D",
      cherry: "#C84B31",
      sugar: "#EAE0CE",
    },
    wondersBg: [
      "#1F130E",
      "#30141A",
      "#18261E",
      "#FBF3E4",
      "#2B1B12",
      "#211829",
      "#231712",
    ],
  },
  {
    id: "dark",
    num: "#7",
    label: "Dark",
    name: "Whipped Butter & Blueberry",
    mood: "Dark Mode · Midnight Blueberry · Butter · Caramel",
    isLightHero: false,
    swatches: {
      night: "#1B243B",
      buttercream: "#FDF3D7",
      halo: "#E69F45",
      cherry: "#4663A8",
      sugar: "#F7E8C8",
    },
    wondersBg: [
      "#241714",
      "#331522",
      "#162621",
      "#FDF3D7",
      "#2B1F16",
      "#1B243B",
      "#171C2B",
    ],
  },
  {
    id: "christmas",
    num: "#2",
    label: "Christmas",
    name: "Earl Grey & Fig",
    mood: "Christmas Mode · Cardamom Pine · Caramel · Fig",
    isLightHero: false,
    swatches: {
      night: "#24332C",
      buttercream: "#F7F1E5",
      halo: "#D99B52",
      cherry: "#8E2949",
      sugar: "#E9E2D3",
    },
    wondersBg: [
      "#211715",
      "#361722",
      "#1D2E25",
      "#F7F1E5",
      "#2B2118",
      "#221E2E",
      "#1E2924",
    ],
  },
] as const;

export function getPaletteSpec(id: SitePaletteId): SitePaletteSpec {
  return SITE_PALETTES.find((p) => p.id === id) ?? SITE_PALETTES[0];
}
