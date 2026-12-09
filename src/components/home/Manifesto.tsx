"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/config/assets";
import { playPop } from "@/lib/motion/sound";
import { SlotWord } from "@/components/type/SlotWord";
import { ScribbleArrow } from "@/components/type/Scribble";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS =
  "Birthdays at 11:58. Breakups at 10:40. Board-exam survival at 9. Whatever it is,".split(
    " "
  );

const OCCASION_SLOTS = [
  "birthdays",
  "breakups",
  "board exams",
  "11:58 PM surprises",
] as const;

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const swipePathRef = useRef<SVGPathElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const garnishScrollRef = useRef<HTMLDivElement>(null);
  const garnishTiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (paraRef.current) {
        const words = paraRef.current.querySelectorAll("[data-manifesto-word]");
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                end: "center 36%",
                scrub: true,
              },
            }
          );
        }
      }

      if (garnishScrollRef.current) {
        gsap.fromTo(
          garnishScrollRef.current,
          { y: -56, rotation: -8 },
          {
            y: 56,
            rotation: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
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

  const handleGarnishMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !garnishTiltRef.current
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 18).toFixed(2);
    const ry = (px * 20).toFixed(2);
    garnishTiltRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(16px) scale(1.08)`;
  };

  const handleGarnishLeave = () => {
    if (!garnishTiltRef.current) return;
    garnishTiltRef.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
  };

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      data-floor="05"
      data-floor-label="MIDNIGHT CLUB"
      aria-label="Midnight Manifesto"
      className="relative w-full bg-night text-[var(--buttercream)] flex items-center py-14 sm:py-18 md:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center justify-end absolute inset-y-0 right-0 left-0 z-10 mx-auto max-w-6xl pr-8 lg:pr-12"
      >
        <div ref={garnishScrollRef} className="will-change-transform">
          <div
            className="animate-float-slow"
            style={{ animationDuration: "5.2s" }}
          >
            <button
              type="button"
              tabIndex={-1}
              onClick={() => playPop()}
              onPointerDown={handleGarnishMove}
              onPointerMove={handleGarnishMove}
              onPointerUp={handleGarnishLeave}
              onPointerCancel={handleGarnishLeave}
              onPointerLeave={handleGarnishLeave}
              aria-label="Chocolate pastry slice"
              className="pointer-events-auto relative group cursor-pointer focus:outline-none [perspective:900px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-55 transition-opacity duration-500 group-hover:opacity-95"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,194,61,0.22) 0%, rgba(225,33,58,0.12) 45%, transparent 72%)",
                }}
              />
              <div
                ref={garnishTiltRef}
                className="relative transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d] group-active:scale-95"
              >
                <img
                  src={assets.garnish.chocolatePastrySlice}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="w-56 lg:w-72 xl:w-80 h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.58)]"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12 space-y-10 sm:space-y-14 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 pb-1">
          <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--halo)]">
            THE MIDNIGHT MANIFESTO
          </span>
          <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--muted-on-dark)]">
            10:00 AM - 12:00 AM IST
          </span>
        </div>

        <p
          ref={paraRef}
          className="font-display text-[var(--buttercream)] leading-[1.24] md:max-w-[70%]"
          style={{ fontSize: "clamp(1.85rem, 4.1vw, 3.55rem)" }}
        >
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              data-manifesto-word
              className="inline-block mr-[0.26em] last:mr-0"
            >
              {word}
            </span>
          ))}
        </p>

        <div
          className="flex flex-col items-center md:items-start gap-2 pt-2"
          style={{ fontSize: "clamp(1.85rem, 4.1vw, 3.55rem)" }}
        >
          <SlotWord words={OCCASION_SLOTS} intervalMs={2200} />

          <span className="relative inline-block font-display text-[var(--halo)] leading-[1.15]">
            …deserves cake.
            <svg
              viewBox="0 0 260 22"
              fill="none"
              aria-hidden="true"
              className="w-full h-3.5 sm:h-4 mt-1 text-[var(--halo)]"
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
