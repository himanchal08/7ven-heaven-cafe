"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { assets } from "@/config/assets";
import { PriceFlip } from "@/components/ui/PriceFlip";
import { IcingButton } from "@/components/ui/IcingButton";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";
import { useSitePalette } from "@/lib/motion/floorStore";
import { getPaletteSpec } from "@/config/themes";

gsap.registerPlugin(ScrollTrigger);

export interface WonderSpec {
  id: string;
  num: string;
  name: string;
  whisper: string;
  priceInr: number;
  weight: string;
  slices: string;
  note: string;
  description: string;
  image: string;
  alt: string;
  bgColor: string;
  isLight?: boolean;
  glow: string;
  garnishes: readonly [string, string, string];
  builderPreset: {
    sponge: string;
    frosting: string;
    topping: string;
  };
}

export const SEVEN_WONDERS: readonly WonderSpec[] = [
  {
    id: "triple-chocolate",
    num: "01",
    name: "TRIPLE CHOCOLATE",
    whisper: "Indulgence",
    priceInr: 800,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Civil Lines' #1 midnight rescue",
    description:
      "Dark, milk, and white chocolate ganache poured glossy over dense 100% eggless cocoa sponge and finished with hand-shaved chocolate curls.",
    image: assets.wonders.tripleChocolate.src,
    alt: assets.wonders.tripleChocolate.alt,
    bgColor: "#1A0F14",
    glow: "radial-gradient(circle, rgba(164,96,52,0.34) 0%, rgba(26,15,20,0) 70%)",
    garnishes: [assets.garnish.chocoCurl, assets.garnish.cherry, assets.garnish.sprinkles],
    builderPreset: {
      sponge: "Dark Cocoa",
      frosting: "Triple Ganache",
      topping: "Chocolate Curls",
    },
  },
  {
    id: "red-velvet",
    num: "02",
    name: "RED VELVET",
    whisper: "Cream Cheese",
    priceInr: 800,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Plush crimson & tangy silk",
    description:
      "Cocoa-kissed crimson eggless sponge crowned with whipped cream cheese rosettes and dusted with fine ruby velvet crumb.",
    image: assets.wonders.redVelvet.src,
    alt: assets.wonders.redVelvet.alt,
    bgColor: "#2D0E19",
    glow: "radial-gradient(circle, rgba(225,33,58,0.34) 0%, rgba(45,14,25,0) 70%)",
    garnishes: [assets.garnish.redVelvetCrumbs, assets.garnish.whiteChocoCurl, assets.garnish.rosePetal],
    builderPreset: {
      sponge: "Red Velvet",
      frosting: "Cream Cheese",
      topping: "Velvet Crumbs",
    },
  },
  {
    id: "refreshing-paan",
    num: "03",
    name: "REFRESHING PAAN",
    whisper: "Exotic",
    priceInr: 800,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Only at 7ven Heaven, Civil Lines",
    description:
      "Aromatic sweet betel cream layered with real gulkand, crushed pistachios, dried damask rose petals, and delicate edible silver vark.",
    image: assets.wonders.paan.src,
    alt: assets.wonders.paan.alt,
    bgColor: "#14211A",
    glow: "radial-gradient(circle, rgba(165,204,122,0.32) 0%, rgba(20,33,26,0) 70%)",
    garnishes: [assets.garnish.paanPistachio, assets.garnish.rosePetal, assets.garnish.whiteChocoCurl],
    builderPreset: {
      sponge: "Sweet Paan",
      frosting: "Gulkand Cream",
      topping: "Rose Petals & Vark",
    },
  },
  {
    id: "pineapple-classic",
    num: "04",
    name: "PINEAPPLE",
    whisper: "Classic",
    priceInr: 650,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Light, bright & never too sweet",
    description:
      "Cloud-soft vanilla sponge soaked in golden pineapple compote, glazed with tropical drip, whipped rosettes, and glacé cherries.",
    image: assets.wonders.pineapple.src,
    alt: assets.wonders.pineapple.alt,
    bgColor: "var(--buttercream)",
    isLight: true,
    glow: "radial-gradient(circle, rgba(255,194,61,0.38) 0%, rgba(246,234,215,0) 70%)",
    garnishes: [assets.garnish.cherry, assets.garnish.mangoCube, assets.garnish.sprinkles],
    builderPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
    },
  },
  {
    id: "caramel-white-choco",
    num: "05",
    name: "CARAMEL WHITE",
    whisper: "Choco Chip",
    priceInr: 800,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Sweet-salty golden drip",
    description:
      "Velvety vanilla sponge draped in slow-cooked salted caramel glaze and piled high with crisp ivory white chocolate ribbons and chips.",
    image: assets.wonders.caramelWhiteChoco.src,
    alt: assets.wonders.caramelWhiteChoco.alt,
    bgColor: "#261912",
    glow: "radial-gradient(circle, rgba(217,138,56,0.34) 0%, rgba(38,25,18,0) 70%)",
    garnishes: [assets.garnish.whiteChocoCurl, assets.garnish.chocoCurl, assets.garnish.sprinkles],
    builderPreset: {
      sponge: "Classic Vanilla",
      frosting: "Salted Caramel",
      topping: "Chocolate Curls",
    },
  },
  {
    id: "mango-blueberry",
    num: "06",
    name: "MANGO & BLUEBERRY",
    whisper: "Exotic",
    priceInr: 800,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "Sunny mango meets tart berry",
    description:
      "Alternating golden mango and deep blueberry drips crowning chilled whipped cream, diced ripe mango, and fresh whole blueberries.",
    image: assets.wonders.mangoBlueberry.src,
    alt: assets.wonders.mangoBlueberry.alt,
    bgColor: "#1B1226",
    glow: "radial-gradient(circle, rgba(145,76,178,0.36) 0%, rgba(27,18,38,0) 70%)",
    garnishes: [assets.garnish.mangoCube, assets.garnish.blueberries, assets.garnish.whiteChocoCurl],
    builderPreset: {
      sponge: "Classic Vanilla",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
    },
  },
  {
    id: "black-forest",
    num: "07",
    name: "BLACK FOREST",
    whisper: "Classic",
    priceInr: 650,
    weight: "500G",
    slices: "~8 slices · 500g",
    note: "The timeless Jhansi celebration icon",
    description:
      "Feather-light dark cocoa sponge wrapped in snow-white cream, generous hand-shaved dark chocolate bark, and long-stem crimson cherries.",
    image: assets.wonders.blackForest.src,
    alt: assets.wonders.blackForest.alt,
    bgColor: "var(--night)",
    glow: "radial-gradient(circle, rgba(225,33,58,0.28) 0%, rgba(21,13,24,0) 70%)",
    garnishes: [assets.garnish.cherry, assets.garnish.chocoCurl, assets.garnish.redVelvetCrumbs],
    builderPreset: {
      sponge: "Dark Cocoa",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
    },
  },
];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function SevenWonders() {
  const wrapRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const wonderStRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const paletteId = useSitePalette();
  const paletteSpec = getPaletteSpec(paletteId);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!wrap || !pinEl || !track) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const totalPanels = SEVEN_WONDERS.length;
        let lastIdx = 0;

        const tween = gsap.to(track, {
          xPercent: -100 * (totalPanels - 1),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${Math.max(1750, window.innerWidth * 2.35)}`,
            pin: pinEl,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                totalPanels - 1,
                Math.round(self.progress * (totalPanels - 1))
              );
              if (idx !== lastIdx) {
                lastIdx = idx;
                setActiveIdx(idx);
              }
            },
          },
        });

        wonderStRef.current = tween.scrollTrigger ?? null;
      });
    }, wrap);

    return () => {
      wonderStRef.current = null;
      mm.revert();
      ctx.revert();
    };
  }, []);

  const jumpToWonder = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(SEVEN_WONDERS.length - 1, targetIdx));
    playPop();
    const st = wonderStRef.current;
    if (st) {
      const progress = clamped / (SEVEN_WONDERS.length - 1);
      const targetY = st.start + (st.end - st.start) * progress;
      scrollToTarget(targetY, 0);
    } else {
      setActiveIdx(clamped);
    }
  };

  const handleMakeItMine = (wonder: WonderSpec) => {
    playPop();
    window.dispatchEvent(
      new CustomEvent("7h:select-wonder", { detail: wonder })
    );
    scrollToTarget("#order-cake");
  };

  const currentWonder = SEVEN_WONDERS[activeIdx] ?? SEVEN_WONDERS[0];
  const currentBgColor = paletteSpec.wondersBg[activeIdx] ?? currentWonder.bgColor;
  const isLightStage = Boolean(currentWonder.isLight);

  return (
    <section
      ref={wrapRef}
      id="seven-wonders"
      data-floor="06"
      data-floor-label="7 WONDERS"
      aria-label="The 7 Wonders: Seven signature cakes"
      style={{ backgroundColor: currentBgColor }}
      className={`relative w-full overflow-hidden transition-colors duration-500 ${
        isLightStage ? "surface-light text-night" : "text-[var(--buttercream)]"
      }`}
    >
      <div className="w-full">
        <div
          ref={pinRef}
          className="flex h-[100svh] flex-col justify-between pt-[68px] md:pt-[76px] pb-3.5 sm:pb-5"
        >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 flex items-center sm:items-end justify-between gap-2 pb-1 sm:pb-2 shrink-0">
          <div className="flex items-baseline gap-3 sm:gap-4">
            <span
              className={`font-data text-base sm:text-xl leading-none tracking-[0.08em] whitespace-nowrap ${
                isLightStage ? "text-[var(--cherry)]" : "text-[var(--halo)]"
              }`}
            >
              THE 7 WONDERS
            </span>
            <span
              className={`hidden md:inline font-scribble text-2xl ${
                isLightStage ? "text-night/75" : "text-[var(--buttercream)]/75"
              }`}
            >
              ask for them by name at B1
            </span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <span
              className={`font-data text-base sm:text-xl leading-none tracking-[0.08em] whitespace-nowrap ${
                isLightStage ? "text-night/85" : "text-[var(--buttercream)]/85"
              }`}
            >
              NO. {currentWonder.num} / 07
            </span>
            <div
              className={`h-1 w-16 sm:w-28 overflow-hidden rounded-full ${
                isLightStage ? "bg-night/15" : "bg-[var(--line-dark)]"
              }`}
            >
              <div
                className={`h-full transition-all duration-300 ${
                  isLightStage ? "bg-[var(--cherry)]" : "bg-[var(--halo)]"
                }`}
                style={{
                  width: `${((activeIdx + 1) / SEVEN_WONDERS.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="relative flex-1 flex items-center overflow-hidden w-full">
          <div ref={trackRef} className="flex w-full will-change-transform">
            {SEVEN_WONDERS.map((wonder) => {
              const light = Boolean(wonder.isLight);
              return (
                <article
                  key={wonder.id}
                  className={`relative w-full shrink-0 overflow-hidden px-5 sm:px-8 xl:px-12 flex items-center justify-center ${
                    light ? "text-night" : "text-[var(--buttercream)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 text-center font-display whitespace-nowrap select-none leading-none overflow-hidden ${
                      light ? "text-night/[0.055]" : "text-[var(--buttercream)]/[0.045]"
                    }`}
                    style={{ fontSize: "clamp(2.1rem, 10vw, 11.5rem)" }}
                  >
                    {wonder.name}
                  </span>

                  <div className="relative z-10 mx-auto grid w-full max-w-[1340px] grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-8">
                    <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-2 sm:space-y-3 lg:space-y-4">
                      <span
                        className={`block font-data text-sm sm:text-lg lg:text-xl leading-none tracking-[0.08em] ${
                          light ? "text-[var(--cherry)]" : "text-[var(--halo)]"
                        }`}
                      >
                        WONDER {wonder.num} · {wonder.weight} · 100% EGGLESS
                      </span>

                      <div className="space-y-0.5 sm:space-y-1.5">
                        <h2
                          className={`font-display leading-[1.06] ${
                            !light ? "candle-glow-text" : ""
                          }`}
                          style={{ fontSize: "clamp(1.65rem, 4.1vw, 4.1rem)" }}
                        >
                          {wonder.name}
                        </h2>
                        <p
                          className={`font-display accent-word leading-[1.15] ${
                            light ? "accent-word-light" : ""
                          }`}
                          style={{ fontSize: "clamp(1.2rem, 2.7vw, 2.55rem)" }}
                        >
                          {wonder.whisper}
                        </p>
                      </div>

                      <p
                        className={`font-scribble text-lg sm:text-2xl xl:text-[1.65rem] leading-[1.22] -rotate-1 ${
                          light ? "text-night/82" : "text-sugar"
                        }`}
                      >
                        “{wonder.note}”
                      </p>

                      <p
                        className={`max-w-md text-xs sm:text-sm lg:text-base leading-[1.58] sm:leading-[1.7] line-clamp-2 sm:line-clamp-none ${
                          light ? "text-prose-light" : "text-prose-dark"
                        }`}
                      >
                        {wonder.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2">
                        <PriceFlip
                          price={wonder.priceInr}
                          slicesLabel={wonder.slices}
                          light={light}
                        />
                        <IcingButton
                          variant="cherry"
                          onClick={() => handleMakeItMine(wonder)}
                          className="px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm"
                        >
                          <span>Make it mine</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                        </IcingButton>
                      </div>
                    </div>

                    <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
                      <div
                        data-cursor="taste →"
                        onClick={() => handleMakeItMine(wonder)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Customize ${wonder.name} ${wonder.whisper}`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleMakeItMine(wonder);
                          }
                        }}
                        className="group relative flex h-[175px] w-[175px] sm:h-[250px] sm:w-[250px] lg:h-[310px] lg:w-[310px] xl:h-[430px] xl:w-[430px] items-center justify-center cursor-pointer"
                      >
                        <div
                          aria-hidden="true"
                          style={{ background: wonder.glow }}
                          className="pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-110"
                        />

                        <div
                          aria-hidden="true"
                          style={{ animationDuration: "4.6s", animationDelay: "0s" }}
                          className="pointer-events-none block absolute top-2 sm:top-4 lg:top-6 left-1 sm:left-3 lg:left-4 z-20 animate-float-slow"
                        >
                          <img
                            src={wonder.garnishes[0]}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className="w-10 h-10 sm:w-13 sm:h-13 lg:w-16 lg:h-16 object-contain [@media(hover:none)]:opacity-90 [@media(hover:none)]:scale-100 [@media(hover:none)]:-translate-x-2 [@media(hover:none)]:-translate-y-1 [@media(hover:none)]:-rotate-12 opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-6 group-hover:-translate-y-5 group-hover:-rotate-12 group-active:opacity-100 group-active:scale-100"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          style={{ animationDuration: "5.3s", animationDelay: "0.9s" }}
                          className="pointer-events-none block absolute top-2 sm:top-5 lg:top-8 right-1 sm:right-3 lg:right-4 z-20 animate-float-slow"
                        >
                          <img
                            src={wonder.garnishes[1]}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className="w-11 h-11 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain [@media(hover:none)]:opacity-90 [@media(hover:none)]:scale-100 [@media(hover:none)]:translate-x-2 [@media(hover:none)]:-translate-y-1 [@media(hover:none)]:rotate-12 opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-6 group-hover:-translate-y-5 group-hover:rotate-12 group-active:opacity-100 group-active:scale-100"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          style={{ animationDuration: "4.9s", animationDelay: "1.6s" }}
                          className="pointer-events-none block absolute bottom-2 sm:bottom-4 lg:bottom-6 right-2 sm:right-4 lg:right-6 z-0 animate-float-slow"
                        >
                          <img
                            src={wonder.garnishes[2]}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className="w-12 h-12 sm:w-18 sm:h-18 lg:w-24 lg:h-24 object-contain [@media(hover:none)]:opacity-85 [@media(hover:none)]:scale-100 [@media(hover:none)]:translate-x-2 [@media(hover:none)]:translate-y-2 opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-95 group-hover:scale-100 group-hover:translate-x-5 group-hover:translate-y-5 group-active:opacity-95 group-active:scale-100"
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 h-6 sm:h-10 w-36 sm:w-56 lg:w-64 rounded-full"
                          style={{
                            background: light
                              ? "radial-gradient(ellipse, rgba(21,13,24,0.22) 0%, transparent 72%)"
                              : "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 72%)",
                          }}
                        />

                        <img
                          src={wonder.image}
                          alt={wonder.alt}
                          loading="lazy"
                          draggable={false}
                          className="relative z-10 h-[88%] w-[88%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:-translate-y-3 group-hover:rotate-1 group-active:scale-[1.05] group-active:-translate-y-2 group-active:rotate-1"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 xl:px-12 flex items-center justify-between gap-3 pt-1 shrink-0">
          <div className="no-scrollbar flex items-center gap-3 sm:gap-4 xl:gap-5 overflow-x-auto w-full lg:w-auto justify-start sm:justify-center lg:justify-start py-1">
            {SEVEN_WONDERS.map((w, idx) => (
              <button
                key={w.id}
                type="button"
                onClick={() => jumpToWonder(idx)}
                className={`shrink-0 whitespace-nowrap font-data text-sm sm:text-base xl:text-lg leading-none tracking-[0.06em] transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? isLightStage
                      ? "text-[var(--cherry)]"
                      : "text-[var(--halo)]"
                    : isLightStage
                      ? "text-night/45 hover:text-night"
                      : "text-[var(--buttercream)]/45 hover:text-[var(--buttercream)]"
                }`}
              >
                {w.num} · {w.name.split(" ")[0]}
              </button>
            ))}
          </div>
          <span
            className={`hidden lg:inline font-data text-base leading-none tracking-[0.08em] shrink-0 ${
              isLightStage ? "text-night/70" : "text-[var(--muted-on-dark)]"
            }`}
          >
            HOVER PRICE FOR SLICES · SCROLL →
          </span>
        </div>
        </div>
      </div>
    </section>
  );
}
