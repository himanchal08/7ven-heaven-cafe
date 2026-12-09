"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/siteConfig";
import { PipedHeroHeadline } from "@/components/PipedHeroHeadline";
import { CountdownChip } from "@/components/ui/CountdownChip";
import { HeroSliceStage } from "@/components/three/HeroSliceStage";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";
import { useSitePalette } from "@/lib/motion/floorStore";
import { getPaletteSpec } from "@/config/themes";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const arrowCurveRef = useRef<SVGPathElement>(null);
  const arrowHeadRef = useRef<SVGPathElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const paletteId = useSitePalette();
  const isLightHero = getPaletteSpec(paletteId).isLightHero;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const runReveal = () => {
      if (cancelled) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      ctx = gsap.context(() => {
        const drawPaths = [
          arrowCurveRef.current,
          arrowHeadRef.current,
        ].filter(Boolean) as SVGPathElement[];

        drawPaths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        if (drawPaths.length > 0) {
          gsap.to(drawPaths, {
            strokeDashoffset: 0,
            duration: 0.65,
            stagger: 0.14,
            delay: 0.45,
            ease: "power2.out",
          });
        }

        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          if (stageWrapRef.current) {
            gsap.to(stageWrapRef.current, {
              yPercent: -10,
              rotateY: 14,
              rotateZ: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        });
      }, section);
    };

    let played = false;
    const triggerOnce = () => {
      if (played || cancelled) return;
      played = true;
      runReveal();
    };

    const alreadyOpened = Boolean(
      (window as Window & { __7hDoorsOpened?: boolean }).__7hDoorsOpened
    );
    if (alreadyOpened) {
      triggerOnce();
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    }

    window.addEventListener("7h:doors-open", triggerOnce, { once: true });
    const fallbackId = window.setTimeout(triggerOnce, 1050);

    return () => {
      cancelled = true;
      window.removeEventListener("7h:doors-open", triggerOnce);
      window.clearTimeout(fallbackId);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-floor="G"
      data-floor-label="HERO"
      aria-label="7ven Heaven Cafe: Heaven is one floor downstairs"
      className={`relative min-h-[100svh] w-full flex flex-col justify-between pt-20 sm:pt-24 pb-7 sm:pb-8 overflow-x-clip transition-colors duration-400 ${
        isLightHero
          ? "surface-light bg-[var(--buttercream)] text-night"
          : "bg-after-hours text-[var(--buttercream)]"
      }`}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 py-4 sm:py-6">
        <div className="relative w-full max-w-[1380px] flex flex-col lg:flex-row items-center justify-center">
          <div className="hidden lg:flex flex-col items-end absolute left-[0%] xl:left-[1%] top-[28%] z-30 pointer-events-none select-none">
            <svg
              width="98"
              height="64"
              viewBox="0 0 108 68"
              fill="none"
              aria-hidden="true"
              className={`-mb-1 -mr-3 ${
                isLightHero ? "text-[var(--accent-light)]" : "text-[var(--halo)]"
              }`}
            >
              <path
                ref={arrowCurveRef}
                d="M 10 62 C 8 30, 34 16, 56 26 C 68 32, 60 44, 48 40 C 38 36, 46 14, 98 16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                ref={arrowHeadRef}
                d="M 86 8 L 100 16 L 87 25"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p
              className={`font-scribble text-2xl xl:text-[1.65rem] leading-[1.22] text-center -rotate-[6deg] pr-4 ${
                isLightHero ? "text-[var(--accent-light)]" : "text-[var(--halo)]"
              }`}
            >
              yes, it is a
              <br />
              basement.
            </p>
          </div>

          <div className="relative z-20 w-full flex flex-col items-center lg:pr-[120px] xl:pr-[150px]">
            <PipedHeroHeadline
              showSprinkles
              surface={isLightHero ? "light" : "dark"}
              animate="both"
              startDelay={0.05}
              className="w-full max-w-[440px] sm:max-w-[660px] md:max-w-[800px] lg:max-w-[880px] xl:max-w-[1000px]"
            />

            <p
              className={`mt-4 lg:hidden font-scribble text-2xl sm:text-3xl -rotate-[4deg] ${
                isLightHero ? "text-[var(--accent-light)]" : "text-[var(--halo)]"
              }`}
            >
              yes, it is a basement.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 w-full flex justify-center lg:mt-0 lg:w-auto lg:pointer-events-none lg:absolute lg:right-[-2%] xl:right-[0%] lg:top-[11%] xl:top-[9%] z-30">
            <div
              ref={stageWrapRef}
              className="pointer-events-auto w-full lg:w-auto will-change-transform [perspective:1100px]"
            >
              <HeroSliceStage />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 pt-2 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <CountdownChip className="order-2 md:order-1" />

        <button
          type="button"
          onClick={() => {
            playPop();
            scrollToTarget("#the-stairs");
          }}
          className={`order-1 md:order-2 group inline-flex items-center gap-2.5 font-body font-bold text-sm sm:text-base transition-colors cursor-pointer ${
            isLightHero
              ? "text-night/85 hover:text-[var(--accent-light)]"
              : "text-[var(--buttercream)]/85 hover:text-[var(--halo)]"
          }`}
        >
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className={`w-5 h-5 transition-transform duration-300 group-hover:translate-y-1 ${
              isLightHero
                ? "text-night/75 group-hover:text-[var(--accent-light)]"
                : "text-[var(--buttercream)]/75 group-hover:text-[var(--halo)]"
            }`}
            aria-hidden="true"
          >
            <path
              d="M2 20 H8 V14 H14 V8 H20 V2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="link-icing pb-1">take the stairs ↓</span>
        </button>

        <div
          className={`order-3 font-data text-base sm:text-lg leading-[1.2] tracking-[0.08em] text-center md:text-right ${
            isLightHero ? "text-night/70" : "text-[var(--buttercream)]/65"
          }`}
        >
          <p className="font-data text-base sm:text-lg leading-[1.2]">
            JHANSI · EST. {siteConfig.established}
          </p>
          <p className="font-data text-base sm:text-lg leading-[1.2]">
            SCROLL TO DESCEND
          </p>
        </div>
      </div>
    </section>
  );
}
