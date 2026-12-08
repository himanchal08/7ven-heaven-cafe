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
  /** Atmospheric radial accent glow unique to this cake */
  glow: string;
  /** Theme colour dots for subtle garnish burst on hover */
  garnishColors: readonly [string, string, string];
  /** Pre-fill mapping into CakeBuilder */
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
    slices: "~8 SLICES",
    note: "Civil Lines' #1 midnight rescue",
    description:
      "Dark, milk, and white chocolate ganache poured glossy over dense 100% eggless cocoa sponge and finished with hand-shaved chocolate curls.",
    image: assets.wonders.tripleChocolate.src,
    alt: assets.wonders.tripleChocolate.alt,
    glow: "radial-gradient(circle, rgba(164,96,52,0.34) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#6B3A1E", "#FFC23D", "#F6EAD7"],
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
    slices: "~8 SLICES",
    note: "Plush crimson & tangy silk",
    description:
      "Cocoa-kissed crimson eggless sponge crowned with whipped cream cheese rosettes and dusted with fine ruby velvet crumb.",
    image: assets.wonders.redVelvet.src,
    alt: assets.wonders.redVelvet.alt,
    glow: "radial-gradient(circle, rgba(225,33,58,0.32) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#E1213A", "#F6EAD7", "#F4C9D2"],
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
    whisper: "Jhansi Signature",
    priceInr: 800,
    weight: "500G",
    slices: "~8 SLICES",
    note: "Only at 7ven Heaven, Civil Lines",
    description:
      "Aromatic sweet betel cream layered with real gulkand, crushed pistachios, dried damask rose petals, and delicate edible silver vark.",
    image: assets.wonders.paan.src,
    alt: assets.wonders.paan.alt,
    glow: "radial-gradient(circle, rgba(165,204,122,0.3) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#B5D38E", "#E55381", "#F6EAD7"],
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
    whisper: "House Classic",
    priceInr: 650,
    weight: "500G",
    slices: "~8 SLICES",
    note: "Light, bright & never too sweet",
    description:
      "Cloud-soft vanilla sponge soaked in golden pineapple compote, glazed with tropical drip, whipped rosettes, and glacé cherries.",
    image: assets.wonders.pineapple.src,
    alt: assets.wonders.pineapple.alt,
    glow: "radial-gradient(circle, rgba(255,194,61,0.32) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#FFC23D", "#E1213A", "#F6EAD7"],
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
    slices: "~8 SLICES",
    note: "Sweet-salty golden drip",
    description:
      "Velvety vanilla sponge draped in slow-cooked salted caramel glaze and piled high with crisp ivory white chocolate ribbons and chips.",
    image: assets.wonders.caramelWhiteChoco.src,
    alt: assets.wonders.caramelWhiteChoco.alt,
    glow: "radial-gradient(circle, rgba(217,138,56,0.34) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#D98A38", "#F6EAD7", "#FFC23D"],
    builderPreset: {
      sponge: "Classic Vanilla",
      frosting: "Salted Caramel",
      topping: "Chocolate Curls",
    },
  },
  {
    id: "mango-blueberry",
    num: "06",
    name: "MANGO & BERRY",
    whisper: "Dual Glaze",
    priceInr: 800,
    weight: "500G",
    slices: "~8 SLICES",
    note: "Sunny mango meets tart berry",
    description:
      "Alternating golden mango and deep blueberry drips crowning chilled whipped cream, diced ripe mango, and fresh whole blueberries.",
    image: assets.wonders.mangoBlueberry.src,
    alt: assets.wonders.mangoBlueberry.alt,
    glow: "radial-gradient(circle, rgba(145,76,178,0.34) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#FFC23D", "#7A429E", "#F6EAD7"],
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
    whisper: "The 7th Wonder",
    priceInr: 650,
    weight: "500G",
    slices: "~8 SLICES",
    note: "The timeless Jhansi celebration icon",
    description:
      "Feather-light dark cocoa sponge wrapped in snow-white cream, generous hand-shaved dark chocolate bark, and long-stem crimson cherries.",
    image: assets.wonders.blackForest.src,
    alt: assets.wonders.blackForest.alt,
    glow: "radial-gradient(circle, rgba(225,33,58,0.28) 0%, rgba(21,13,24,0) 70%)",
    garnishColors: ["#E1213A", "#4A2511", "#F6EAD7"],
    builderPreset: {
      sponge: "Dark Cocoa",
      frosting: "Whipped Vanilla",
      topping: "Fresh Fruit & Cherries",
    },
  },
];

/**
 * The 7 Wonders: Pinned Horizontal Editorial Gallery (Desktop) + Snap Carousel (Mobile).
 * Showcases all 7 real transparent cake cutouts floating freely with hover garnish bursts & PriceFlip.
 */
export function SevenWonders() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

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
          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          let lastIdx = 0;

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => `+=${Math.max(1900, getDistance() * 0.72)}`,
              pin: true,
              scrub: true,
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
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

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

  return (
    <section
      ref={wrapRef}
      id="seven-wonders"
      data-floor="06"
      data-floor-label="7 WONDERS"
      aria-label="The 7 Wonders: Seven signature cakes"
      className="relative w-full bg-[var(--night)] text-[var(--buttercream)] overflow-hidden"
    >
      {/* ── DESKTOP PINNED HORIZONTAL GALLERY (lg+) ────────────────────────── */}
      <div className="hidden lg:flex h-[100svh] flex-col justify-between pt-20 pb-8">
        {/* Top Header Bar */}
        <div className="mx-auto w-full max-w-[1440px] px-12 flex items-end justify-between border-b border-[var(--line-dark)] pb-4 shrink-0">
          <div className="flex items-baseline gap-4">
            <span className="font-led text-xs tracking-[0.2em] text-[var(--halo)]">
              THE 7 WONDERS
            </span>
            <span className="font-scribble text-xl text-[var(--buttercream)]/70">
              ask for them by name at B1
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-led text-xs tracking-[0.18em] text-[var(--buttercream)]/75">
              NO. {SEVEN_WONDERS[activeIdx]?.num ?? "01"} / 07
            </span>
            {/* Tiny progress bar */}
            <div className="h-1 w-28 overflow-hidden rounded-full bg-[var(--line-dark)]">
              <div
                className="h-full bg-[var(--halo)] transition-all duration-300"
                style={{
                  width: `${((activeIdx + 1) / SEVEN_WONDERS.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Panels Track */}
        <div className="relative flex-1 flex items-center overflow-hidden">
          <div ref={trackRef} className="flex will-change-transform">
            {SEVEN_WONDERS.map((wonder) => (
              <article
                key={wonder.id}
                className="relative w-screen shrink-0 px-8 xl:px-12 flex items-center justify-center"
              >
                <div className="mx-auto grid w-full max-w-[1340px] grid-cols-12 items-center gap-6 xl:gap-8">
                  {/* Left: Editorial Typography & CTA (6 cols) */}
                  <div className="col-span-6 space-y-4 xl:space-y-5 relative z-10">
                    <div className="flex items-center gap-3">
                      <span className="font-led text-xs tracking-[0.18em] text-[var(--halo)]">
                        WONDER {wonder.num} · {wonder.weight} · 100% EGGLESS
                      </span>
                    </div>

                    <div>
                      <h2
                        className="font-shout candle-glow-text text-[var(--buttercream)]"
                        style={{ fontSize: "clamp(2.8rem, 5.6vw, 6.2rem)" }}
                      >
                        {wonder.name}
                      </h2>
                      <p
                        className="font-whisper text-[var(--halo)] -mt-1"
                        style={{ fontSize: "clamp(2rem, 3.4vw, 3.5rem)" }}
                      >
                        {wonder.whisper}
                      </p>
                    </div>

                    <p className="font-scribble text-xl xl:text-2xl text-[var(--sugar)] -rotate-1">
                      “{wonder.note}”
                    </p>

                    <p className="max-w-md text-sm xl:text-base text-[var(--muted-on-dark)] leading-relaxed">
                      {wonder.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2 xl:pt-3">
                      <PriceFlip
                        price={wonder.priceInr}
                        slicesLabel={wonder.slices}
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

                  {/* Right: Unboxed Floating Transparent Cake Cutout (6 cols, balanced at 1024/1280/1440) */}
                  <div className="col-span-6 relative flex items-center justify-center">
                    <div
                      data-cursor="taste"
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
                      className="group relative flex h-[340px] w-[340px] xl:h-[460px] xl:w-[460px] items-center justify-center cursor-pointer"
                    >
                      {/* Bespoke Cake Mood Backlight */}
                      <div
                        aria-hidden="true"
                        style={{ background: wonder.glow }}
                        className="pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-110"
                      />

                      {/* Real Transparent Garnish Cutouts Bursting on Hover */}
                      <img
                        src={assets.garnish.cherry}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute top-6 left-4 z-20 w-16 h-16 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-5 group-hover:-translate-y-4 group-hover:-rotate-12"
                      />
                      <img
                        src={assets.garnish.chocoCurl}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute top-8 right-4 z-20 w-20 h-20 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:rotate-12"
                      />
                      <img
                        src={assets.garnish.sprinkles}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute bottom-6 right-6 z-0 w-24 h-24 object-contain opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-90 group-hover:scale-100 group-hover:translate-x-4 group-hover:translate-y-4"
                      />

                      {/* Zero-cost ground shadow ellipse */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 h-10 w-64 rounded-full"
                        style={{
                          background:
                            "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 72%)",
                        }}
                      />

                      {/* Giant Watermark Number Behind Cake */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-6 right-2 font-shout text-[11rem] leading-none text-[var(--buttercream)]/[0.04] select-none"
                      >
                        {wonder.num}
                      </span>

                      {/* Real Transparent Studio Cake Cutout */}
                      <img
                        src={wonder.image}
                        alt={wonder.alt}
                        loading="lazy"
                        draggable={false}
                        className="relative z-10 h-[86%] w-[86%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:-translate-y-2 group-hover:rotate-1"
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Index Strip */}
        <div className="mx-auto w-full max-w-[1440px] px-8 xl:px-12 flex items-center justify-between pt-3 border-t border-[var(--line-dark)] shrink-0">
          <div className="flex items-center gap-3.5 xl:gap-6">
            {SEVEN_WONDERS.map((w, idx) => (
              <span
                key={w.id}
                className={`font-led text-[10px] xl:text-[11px] tracking-[0.12em] transition-colors ${
                  idx === activeIdx
                    ? "text-[var(--halo)]"
                    : "text-[var(--buttercream)]/35"
                }`}
              >
                {w.num} · {w.name.split(" ")[0]}
              </span>
            ))}
          </div>
          <span className="font-led text-[10px] tracking-[0.14em] text-[var(--muted-on-dark)]">
            HOVER PRICE FOR SLICES · SCROLL →
          </span>
        </div>
      </div>

      {/* ── MOBILE / TABLET NATIVE SWIPE CAROUSEL (< lg, centered text on mobile) ── */}
      <div className="lg:hidden py-16 px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 border-b border-[var(--line-dark)] pb-5 text-center sm:text-left">
          <div>
            <span className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              THE 7 WONDERS · 100% EGGLESS
            </span>
            <h2 className="font-shout text-4xl sm:text-5xl mt-1 text-[var(--buttercream)]">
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
          className="no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {SEVEN_WONDERS.map((wonder) => (
            <article
              key={wonder.id}
              className="snap-center sm:snap-start shrink-0 w-[86vw] sm:w-[400px] md:w-[440px] rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)]/80 p-5 sm:p-6 flex flex-col justify-between gap-5 text-center sm:text-left"
            >
              <div className="flex items-center justify-between">
                <span className="font-led text-[11px] tracking-[0.14em] text-[var(--halo)]">
                  NO. {wonder.num} / 07 · {wonder.weight}
                </span>
                <PriceFlip price={wonder.priceInr} slicesLabel={wonder.slices} />
              </div>

              <div
                style={{ background: wonder.glow }}
                className="relative flex aspect-square max-h-[280px] sm:max-h-[320px] w-full items-center justify-center mx-auto"
              >
                <img
                  src={wonder.image}
                  alt={wonder.alt}
                  loading="lazy"
                  className="h-[88%] w-[88%] object-contain"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-shout text-3xl text-[var(--buttercream)]">
                    {wonder.name}
                  </h3>
                  <p className="font-whisper text-2xl text-[var(--halo)]">
                    {wonder.whisper}
                  </p>
                </div>
                <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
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
          ))}
        </div>
      </div>
    </section>
  );
}
