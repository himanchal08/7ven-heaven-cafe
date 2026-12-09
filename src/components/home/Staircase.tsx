"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/config/assets";
import { setCurrentFloor, useSitePalette } from "@/lib/motion/floorStore";
import { getPaletteSpec } from "@/config/themes";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const DESCENT_STEPS = [
  {
    floor: "07",
    stat: "EST. 2018",
    title: "Eight years on Shivpuri Road",
    body: "Civil Lines' favourite semi-basement cake counter for family birthdays, college hangs, and last-minute celebrations.",
    note: "street level",
    dot: { cx: 190, cy: 127 },
  },
  {
    floor: "06",
    stat: "100% EGGLESS",
    title: "Every sponge. Zero exceptions.",
    body: "Classic cakes, exotic ganaches, warm brownies, and multi-tier showstoppers, baked 100% vegetarian in our kitchen.",
    note: "pure veg bakery",
    dot: { cx: 274, cy: 177 },
  },
  {
    floor: "05",
    stat: "OPEN TILL 12 AM",
    title: "Because cravings hate office hours",
    body: "Open daily 10:00 AM to midnight. Swing by after dinner for warm brownies, cold coffee, or an 11:45 PM birthday rescue.",
    note: "midnight club",
    dot: { cx: 358, cy: 227 },
  },
  {
    floor: "04",
    stat: "OPP. PRAMOD PETROL PUMP",
    title: "1081 Semi Basement, Civil Lines",
    body: "Easy two-wheeler and car pull-up access right on Shivpuri Road. Just spot the warm glow one floor down.",
    note: "easy landmark",
    dot: { cx: 442, cy: 277 },
  },
  {
    floor: "03",
    stat: "30+ CAFÉ BITES",
    title: "Way more than a cake shop",
    body: "Thin-crust café pizzas, grilled club sandwiches, thick shakes, ice cream sundaes, and hot crinkle-top brownies.",
    note: "full café counter",
    dot: { cx: 526, cy: 327 },
  },
  {
    floor: "02",
    stat: "EXACT WEIGHT, ALWAYS",
    title: "500g means 500g",
    body: "Every whole cake is weighed transparently right at the Civil Lines desk before boxing, with a clear printed or WhatsApp bill.",
    note: "zero guesswork",
    dot: { cx: 610, cy: 377 },
  },
  {
    floor: "01",
    stat: "7 SIGNATURE CAKES",
    title: "You've reached the doorway",
    body: "Seven signature eggless cakes Jhansi asks for by name, from Triple Chocolate Indulgence to Refreshing Paan Exotic.",
    note: "welcome to B1",
    dot: { cx: 726, cy: 426 },
  },
] as const;

const STEP_PATHS = [
  "M 148 77 L 148 127 L 232 127",
  "M 232 127 L 232 177 L 316 177",
  "M 316 177 L 316 227 L 400 227",
  "M 400 227 L 400 277 L 484 277",
  "M 484 277 L 484 327 L 568 327",
  "M 568 327 L 568 377 L 652 377",
  "M 652 377 L 652 426 L 790 426",
] as const;

export function Staircase() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const handrailRef = useRef<SVGPathElement>(null);
  const doorwayRef = useRef<SVGPathElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const paletteId = useSitePalette();
  const isDarkSurface = getPaletteSpec(paletteId).isLightHero;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];
          paths.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });

          if (handrailRef.current) {
            const hLen = handrailRef.current.getTotalLength();
            gsap.set(handrailRef.current, {
              strokeDasharray: hLen,
              strokeDashoffset: hLen,
            });
          }
          if (doorwayRef.current) {
            const dLen = doorwayRef.current.getTotalLength();
            gsap.set(doorwayRef.current, {
              strokeDasharray: dLen,
              strokeDashoffset: dLen,
            });
          }

          let lastReported = -1;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=2800",
              scrub: 0.8,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  DESCENT_STEPS.length - 1,
                  Math.floor(self.progress * DESCENT_STEPS.length)
                );
                if (idx !== lastReported) {
                  lastReported = idx;
                  setActiveIdx(idx);
                  const step = DESCENT_STEPS[idx];
                  setCurrentFloor(step.floor, step.stat);
                }
              },
            },
          });

          paths.forEach((p, idx) => {
            tl.to(
              p,
              {
                strokeDashoffset: 0,
                duration: 1,
                ease: "none",
              },
              idx
            );
          });

          if (handrailRef.current) {
            tl.to(
              handrailRef.current,
              { strokeDashoffset: 0, duration: 5.5, ease: "none" },
              0.3
            );
          }
          if (doorwayRef.current) {
            tl.to(
              doorwayRef.current,
              { strokeDashoffset: 0, duration: 1.2, ease: "none" },
              5.8
            );
          }
        }
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];
          paths.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });

          if (handrailRef.current) {
            const hLen = handrailRef.current.getTotalLength();
            gsap.set(handrailRef.current, {
              strokeDasharray: hLen,
              strokeDashoffset: hLen,
            });
          }
          if (doorwayRef.current) {
            const dLen = doorwayRef.current.getTotalLength();
            gsap.set(doorwayRef.current, {
              strokeDasharray: dLen,
              strokeDashoffset: dLen,
            });
          }

          let lastReported = -1;

          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=1400",
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  DESCENT_STEPS.length - 1,
                  Math.floor(self.progress * DESCENT_STEPS.length)
                );
                if (idx !== lastReported) {
                  lastReported = idx;
                  setActiveIdx(idx);
                  const step = DESCENT_STEPS[idx];
                  setCurrentFloor(step.floor, step.stat);
                }
              },
            },
          });

          paths.forEach((p, idx) => {
            mobileTl.to(
              p,
              { strokeDashoffset: 0, duration: 1, ease: "none" },
              idx
            );
          });

          if (handrailRef.current) {
            mobileTl.to(
              handrailRef.current,
              { strokeDashoffset: 0, duration: 5.5, ease: "none" },
              0.3
            );
          }
          if (doorwayRef.current) {
            mobileTl.to(
              doorwayRef.current,
              { strokeDashoffset: 0, duration: 1.2, ease: "none" },
              5.8
            );
          }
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
      className={`relative min-h-[100svh] w-full flex items-center pt-[74px] pb-6 lg:py-12 overflow-hidden transition-colors duration-400 ${
        isDarkSurface
          ? "bg-[var(--night)] text-[var(--buttercream)]"
          : "surface-light bg-[var(--buttercream)] text-night"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        <div
          className={`flex flex-col sm:flex-row items-center sm:justify-between gap-1.5 sm:gap-4 border-b pb-3 lg:pb-4 mb-4 lg:mb-10 text-center sm:text-left ${
            isDarkSurface ? "border-[var(--line-dark)]" : "border-night/15"
          }`}
        >
          <span
            className={`font-data text-lg sm:text-xl leading-none tracking-[0.08em] ${
              isDarkSurface ? "text-[var(--buttercream)]/75" : "text-night/75"
            }`}
          >
            THE DESCENT · SEVEN STEPS TO B1
          </span>
          <div
            className={`inline-flex items-center gap-1.5 font-data text-lg sm:text-xl leading-none tracking-[0.08em] ${
              isDarkSurface ? "text-[var(--halo)]" : "text-[var(--accent-light)]"
            }`}
          >
            <span>STEP</span>
            <span className="relative inline-flex h-5 w-[2ch] overflow-hidden justify-center items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.floor}
                  initial={prefersReduced ? false : { y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? undefined : { y: -12, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block leading-none"
                >
                  {current.floor}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>/ 07</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <svg
              viewBox="0 0 820 500"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`w-full max-h-[190px] sm:max-h-[240px] lg:max-h-none h-auto ${
                isDarkSurface ? "text-[var(--buttercream)]" : "text-night"
              }`}
              role="img"
              aria-label="Architectural 7-step staircase going down to B1"
            >
              <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="2">
                <path d="M 32 77 L 148 77" />
                {STEP_PATHS.map((d, i) => (
                  <path key={`ghost-${i}`} d={d} />
                ))}
                <path d="M 164 42 L 644 326" />
                <path d="M 692 426 L 692 318 L 762 318 L 762 426" />
              </g>

              <path
                d="M 32 77 L 148 77"
                stroke="currentColor"
                strokeWidth="2.8"
              />

              {STEP_PATHS.map((d, i) => (
                <path
                  key={`step-${i}`}
                  id={`step-0${7 - i}`}
                  ref={(el) => {
                    pathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="currentColor"
                  strokeWidth="2.8"
                />
              ))}

              <path
                id="handrail"
                ref={handrailRef}
                d="M 164 42 L 644 326"
                stroke="currentColor"
                strokeWidth="2"
                strokeOpacity="0.7"
              />

              <path
                ref={doorwayRef}
                d="M 692 426 L 692 318 L 762 318 L 762 426"
                stroke={isDarkSurface ? "var(--halo)" : "var(--cherry)"}
                strokeWidth="2.8"
              />

              <text
                x="727"
                y="376"
                textAnchor="middle"
                fill={isDarkSurface ? "var(--halo)" : "var(--cherry)"}
                stroke="none"
                fontSize="14"
                fontWeight="600"
                letterSpacing="2"
                opacity={activeIdx === DESCENT_STEPS.length - 1 ? 1 : 0.45}
              >
                B1
              </text>

              {DESCENT_STEPS.map((s, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <g
                    key={s.floor}
                    onClick={() => {
                      playPop();
                      setActiveIdx(idx);
                      setCurrentFloor(s.floor, s.stat);
                    }}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={s.dot.cx}
                        cy={s.dot.cy}
                        r="13"
                        fill={isDarkSurface ? "var(--halo)" : "var(--cherry)"}
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={s.dot.cx}
                      cy={s.dot.cy}
                      r={isActive ? "6.5" : "4"}
                      fill={
                        isActive
                          ? isDarkSurface
                            ? "var(--halo)"
                            : "var(--cherry)"
                          : isPassed
                            ? "currentColor"
                            : isDarkSurface
                              ? "var(--night)"
                              : "var(--buttercream)"
                      }
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-2 lg:mt-0 lg:absolute lg:bottom-2 lg:left-2 mx-auto lg:mx-0 w-full max-w-[210px] sm:max-w-[260px] lg:w-60 xl:w-64 overflow-hidden rounded-xl border border-night/18 bg-night shadow-[0_18px_38px_-14px_rgba(21,13,24,0.35)]">
              <div className="relative aspect-[16/9] lg:aspect-[16/10]">
                <img
                  src={assets.photos.entranceStairs.src}
                  alt={assets.photos.entranceStairs.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded bg-night/88 px-2.5 py-0.5 font-data text-base leading-none tracking-[0.06em] text-[var(--halo)]">
                  B1 · SHIVPURI RD
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:gap-8 text-center lg:text-left items-center lg:items-start">
            <div className="w-full space-y-2.5 lg:space-y-4">
              <div className="inline-flex items-center gap-3">
                <span
                  className={`relative inline-flex h-7 overflow-hidden items-center font-data text-2xl leading-none tracking-[0.08em] ${
                    isDarkSurface ? "text-[var(--halo)]" : "text-[var(--accent-light)]"
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={current.floor}
                      initial={prefersReduced ? false : { y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -18, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="block leading-none"
                    >
                      {current.floor}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px w-6 ${
                    isDarkSurface ? "bg-[var(--buttercream)]/25" : "bg-night/25"
                  }`}
                />
                <span
                  className={`font-data text-lg leading-none uppercase tracking-[0.08em] ${
                    isDarkSurface ? "text-[var(--buttercream)]/70" : "text-night/65"
                  }`}
                >
                  {current.note}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.floor}
                  initial={prefersReduced ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? undefined : { y: -10, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3.5"
                >
                  <h2
                    className={`font-display leading-[1.08] ${
                      isDarkSurface ? "text-[var(--buttercream)]" : "text-night"
                    }`}
                    style={{ fontSize: "clamp(1.85rem, 3.9vw, 3.4rem)" }}
                  >
                    {current.stat}
                  </h2>

                  <h3
                    className={`font-display text-lg sm:text-2xl font-medium leading-[1.24] ${
                      isDarkSurface ? "text-[var(--halo)]" : "text-[var(--accent-light)]"
                    }`}
                  >
                    {current.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-base leading-[1.72] max-w-md mx-auto lg:mx-0 ${
                      isDarkSurface ? "text-prose-dark" : "text-prose-light"
                    }`}
                  >
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className={`w-full pt-3 lg:pt-5 border-t ${
                isDarkSurface ? "border-[var(--line-dark)]" : "border-night/15"
              }`}
            >
              <div className="flex items-center justify-center lg:justify-between mb-2 lg:mb-3">
                <p
                  className={`font-data text-base leading-none tracking-[0.08em] ${
                    isDarkSurface ? "text-[var(--buttercream)]/60" : "text-night/55"
                  }`}
                >
                  SELECT STEP OR SCROLL ↓
                </p>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-1.5">
                {DESCENT_STEPS.map((step, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={step.floor}
                      type="button"
                      onClick={() => {
                        playPop();
                        setActiveIdx(idx);
                        setCurrentFloor(step.floor, step.stat);
                      }}
                      className={`h-9 min-w-[44px] border-b-2 px-2 font-data text-xl leading-none tracking-[0.06em] transition-all cursor-pointer ${
                        active
                          ? isDarkSurface
                            ? "border-[var(--halo)] text-[var(--buttercream)]"
                            : "border-[var(--accent-light)] text-night"
                          : isDarkSurface
                            ? "border-transparent text-[var(--buttercream)]/45 hover:border-[var(--buttercream)]/30 hover:text-[var(--buttercream)]"
                            : "border-transparent text-night/45 hover:border-night/30 hover:text-night"
                      }`}
                    >
                      {step.floor}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
