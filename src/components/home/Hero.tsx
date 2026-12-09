"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { siteConfig } from "@/config/siteConfig";
import { CountdownChip } from "@/components/ui/CountdownChip";
import { HeroSliceStage } from "@/components/three/HeroSliceStage";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const arrowTopRef = useRef<SVGPathElement>(null);
  const arrowBottomRef = useRef<SVGPathElement>(null);
  const arrowHeadRef = useRef<SVGPathElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    const l3 = line3Ref.current;
    if (!section || !l1 || !l2 || !l3) return;

    let cancelled = false;
    let split3: SplitText | null = null;
    let ctx: gsap.Context | null = null;

    const runReveal = () => {
      if (cancelled) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      ctx = gsap.context(() => {
        split3 = SplitText.create(l3, {
          type: "chars",
          mask: "chars",
        });

        const drawPaths = [
          arrowTopRef.current,
          arrowBottomRef.current,
          arrowHeadRef.current,
        ].filter(Boolean) as SVGPathElement[];

        drawPaths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from([l1, l2], {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          clearProps: "transform",
        })
          .from(
            split3.chars,
            {
              yPercent: -112,
              rotate: -4,
              opacity: 0,
              duration: 0.72,
              stagger: 0.03,
              ease: "back.out(1.6)",
              clearProps: "transform",
            },
            "-=0.52"
          )
          .to(
            drawPaths,
            {
              strokeDashoffset: 0,
              duration: 0.65,
              stagger: 0.14,
              ease: "power2.out",
            },
            "-=0.35"
          );

        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          if (stageWrapRef.current) {
            gsap.to(stageWrapRef.current, {
              yPercent: -10,
              rotateY: 16,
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
      if (document.fonts?.ready) {
        document.fonts.ready.then(runReveal);
      } else {
        runReveal();
      }
    };

    // Sync hero reveal right as the lift doors open (with safe fallback timeout)
    window.addEventListener("7h:doors-open", triggerOnce, { once: true });
    const fallbackId = window.setTimeout(triggerOnce, 1050);

    return () => {
      cancelled = true;
      window.removeEventListener("7h:doors-open", triggerOnce);
      window.clearTimeout(fallbackId);
      ctx?.revert();
      split3?.revert();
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
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-6 sm:py-8">
        <div className="relative w-full max-w-[1220px] flex flex-col lg:block items-center">
          <div className="hidden lg:flex flex-col items-center absolute left-[2%] xl:left-[4%] top-[24%] z-30 pointer-events-none select-none">
            <svg
              width="72"
              height="68"
              viewBox="0 0 72 68"
              fill="none"
              aria-hidden="true"
              className="text-[var(--halo)] -mb-1 ml-6"
            >
              <path
                ref={arrowTopRef}
                d="M 64 4 C 28 10, 12 32, 16 64"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <p className="font-scribble text-2xl xl:text-[1.65rem] leading-[1.25] text-center text-[var(--halo)] -rotate-[5deg] px-1">
              yes, it&apos;s a
              <br />
              basement.
            </p>

            <svg
              width="86"
              height="82"
              viewBox="0 0 86 82"
              fill="none"
              aria-hidden="true"
              className="text-[var(--halo)] -mt-1 ml-12"
            >
              <path
                ref={arrowBottomRef}
                d="M 10 4 C 24 38, 46 58, 76 74"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                ref={arrowHeadRef}
                d="M 62 76 L 78 75 L 70 60"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="relative z-20 text-center lg:pr-[110px] xl:pr-[140px]">
            <h1 className="display-hero-tilt select-none text-[var(--buttercream)]">
              <span className="block overflow-hidden py-1">
                <span
                  ref={line1Ref}
                  className="display-hero block leading-[0.98]"
                  style={{ fontSize: "clamp(3rem, 8.6vw, 8.2rem)" }}
                >
                  HEAVEN IS
                </span>
              </span>

              <span className="block overflow-hidden py-1 -mt-1 sm:-mt-2">
                <span
                  ref={line2Ref}
                  className="display-hero block text-[var(--halo)] leading-[1.04]"
                  style={{ fontSize: "clamp(2.6rem, 7.4vw, 6.8rem)" }}
                >
                  one floor
                </span>
              </span>

              <span className="block py-1 -mt-1 sm:-mt-2">
                <span
                  ref={line3Ref}
                  className="display-hero block leading-[0.98]"
                  style={{ fontSize: "clamp(2.7rem, 7.8vw, 7.5rem)" }}
                >
                  DOWNSTAIRS.
                </span>
              </span>
            </h1>

            <p className="mt-4 lg:hidden font-scribble text-2xl sm:text-3xl text-[var(--halo)] -rotate-[4deg]">
              yes, it&apos;s a basement.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 w-full flex justify-center lg:mt-0 lg:w-auto lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-[-3%] xl:right-[-1%] lg:flex lg:items-center z-30">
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
