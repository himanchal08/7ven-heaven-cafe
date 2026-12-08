"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/config/assets";
import { setCurrentFloor } from "@/lib/motion/floorStore";

gsap.registerPlugin(ScrollTrigger);

const DESCENT_STEPS = [
  {
    floor: "07",
    stat: "EST. 2018",
    title: "Eight years on Shivpuri Road",
    body: "Civil Lines' favourite semi-basement cake counter for family birthdays, college hangs, and last-minute celebrations.",
    note: "step 07 · street level",
    dot: { cx: 190, cy: 127 },
  },
  {
    floor: "06",
    stat: "100% EGGLESS",
    title: "Every sponge. Zero exceptions.",
    body: "Classic cakes, exotic ganaches, warm brownies, and multi-tier showstoppers, baked 100% vegetarian in our kitchen.",
    note: "step 06 · pure veg bakery",
    dot: { cx: 274, cy: 177 },
  },
  {
    floor: "05",
    stat: "TILL 12 AM",
    title: "Because cravings hate office hours",
    body: "Open daily 10:00 AM to midnight. Swing by after dinner for warm brownies, cold coffee, or an 11:45 PM birthday rescue.",
    note: "step 05 · midnight club",
    dot: { cx: 358, cy: 227 },
  },
  {
    floor: "04",
    stat: "NO. 1081",
    title: "Opposite Pramod Petrol Pump",
    body: "Easy two-wheeler and car pull-up access right on Shivpuri Road, Civil Lines. Just spot the warm glow downstairs.",
    note: "step 04 · easy landmark",
    dot: { cx: 442, cy: 277 },
  },
  {
    floor: "03",
    stat: "30+ BITES",
    title: "Way more than a cake shop",
    body: "Thin-crust café pizzas, grilled club sandwiches, thick shakes, ice cream sundaes, and hot crinkle-top brownies.",
    note: "step 03 · full café counter",
    dot: { cx: 526, cy: 327 },
  },
  {
    floor: "02",
    stat: "EXACT WEIGHT",
    title: "500g means 500g",
    body: "Every whole cake is weighed transparently right at the Civil Lines desk before boxing, with a clear printed or WhatsApp bill.",
    note: "step 02 · zero guesswork",
    dot: { cx: 610, cy: 377 },
  },
  {
    floor: "01",
    stat: "7 WONDERS",
    title: "You've reached the doorway",
    body: "Seven signature eggless cakes Jhansi asks for by name, from Triple Chocolate Indulgence to Refreshing Paan Exotic.",
    note: "step 01 · welcome to B1",
    dot: { cx: 726, cy: 426 },
  },
] as const;

const STEP_PATHS = [
  "M 148 77 C 150 95 147 111 149 127 C 178 125 205 129 232 127",
  "M 232 127 C 234 145 231 161 233 177 C 263 175 289 179 316 177",
  "M 316 177 C 318 195 315 211 317 227 C 347 225 373 229 400 227",
  "M 400 227 C 402 245 399 262 401 277 C 431 275 457 279 484 277",
  "M 484 277 C 486 295 483 312 485 327 C 515 325 541 329 568 327",
  "M 568 327 C 570 345 567 362 569 377 C 599 375 625 379 652 377",
  "M 652 377 C 654 395 651 412 653 427 C 696 425 744 428 790 426",
] as const;

/**
 * Floors 07 -> 01: The Pinned 7-Step Descent.
 * Draws the user's hand-drawn `staircase-down.svg` step-by-step on scroll,
 * ticking the navbar LiftDisplay from 07 down to 01.
 */
export function Staircase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const handrailRef = useRef<SVGPathElement>(null);
  const doorwayRef = useRef<SVGPathElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop pinned scroll choreography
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
              end: "+=1800",
              scrub: true,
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
      className="relative min-h-[100svh] w-full bg-[var(--buttercream)] text-[var(--night)] flex items-center py-20 lg:py-12 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Top Editorial Meta Row */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 sm:gap-4 border-b border-[var(--line-light)] pb-4 mb-8 lg:mb-10 text-center sm:text-left">
          <span className="font-led text-[11px] tracking-[0.18em] text-[var(--night)]/70">
            THE DESCENT · SEVEN STEPS TO B1
          </span>
          <span className="font-led text-[11px] tracking-[0.18em] text-[var(--cherry)]">
            STEP {current.floor} / 07
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Hand-Drawn 7-Step Staircase SVG + Night Entrance Peek */}
          <div className="lg:col-span-7 relative">
            <svg
              viewBox="0 0 820 500"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-auto text-[var(--night)]"
              role="img"
              aria-label="Hand-drawn 7-step staircase going down to B1"
            >
              {/* Faint ghost blueprint of the entire staircase */}
              <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="2.2">
                <path d="M 32 76 Q 90 73 148 77" />
                {STEP_PATHS.map((d, i) => (
                  <path key={`ghost-${i}`} d={d} />
                ))}
                <path d="M 164 42 C 316 132 484 232 644 326" />
                <path d="M 690 426 L 690 334 C 690 296 762 296 762 334 L 762 426" />
              </g>

              {/* Street Landing G */}
              <path
                d="M 32 76 Q 90 73 148 77"
                stroke="currentColor"
                strokeWidth="3"
              />

              {/* Animated Drawn Steps 07 -> 01 */}
              {STEP_PATHS.map((d, i) => (
                <path
                  key={`step-${i}`}
                  ref={(el) => {
                    pathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke={i <= activeIdx ? "#150D18" : "currentColor"}
                  strokeWidth="3.2"
                />
              ))}

              {/* Handrail */}
              <path
                ref={handrailRef}
                d="M 164 42 C 316 132 484 232 644 326"
                stroke="#150D18"
                strokeWidth="2.4"
                strokeOpacity="0.85"
              />

              {/* B1 Arch Doorway */}
              <path
                ref={doorwayRef}
                d="M 690 426 L 690 334 C 690 296 762 296 762 334 L 762 426"
                stroke="#E1213A"
                strokeWidth="3"
              />

              {/* Pendant Lamp glow inside B1 Doorway */}
              <g stroke="#150D18" strokeWidth="2">
                <path d="M 726 306 L 726 326" />
                <path d="M 718 332 C 722 339 730 339 734 332" />
              </g>

              {/* Interactive Step Indicator Nodes */}
              {DESCENT_STEPS.map((s, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <g
                    key={s.floor}
                    onClick={() => {
                      setActiveIdx(idx);
                      setCurrentFloor(s.floor, s.stat);
                    }}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={s.dot.cx}
                        cy={s.dot.cy}
                        r="14"
                        fill="#E1213A"
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={s.dot.cx}
                      cy={s.dot.cy}
                      r={isActive ? "7.5" : "4.5"}
                      fill={
                        isActive
                          ? "#E1213A"
                          : isPassed
                            ? "#150D18"
                            : "#F6EAD7"
                      }
                      stroke="#150D18"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Real Night-Staircase Photo Peek tucked beneath landing */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-2 lg:left-2 mx-auto lg:mx-0 w-full max-w-xs lg:w-56 xl:w-64 overflow-hidden rounded-xl border border-[var(--line-light)] shadow-xl">
              <div className="relative aspect-[16/9]">
                <img
                  src={assets.photos.entranceStairs.src}
                  alt={assets.photos.entranceStairs.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded bg-[var(--night)]/85 px-2 py-0.5 font-led text-[9px] tracking-[0.14em] text-[var(--halo)]">
                  B1 · SHIVPURI RD
                </span>
              </div>
            </div>
          </div>

          {/* Right: Active Step Truth Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-center lg:text-left items-center lg:items-start">
            <div className="space-y-4">
              <span className="font-scribble text-2xl text-[var(--cherry)] block -rotate-1">
                {current.note}
              </span>

              <h2
                className="font-shout text-[var(--night)]"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
              >
                {current.stat}
              </h2>

              <h3 className="font-whisper text-3xl sm:text-4xl text-[var(--night)]">
                {current.title}
              </h3>

              <p className="text-base sm:text-lg text-[var(--muted-on-light)] leading-relaxed max-w-md mx-auto lg:mx-0">
                {current.body}
              </p>
            </div>

            {/* Interactive Step Buttons (Mobile-friendly + direct desktop jumping) */}
            <div className="w-full pt-4 border-t border-[var(--line-light)]">
              <p className="font-led text-[10px] tracking-[0.16em] text-[var(--night)]/55 mb-3">
                TAP ANY STEP OR KEEP SCROLLING ↓
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {DESCENT_STEPS.map((step, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={step.floor}
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setCurrentFloor(step.floor, step.stat);
                      }}
                      className={`h-9 min-w-[44px] rounded-md border px-2.5 font-led text-xs transition-all cursor-pointer ${
                        active
                          ? "border-[var(--night)] bg-[var(--night)] text-[var(--halo)]"
                          : "border-[var(--line-light)] bg-transparent text-[var(--night)]/70 hover:border-[var(--night)] hover:text-[var(--night)]"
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
