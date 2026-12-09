"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/config/assets";
import { setCurrentFloor } from "@/lib/motion/floorStore";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const DESCENT_STEPS = [
  {
    floor: "07",
    depth: "0.0M · STREET LEVEL",
    stat: "Est. 2018",
    title: "Eight years on Shivpuri Road",
    body: "Civil Lines' semi-basement cake counter for family birthdays, college hangs, and last-minute celebrations.",
    photo: assets.photos.storefrontStreet,
  },
  {
    floor: "06",
    depth: "-0.5M · STEP SIX",
    stat: "100% Eggless",
    title: "Every sponge, zero exceptions",
    body: "Classic cakes, exotic ganaches, warm brownies, and multi-tier showstoppers baked purely vegetarian in-house.",
    photo: assets.photos.counterDisplay,
  },
  {
    floor: "05",
    depth: "-1.0M · STEP FIVE",
    stat: "Open till 12 AM",
    title: "Cravings ignore office hours",
    body: "Open daily 10:00 AM to midnight for post-dinner brownies, cold coffee, and 11:45 PM birthday rescues.",
    photo: assets.photos.signboardNight,
  },
  {
    floor: "04",
    depth: "-1.5M · STEP FOUR",
    stat: "Opp. Pramod Petrol Pump",
    title: "1081 Semi Basement, Civil Lines",
    body: "Easy two-wheeler and car pull-up right on Shivpuri Road. Spot the warm glow one floor down.",
    photo: assets.photos.entranceStairs,
  },
  {
    floor: "03",
    depth: "-2.0M · STEP THREE",
    stat: "30+ Café Bites",
    title: "More than a cake counter",
    body: "Thin-crust pizzas, grilled club sandwiches, thick cold shakes, sundaes, and hot crinkle-top brownies.",
    photo: assets.photos.interiorWide,
  },
  {
    floor: "02",
    depth: "-2.5M · STEP TWO",
    stat: "Exact Weight, Always",
    title: "500g means 500g",
    body: "Every whole cake is weighed transparently at the desk before boxing, with a clear printed or WhatsApp bill.",
    photo: assets.photos.boxingCake,
  },
  {
    floor: "01",
    depth: "-3.0M · FLOOR B1",
    stat: "7 Signature Cakes",
    title: "Welcome to the B1 doorway",
    body: "Seven signature eggless cakes Jhansi asks for by name, from Triple Chocolate to Refreshing Paan Exotic.",
    photo: assets.photos.pipingInscription,
  },
] as const;

export function Staircase() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          let lastReported = -1;

          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=2600",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, self.progress)})`;
              }
              const idx = Math.min(
                DESCENT_STEPS.length - 1,
                Math.floor(self.progress * DESCENT_STEPS.length)
              );
              if (idx !== lastReported) {
                lastReported = idx;
                setActiveIdx(idx);
                const step = DESCENT_STEPS[idx];
                setCurrentFloor(step.floor, step.stat.toUpperCase());
              }
            },
          });
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const current = DESCENT_STEPS[activeIdx] ?? DESCENT_STEPS[0];

  return (
    <section
      ref={sectionRef}
      id="the-stairs"
      data-floor="07"
      data-floor-label="THE STAIRS"
      aria-label="Seven steps down to 7ven Heaven"
      className="relative min-h-[100svh] w-full bg-[var(--buttercream)] text-[#150D18] flex items-center py-20 lg:py-16 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 border-b border-[#150D18]/15 pb-4 mb-8 lg:mb-10 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cherry)]" />
            <span className="font-data text-[11px] tracking-[0.18em] text-[#150D18]/75">
              SEVEN STEPS TO B1 · CIVIL LINES
            </span>
          </div>
          <span className="font-data text-[11px] tracking-[0.18em] text-[#150D18]/60">
            ELEVATION {current.depth}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          <div className="lg:col-span-6 flex items-stretch gap-4 sm:gap-5">
            <div className="hidden sm:flex flex-col items-center justify-between py-2 select-none">
              <span className="font-data text-[10px] tracking-[0.12em] text-[#150D18]/45">
                G
              </span>
              <div className="relative my-3 w-[2px] flex-1 bg-[#150D18]/12 overflow-hidden">
                <div
                  ref={progressBarRef}
                  style={{
                    transformOrigin: "top center",
                    transform: `scaleY(${(activeIdx + 1) / DESCENT_STEPS.length})`,
                  }}
                  className="absolute inset-0 bg-[var(--cherry)] transition-transform duration-300 ease-out"
                />
              </div>
              <span className="font-data text-[10px] tracking-[0.12em] text-[var(--cherry)]">
                B1
              </span>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#150D18]/15 bg-[#150D18] aspect-[4/3] lg:aspect-[5/6] max-h-[580px] shadow-[0_24px_60px_-24px_rgba(21,13,24,0.35)]">
              {DESCENT_STEPS.map((step, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <img
                    key={step.floor}
                    src={step.photo.src}
                    alt={isActive ? step.photo.alt : ""}
                    aria-hidden={isActive ? undefined : true}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.04]"
                    }`}
                  />
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#150D18]/88 via-[#150D18]/35 to-transparent p-5 sm:p-6 pt-16 flex items-end justify-between gap-4">
                <div>
                  <p className="font-data text-[10px] tracking-[0.18em] text-[var(--halo)]">
                    STEP {current.floor} OF 07
                  </p>
                  <p className="mt-1 font-whisper text-2xl sm:text-3xl text-[var(--buttercream)]">
                    {current.title}
                  </p>
                </div>
                <span className="hidden sm:inline-block font-data text-[10px] tracking-[0.14em] text-[var(--buttercream)]/70">
                  1081 · SHIVPURI RD
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="mb-6 text-center lg:text-left">
              <h2
                className="font-shout text-[#150D18]"
                style={{ fontSize: "clamp(2.4rem, 4.4vw, 3.8rem)" }}
              >
                SEVEN REASONS TO{" "}
                <span className="font-whisper text-[var(--cherry)]">
                  walk down.
                </span>
              </h2>
            </div>

            <ol className="divide-y divide-[#150D18]/14 border-y border-[#150D18]/14">
              {DESCENT_STEPS.map((step, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <li key={step.floor}>
                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        setActiveIdx(idx);
                        setCurrentFloor(step.floor, step.stat.toUpperCase());
                      }}
                      aria-expanded={isActive}
                      className={`group relative w-full text-left py-3.5 sm:py-4 transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#150D18]/[0.035] px-4 sm:px-5"
                          : "px-2 sm:px-3 hover:bg-[#150D18]/[0.02]"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 inset-y-0 w-[3px] bg-[var(--cherry)]"
                        />
                      )}

                      <div className="flex items-baseline justify-between gap-4">
                        <div
                          className="flex items-baseline gap-4 sm:gap-5 transition-transform duration-300"
                          style={{
                            paddingLeft: `calc(${idx} * 0.35rem)`,
                          }}
                        >
                          <span
                            className={`font-data text-xs sm:text-sm tracking-[0.1em] transition-colors ${
                              isActive
                                ? "text-[var(--cherry)]"
                                : isPassed
                                  ? "text-[#150D18]/55"
                                  : "text-[#150D18]/35 group-hover:text-[#150D18]/70"
                            }`}
                          >
                            {step.floor}
                          </span>

                          <span
                            className={`font-shout tracking-tight transition-colors ${
                              isActive
                                ? "text-2xl sm:text-3xl text-[#150D18]"
                                : isPassed
                                  ? "text-xl sm:text-2xl text-[#150D18]/65"
                                  : "text-xl sm:text-2xl text-[#150D18]/40 group-hover:text-[#150D18]/75"
                            }`}
                          >
                            {step.stat}
                          </span>
                        </div>

                        <span
                          className={`hidden sm:inline-block font-data text-[10px] tracking-[0.14em] transition-opacity ${
                            isActive
                              ? "text-[#150D18]/65 opacity-100"
                              : "opacity-0 group-hover:opacity-50 text-[#150D18]/50"
                          }`}
                        >
                          {isActive ? "ACTIVE" : "VIEW"}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key={step.floor}
                            initial={
                              prefersReduced
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              prefersReduced
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.28,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p
                              className="pt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#150D18]/72 max-w-lg"
                              style={{
                                paddingLeft: `calc(${idx} * 0.35rem + 2.4rem)`,
                              }}
                            >
                              {step.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
