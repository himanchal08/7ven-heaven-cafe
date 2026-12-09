"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowUp } from "lucide-react";
import { IcingButton } from "@/components/ui/IcingButton";
import { setCurrentFloor } from "@/lib/motion/floorStore";
import { playLiftDing } from "@/lib/motion/sound";

export function NotFoundStage() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const arrowPathRef = useRef<SVGPathElement>(null);
  const arrowHeadRef = useRef<SVGPathElement>(null);
  const [ledCode, setLedCode] = useState("B7?!");
  const [ascending, setAscending] = useState(false);

  useEffect(() => {
    setCurrentFloor("B7?!", "WRONG FLOOR");
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const tl = gsap.timeline();
        tl.from(titleRef.current, {
          yPercent: 105,
          opacity: 0,
          duration: 0.75,
          ease: "expo.out",
        })
          .to(titleRef.current, { x: -6, duration: 0.055, ease: "none" })
          .to(titleRef.current, { x: 6, duration: 0.055, ease: "none" })
          .to(titleRef.current, { x: -3, duration: 0.045, ease: "none" })
          .to(titleRef.current, { x: 0, duration: 0.06, ease: "power2.out" });
      }

      const paths = [arrowPathRef.current, arrowHeadRef.current].filter(
        Boolean
      ) as SVGPathElement[];
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (paths.length > 0) {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.65,
          stagger: 0.14,
          delay: 0.35,
          ease: "power2.out",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleReturnToG = () => {
    if (ascending) return;
    setAscending(true);
    playLiftDing();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrentFloor("G", "HERO");
      router.push("/");
      return;
    }

    setLedCode("B1");
    setCurrentFloor("B1", "BASEMENT ONE");

    window.setTimeout(() => {
      setLedCode("G");
      setCurrentFloor("G", "HERO");
    }, 150);

    window.setTimeout(() => {
      router.push("/");
    }, 320);
  };

  return (
    <main
      ref={sectionRef}
      data-floor="B7?!"
      data-floor-label="WRONG FLOOR"
      className="relative flex-1 min-h-[calc(100vh-72px)] flex flex-col justify-between bg-[#150D18] text-[var(--buttercream)] pt-[64px] md:pt-[72px] overflow-hidden"
    >
      <div className="relative flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 460 560"
          fill="none"
          className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-[92vw] text-[var(--buttercream)]"
        >
          <path
            d="M 40 0 V 560 M 420 0 V 560 M 96 0 V 560 M 364 0 V 560"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <rect
            x="96"
            y="128"
            width="268"
            height="432"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <rect
            x="114"
            y="146"
            width="232"
            height="414"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="230"
            y1="146"
            x2="230"
            y2="560"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <rect
            x="382"
            y="302"
            width="22"
            height="48"
            rx="3"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="393" cy="318" r="3" stroke="currentColor" strokeOpacity="0.22" />
          <circle cx="393" cy="334" r="3" stroke="currentColor" strokeOpacity="0.22" />
        </svg>

        <div className="relative z-10 mx-auto max-w-3xl text-center flex flex-col items-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-md border border-[var(--halo)]/40 bg-[#0B060D] px-5 py-2.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.85),0_0_28px_rgba(255,194,61,0.2)]">
            <span className="led-flicker font-data text-2xl sm:text-3xl tracking-[0.14em] text-[var(--halo)] [text-shadow:0_0_16px_rgba(255,194,61,0.55)]">
              {ledCode}
            </span>
            <span className="flex flex-col text-[10px] leading-tight text-[var(--halo)]/75">
              <span>▲</span>
              <span className="opacity-35">▼</span>
            </span>
          </div>

          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="font-shout candle-glow-text text-[var(--buttercream)]"
              style={{ fontSize: "clamp(3.2rem, 10vw, 8.2rem)" }}
            >
              WRONG FLOOR.
            </h1>
          </div>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-[var(--muted-on-dark)] max-w-md">
            This floor does not exist. Even heaven has limits.
          </p>

          <svg
            width="220"
            height="92"
            viewBox="0 0 220 92"
            fill="none"
            aria-hidden="true"
            className="my-3 text-[var(--halo)]"
          >
            <path
              ref={arrowPathRef}
              d="M 16 14 C 82 2, 168 4, 204 12 C 132 16, 62 24, 68 44 C 74 62, 146 64, 152 44 C 156 30, 114 34, 110 56 C 108 68, 110 78, 110 84"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              ref={arrowHeadRef}
              d="M 99 74 L 110 86 L 121 74"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <IcingButton
            type="button"
            onClick={handleReturnToG}
            variant="cherry"
            className="px-7 py-3.5 text-sm sm:text-base"
          >
            <span>Take the lift back to G</span>
            <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
          </IcingButton>
        </div>
      </div>

      <div className="relative z-10 border-t border-[var(--line-dark)] px-5 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 text-center font-data text-[10px] sm:text-[11px] tracking-[0.16em] text-[var(--buttercream)]/55">
        <span>404 ERROR · LOST IN THE BASEMENT · 7VEN HEAVEN CAFE</span>
        <Link
          href="/menu"
          className="text-[var(--halo)] underline underline-offset-4 hover:text-[var(--buttercream)] transition-colors"
        >
          BROWSE MENU →
        </Link>
      </div>
    </main>
  );
}
