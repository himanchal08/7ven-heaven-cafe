"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/config/assets";
import { useReveal } from "@/lib/motion/useReveal";
import { SlotWord } from "@/components/type/SlotWord";
import { ScribbleArrow } from "@/components/type/Scribble";

gsap.registerPlugin(ScrollTrigger);

const OCCASION_SLOTS = [
  "birthdays",
  "breakups",
  "board exams",
  "11:58 PM surprises",
] as const;

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const swipePathRef = useRef<SVGPathElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);

  useReveal(paraRef, {
    mode: "scrub-words",
    start: "top 82%",
    end: "bottom 42%",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (swipePathRef.current) {
        const len = swipePathRef.current.getTotalLength();
        gsap.set(swipePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(swipePathRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: swipePathRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      data-floor="05"
      data-floor-label="MIDNIGHT CLUB"
      aria-label="Midnight Manifesto"
      className="relative min-h-[85svh] w-full bg-[#150D18] text-[var(--buttercream)] flex items-center py-24 md:py-36 overflow-hidden"
    >
      <img
        ref={bgRef}
        src={assets.photos.pipingInscription.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-[0.14] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#150D18]/80 via-[#150D18]/55 to-[#150D18]/90"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12 space-y-10 sm:space-y-14 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 border-b border-[var(--line-dark)] pb-4">
          <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--halo)]">
            THE MIDNIGHT MANIFESTO
          </span>
          <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--muted-on-dark)]">
            10:00 AM - 12:00 AM IST
          </span>
        </div>

        <p
          ref={paraRef}
          className="font-display candle-glow-text text-[var(--buttercream)] leading-[1.22]"
          style={{ fontSize: "clamp(1.85rem, 4.1vw, 3.55rem)" }}
        >
          Birthdays at 11:58. Breakups at 10:40. Board-exam survival at 9.
          Whatever it is,
        </p>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-5 pt-2">
          <SlotWord
            words={OCCASION_SLOTS}
            intervalMs={2200}
            className="text-2xl sm:text-4xl md:text-5xl"
          />

          <span
            className="relative inline-block font-display accent-word text-[var(--buttercream)] leading-[1.12]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
          >
            …deserves cake.
            <svg
              viewBox="0 0 260 22"
              fill="none"
              aria-hidden="true"
              className="absolute -bottom-2.5 left-0 w-full h-4 text-[var(--halo)]"
            >
              <path
                ref={swipePathRef}
                d="M4 13 C 42 3, 76 21, 118 11 C 160 1, 200 19, 256 9"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-3 pt-4">
          <ScribbleArrow
            direction="loop-right"
            className="hidden sm:block w-16 h-9 shrink-0"
          />
          <p className="font-scribble text-2xl sm:text-[1.65rem] leading-[1.3] text-[var(--buttercream)]/88 -rotate-1">
            Especially at 11:50 PM when every other bakery has pulled the shutter.
          </p>
        </div>
      </div>
    </section>
  );
}
