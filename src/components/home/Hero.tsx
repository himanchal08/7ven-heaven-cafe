"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { CountdownChip } from "@/components/ui/CountdownChip";
import { HeroSliceStage } from "@/components/three/HeroSliceStage";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const arrowCurveRef = useRef<SVGPathElement>(null);
  const arrowHeadRef = useRef<SVGPathElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const lockup = lockupRef.current;
    if (!section || !lockup) return;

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

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from(lockup, {
          y: 34,
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.25)",
          clearProps: "transform",
        }).to(
          drawPaths,
          {
            strokeDashoffset: 0,
            duration: 0.65,
            stagger: 0.14,
            ease: "power2.out",
          },
          "-=0.4"
        );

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
      className="relative min-h-[100svh] w-full bg-after-hours text-[var(--buttercream)] flex flex-col justify-between pt-20 sm:pt-24 pb-7 sm:pb-8 overflow-x-clip"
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
              className="text-[var(--halo)] -mb-1 -mr-3"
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

            <p className="font-scribble text-2xl xl:text-[1.65rem] leading-[1.22] text-center text-[var(--halo)] -rotate-[6deg] pr-4">
              yes, it is a
              <br />
              basement.
            </p>
          </div>

          <div className="relative z-20 w-full flex flex-col items-center lg:pr-[60px] xl:pr-[90px]">
            <h1 className="sr-only">HEAVEN IS ONE FLOOR DOWNSTAIRS!</h1>

            <div
              ref={lockupRef}
              className="relative w-full max-w-[440px] sm:max-w-[660px] md:max-w-[800px] lg:max-w-[920px] xl:max-w-[1060px] select-none"
            >
              <img
                src={assets.three.heroFrostingLockup.src}
                alt={assets.three.heroFrostingLockup.alt}
                width={913}
                height={457}
                fetchPriority="high"
                draggable={false}
                className="block w-full h-auto [filter:drop-shadow(0_18px_34px_rgba(0,0,0,0.7))]"
              />
            </div>

            <p className="mt-4 lg:hidden font-scribble text-2xl sm:text-3xl text-[var(--halo)] -rotate-[4deg]">
              yes, it is a basement.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 w-full flex justify-center lg:mt-0 lg:w-auto lg:pointer-events-none lg:absolute lg:right-[-3%] xl:right-[-2%] lg:top-[12%] xl:top-[10%] z-30">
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
          className="order-1 md:order-2 group inline-flex items-center gap-2.5 font-body font-bold text-sm sm:text-base text-[var(--buttercream)]/85 hover:text-[var(--halo)] transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className="w-5 h-5 text-[var(--buttercream)]/75 group-hover:text-[var(--halo)] transition-transform duration-300 group-hover:translate-y-1"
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

        <div className="order-3 font-data text-base sm:text-lg leading-[1.2] tracking-[0.08em] text-[var(--buttercream)]/65 text-center md:text-right">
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
