"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { CountdownChip } from "@/components/ui/CountdownChip";
import { IcingButton } from "@/components/ui/IcingButton";
import { ScribbleArrow } from "@/components/type/Scribble";
import { HeroSliceStage } from "@/components/three/HeroSliceStage";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Floor G: Hero ("HEAVEN IS *one floor* DOWNSTAIRS.")
 * - Masked-line rise on lines 1–2, drop-a-step letter bounce on "DOWNSTAIRS."
 * - Floating 3D/cutout HeroSliceStage overlapping the giant edge-to-edge typography.
 * - Exactly ONE cherry-red accent CTA per viewport.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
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

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from([l1, l2], {
          yPercent: 110,
          opacity: 0,
          duration: 0.95,
          stagger: 0.11,
          clearProps: "transform",
        }).from(
          split3.chars,
          {
            yPercent: -108,
            rotate: -4,
            opacity: 0,
            duration: 0.72,
            stagger: 0.032,
            ease: "back.out(1.45)",
            clearProps: "transform",
          },
          "-=0.55"
        );

        // Gentle scroll parallax on the floating hero cake object
        if (stageWrapRef.current) {
          gsap.to(stageWrapRef.current, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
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
    const fallbackId = window.setTimeout(triggerOnce, 980);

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
      data-floor-label="STREET LEVEL"
      aria-label="7ven Heaven Cafe: Heaven is downstairs"
      className="relative min-h-[100svh] w-full bg-after-hours text-[var(--buttercream)] flex flex-col justify-between pt-24 sm:pt-28 pb-8 overflow-x-clip"
    >
      {/* Subtle vertical architectural hairline rules */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden lg:block w-px bg-[var(--line-dark)] opacity-35"
      />

      {/* Main Stage */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-center px-5 sm:px-8 md:px-10 lg:px-12 py-4 sm:py-6">
        {/* Top Meta Strip: Location + Live Closing Countdown */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 sm:gap-4 mb-8 sm:mb-10 text-center md:text-left">
          <p className="font-led text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.16em] text-[var(--muted-on-dark)]">
            NO. 1081 · SEMI BASEMENT · SHIVPURI RD, JHANSI · EST.{" "}
            {siteConfig.established}
          </p>
          <CountdownChip />
        </div>

        {/* Asymmetric Giant Type + Overlapping Floating Cake Object */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Giant Edge-to-Edge Headline (Centered on mobile/tablet, editorial left on lg+) */}
          <div className="lg:col-span-8 relative z-20 text-center lg:text-left">
            <h1
              className="candle-glow-text select-none"
              style={{ fontSize: "clamp(3.2rem, 9.6vw, 9.6rem)" }}
            >
              <span className="block overflow-hidden pb-1">
                <span ref={line1Ref} className="font-shout block">
                  HEAVEN IS
                </span>
              </span>

              <span className="block overflow-hidden pb-2 -mt-1 sm:-mt-2">
                <span
                  ref={line2Ref}
                  className="font-whisper block text-[var(--halo)] lg:pl-8 xl:pl-10"
                  style={{ fontSize: "clamp(2.9rem, 9vw, 8.8rem)" }}
                >
                  one floor
                </span>
              </span>

              <span className="block -mt-1 sm:-mt-3">
                <span ref={line3Ref} className="font-shout block">
                  DOWNSTAIRS.
                </span>
              </span>
            </h1>

            {/* Hand-drawn Scribble Note + Animated Arrow */}
            <div className="mt-5 sm:mt-6 flex items-center justify-center lg:justify-start gap-3 lg:pl-4 mx-auto lg:mx-0 max-w-md">
              <ScribbleArrow
                direction="down-right"
                immediate
                delay={1.1}
                className="hidden sm:block w-12 h-9 sm:w-14 sm:h-10 shrink-0 -mt-1"
              />
              <p className="font-scribble text-xl sm:text-2xl text-[var(--halo)] -rotate-1 lg:-rotate-2">
                Yes, it&apos;s a basement. No, we&apos;re not sorry.
              </p>
            </div>
          </div>

          {/* Floating Cake Slice Stage (Clean overlap on xl, balanced on 1024/1280) */}
          <div
            ref={stageWrapRef}
            className="lg:col-span-4 lg:-ml-8 xl:-ml-14 relative z-10"
          >
            <HeroSliceStage />
          </div>
        </div>

        {/* Bottom Editorial Action Row */}
        <div className="mt-8 sm:mt-12 lg:mt-14 pt-6 border-t border-[var(--line-dark)] flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-center md:text-left">
          <p className="max-w-md text-sm sm:text-base lg:text-lg text-[var(--muted-on-dark)] leading-relaxed">
            100% eggless celebration cakes, warm crinkle-top brownies, ice
            cream, and late-night café bites opposite Pramod Petrol Pump, open
            daily till midnight.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3.5">
            {/* The ONE cherry-red accent CTA in the hero viewport */}
            <IcingButton
              href="/#order-cake"
              variant="cherry"
              className="px-7 py-3.5 text-sm sm:text-base tracking-wide"
            >
              <span>Order a cake</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </IcingButton>

            <IcingButton
              href="/menu"
              variant="ghost-dark"
              className="px-6 py-3.5 text-sm sm:text-base"
            >
              <span>The Counter (30+)</span>
            </IcingButton>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue: Mini Animated Staircase */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12 pt-4 flex items-center justify-center sm:justify-between">
        <button
          type="button"
          onClick={() => {
            playPop();
            scrollToTarget("#the-stairs");
          }}
          className="group inline-flex items-center gap-3 font-led text-[11px] tracking-[0.18em] text-[var(--buttercream)]/70 hover:text-[var(--halo)] transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className="w-5 h-5 text-[var(--halo)] transition-transform duration-300 group-hover:translate-y-1"
            aria-hidden="true"
          >
            <path
              d="M2 4 H9 V10 H16 V16 H23 V22"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>TAKE THE STAIRS ↓</span>
        </button>

        <span className="hidden sm:inline-block font-led text-[10px] tracking-[0.18em] text-[var(--buttercream)]/40">
          TYPE 777 FOR A SURPRISE
        </span>
      </div>
    </section>
  );
}
