"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

export function SevenWonders() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const wonderStRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const paletteId = useSitePalette();
  const paletteSpec = getPaletteSpec(paletteId);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const totalPanels = SEVEN_WONDERS.length;
          let lastIdx = 0;

          const tween = gsap.to(track, {
            xPercent: -100 * (totalPanels - 1),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => `+=${Math.max(1900, window.innerWidth * 2.4)}`,
              pin: true,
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
        }
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from("[data-wonder-mobile-header]", {
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: wrap,
              start: "top 82%",
              once: true,
            },
          });

          gsap.from("[data-wonder-mobile-card]", {
            y: 34,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-wonder-mobile-track]",
              start: "top 85%",
              once: true,
            },
          });
        }
      );
    }, wrap);

    return () => {
      wonderStRef.current = null;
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

  const scrollMobile = (dir: -1 | 1) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (window.innerWidth * 0.86), behavior: "smooth" });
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
      <div className="hidden lg:flex h-[100svh] flex-col justify-between pt-[76px] pb-5">
        <div className="mx-auto w-full max-w-[1440px] px-12 flex items-end justify-between pb-2 shrink-0">
          <div className="flex items-baseline gap-4">
            <span
              className={`font-data text-xl leading-none tracking-[0.08em] ${
                isLightStage ? "text-[var(--cherry)]" : "text-[var(--halo)]"
              }`}
            >
              THE 7 WONDERS
            </span>
            <span
              className={`font-scribble text-2xl ${
                isLightStage ? "text-night/75" : "text-[var(--buttercream)]/75"
              }`}
            >
              ask for them by name at B1
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span
              className={`font-data text-xl leading-none tracking-[0.08em] ${
                isLightStage ? "text-night/85" : "text-[var(--buttercream)]/85"
              }`}
            >
              NO. {currentWonder.num} / 07
            </span>
            <div
              className={`h-1 w-28 overflow-hidden rounded-full ${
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

        <div className="relative flex-1 flex items-center overflow-hidden">
          <div ref={trackRef} className="flex w-screen will-change-transform">
            {SEVEN_WONDERS.map((wonder) => {
              const light = Boolean(wonder.isLight);
              return (
                <article
                  key={wonder.id}
                  className={`relative w-screen shrink-0 px-8 xl:px-12 flex items-center justify-center ${
                    light ? "text-night" : "text-[var(--buttercream)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display whitespace-nowrap select-none leading-none ${
                      light ? "text-night/[0.055]" : "text-[var(--buttercream)]/[0.045]"
                    }`}
                    style={{ fontSize: "clamp(5.2rem, 12vw, 13rem)" }}
                  >
                    {wonder.name}
                  </span>

                  <div className="relative z-10 mx-auto grid w-full max-w-[1340px] grid-cols-12 items-center gap-6 xl:gap-8">
                    <div className="col-span-6 space-y-4 xl:space-y-5">
                      <span
                        className={`block font-data text-xl leading-none tracking-[0.08em] ${
                          light ? "text-[var(--cherry)]" : "text-[var(--halo)]"
                        }`}
                      >
                        WONDER {wonder.num} · {wonder.weight} · 100% EGGLESS
                      </span>

                      <div className="space-y-1.5">
                        <h2
                          className={`font-display leading-[1.06] ${
                            !light ? "candle-glow-text" : ""
                          }`}
                          style={{ fontSize: "clamp(2.2rem, 4.1vw, 4.1rem)" }}
                        >
                          {wonder.name}
                        </h2>
                        <p
                          className={`font-display accent-word leading-[1.15] ${
                            light ? "accent-word-light" : ""
                          }`}
                          style={{ fontSize: "clamp(1.6rem, 2.7vw, 2.55rem)" }}
                        >
                          {wonder.whisper}
                        </p>
                      </div>

                      <p
                        className={`font-scribble text-2xl xl:text-[1.65rem] leading-[1.28] -rotate-1 ${
                          light ? "text-night/82" : "text-sugar"
                        }`}
                      >
                        “{wonder.note}”
                      </p>

                      <p
                        className={`max-w-md text-base leading-[1.72] ${
                          light ? "text-prose-light" : "text-prose-dark"
                        }`}
                      >
                        {wonder.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 pt-2 xl:pt-3">
                        <PriceFlip
                          price={wonder.priceInr}
                          slicesLabel={wonder.slices}
                          light={light}
                        />
                        <IcingButton
                          variant="cherry"
                          onClick={() => handleMakeItMine(wonder)}
                          className="px-6 py-3 text-sm"
                        >
                          <span>Make it mine</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                        </IcingButton>
                      </div>
                    </div>

                    <div className="col-span-6 relative flex items-center justify-center">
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
                        className="group relative flex h-[310px] w-[310px] xl:h-[430px] xl:w-[430px] items-center justify-center cursor-pointer"
                      >
                        <div
                          aria-hidden="true"
                          style={{ background: wonder.glow }}
                          className="pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-110"
                        />

                        <img
                          src={wonder.garnishes[0]}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="pointer-events-none absolute top-6 left-4 z-20 w-16 h-16 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-6 group-hover:-translate-y-5 group-hover:-rotate-12"
                        />
                        <img
                          src={wonder.garnishes[1]}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="pointer-events-none absolute top-8 right-4 z-20 w-20 h-20 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-6 group-hover:-translate-y-5 group-hover:rotate-12"
                        />
                        <img
                          src={wonder.garnishes[2]}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="pointer-events-none absolute bottom-6 right-6 z-0 w-24 h-24 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-95 group-hover:scale-100 group-hover:translate-x-5 group-hover:translate-y-5"
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 h-10 w-64 rounded-full"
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
                          className="relative z-10 h-[86%] w-[86%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:-translate-y-3 group-hover:rotate-1"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1440px] px-8 xl:px-12 flex items-center justify-between pt-2 shrink-0">
          <div className="flex items-center gap-3.5 xl:gap-5">
            {SEVEN_WONDERS.map((w, idx) => (
              <button
                key={w.id}
                type="button"
                onClick={() => jumpToWonder(idx)}
                className={`font-data text-base xl:text-lg leading-none tracking-[0.06em] transition-colors cursor-pointer ${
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
            className={`font-data text-base leading-none tracking-[0.08em] ${
              isLightStage ? "text-night/70" : "text-[var(--muted-on-dark)]"
            }`}
          >
            HOVER PRICE FOR SLICES · SCROLL →
          </span>
        </div>
      </div>

      <div className="lg:hidden bg-[var(--night)] text-[var(--buttercream)] py-16 px-5 sm:px-8 space-y-8">
        <div
          data-wonder-mobile-header
          className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 pb-2 text-center sm:text-left"
        >
          <div className="space-y-1.5">
            <span className="font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
              THE 7 WONDERS · 100% EGGLESS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.08] text-[var(--buttercream)]">
              SEVEN SIGNATURES
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              aria-label="Previous cake"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-dark)] text-[var(--buttercream)] hover:border-[var(--halo)] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobile(1)}
              aria-label="Next cake"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-dark)] text-[var(--buttercream)] hover:border-[var(--halo)] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          data-wonder-mobile-track
          className="no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {SEVEN_WONDERS.map((wonder) => {
            const light = Boolean(wonder.isLight);
            return (
              <article
                key={wonder.id}
                data-wonder-mobile-card
                style={{ backgroundColor: wonder.bgColor }}
                className={`snap-center sm:snap-start shrink-0 w-[86vw] sm:w-[400px] md:w-[440px] rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 text-center sm:text-left ${
                  light
                    ? "border-[var(--line-light)] text-night"
                    : "border-[var(--line-dark)] text-[var(--buttercream)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-data text-lg leading-none tracking-[0.06em] ${
                      light ? "text-[var(--cherry)]" : "text-[var(--halo)]"
                    }`}
                  >
                    NO. {wonder.num} / 07 · {wonder.weight}
                  </span>
                  <PriceFlip
                    price={wonder.priceInr}
                    slicesLabel={wonder.slices}
                    light={light}
                  />
                </div>

                <div
                  style={{ background: wonder.glow }}
                  className="relative flex aspect-square max-h-[260px] sm:max-h-[300px] w-full items-center justify-center mx-auto"
                >
                  <img
                    src={wonder.image}
                    alt={wonder.alt}
                    loading="lazy"
                    className="h-[88%] w-[88%] object-contain"
                  />
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] leading-[1.12]">
                      {wonder.name}
                    </h3>
                    <p
                      className={`font-display text-xl leading-[1.2] ${
                        light ? "text-[var(--cherry)]" : "text-[var(--halo)]"
                      }`}
                    >
                      {wonder.whisper}
                    </p>
                  </div>
                  <p
                    className={`text-sm sm:text-[15px] leading-[1.7] ${
                      light ? "text-prose-light" : "text-prose-dark"
                    }`}
                  >
                    {wonder.description}
                  </p>
                  <IcingButton
                    variant="cherry"
                    onClick={() => handleMakeItMine(wonder)}
                    className="w-full py-3 text-sm mt-2"
                  >
                    <span>Make it mine</span>
                    <ArrowRight className="w-4 h-4" />
                  </IcingButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
