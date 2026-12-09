"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { playLiftDing } from "@/lib/motion/sound";

const CANDLES = [
  { x: 70, topY: 40, h: 20, delay: 0 },
  { x: 90, topY: 32, h: 28, delay: 0.06 },
  { x: 110, topY: 40, h: 20, delay: 0.12 },
] as const;

export function LiftDoors() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const [fillPct, setFillPct] = useState(12);
  const [candlesLit, setCandlesLit] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const openedRef = useRef(false);

  const triggerOpen = (durationSec: number) => {
    if (openedRef.current) return;
    openedRef.current = true;
    try {
      window.sessionStorage.setItem("7h_lift_seen", "1");
      (window as Window & { __7hDoorsOpened?: boolean }).__7hDoorsOpened = true;
    } catch {
    }
    playLiftDing();
    setDoorsOpen(true);
    window.dispatchEvent(new CustomEvent("7h:doors-open"));

    if (leftDoorRef.current && rightDoorRef.current) {
      gsap.to(leftDoorRef.current, {
        xPercent: -104,
        duration: durationSec,
        ease: "power4.inOut",
      });
      gsap.to(rightDoorRef.current, {
        xPercent: 104,
        duration: durationSec,
        ease: "power4.inOut",
        onComplete: () => setMounted(false),
      });
    } else {
      window.setTimeout(() => setMounted(false), durationSec * 1000);
    }
  };

  useEffect(() => {
    if (prefersReduced) {
      (window as Window & { __7hDoorsOpened?: boolean }).__7hDoorsOpened = true;
      setMounted(false);
      window.dispatchEvent(new CustomEvent("7h:doors-open"));
      return;
    }

    let cancelled = false;
    const timers: number[] = [];

    const fontsReady =
      document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();
    const windowReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((res) => {
            window.addEventListener("load", () => res(), { once: true });
          });

    // Smoothly fill the cake while assets initialize
    timers.push(window.setTimeout(() => !cancelled && setFillPct(42), 90));
    timers.push(window.setTimeout(() => !cancelled && setFillPct(74), 260));
    timers.push(window.setTimeout(() => !cancelled && setFillPct(90), 430));

    const minBakeWait = new Promise<void>((res) => {
      timers.push(window.setTimeout(res, 560));
    });
    const maxWait = new Promise<void>((res) => {
      timers.push(window.setTimeout(res, 950));
    });

    Promise.race([
      Promise.all([fontsReady, windowReady, minBakeWait]),
      maxWait,
    ]).then(() => {
      if (cancelled || openedRef.current) return;
      setFillPct(100);
      timers.push(
        window.setTimeout(() => {
          if (cancelled || openedRef.current) return;
          setCandlesLit(true);
          timers.push(
            window.setTimeout(() => {
              if (!cancelled) triggerOpen(0.42);
            }, 340)
          );
        }, 160)
      );
    });

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  if (!mounted) return null;

  // Cake fill spans from y=136 (bottom) to y=60 (top) -> total height 76
  const fillHeight = (fillPct / 100) * 78;
  const fillTopY = 136 - fillHeight;

  return (
    <div
      role="status"
      aria-label="Baking 7ven Heaven Cafe"
      onClick={() => {
        setFillPct(100);
        setCandlesLit(true);
        triggerOpen(0.32);
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
    >
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[var(--night)] border-r border-[var(--line-dark)] flex items-center justify-end will-change-transform"
      >
        <div className="h-24 w-[2px] rounded-l-full bg-[var(--halo)]/30 mr-3" />
      </div>

      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[var(--night)] border-l border-[var(--line-dark)] flex items-center justify-start will-change-transform"
      >
        <div className="h-24 w-[2px] rounded-r-full bg-[var(--halo)]/30 ml-3" />
      </div>

      <AnimatePresence>
        {!doorsOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-2.5 px-7 py-6 rounded-3xl border border-[var(--halo)]/30 bg-[var(--night-deep)]/95 shadow-[0_24px_70px_rgba(0,0,0,0.62)]"
          >
            <svg
              viewBox="0 0 180 165"
              className="w-40 h-36 sm:w-44 sm:h-40 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="cake-loader-clip">
                  <path d="M56 66 Q56 60 62 60 H118 Q124 60 124 66 V96 H136 Q142 96 142 102 V136 H38 V102 Q38 96 44 96 H56 Z" />
                </clipPath>
                <radialGradient id="candle-halo-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--halo)" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="var(--halo)" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="var(--halo)" stopOpacity="0" />
                </radialGradient>
              </defs>

              {candlesLit && (
                <motion.ellipse
                  cx="90"
                  cy="28"
                  rx="56"
                  ry="30"
                  fill="url(#candle-halo-grad)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.28 }}
                />
              )}

              {/* Rising cake batter + jam + icing fill */}
              <g clipPath="url(#cake-loader-clip)">
                <rect
                  x="34"
                  y={fillTopY}
                  width="112"
                  height={fillHeight + 4}
                  fill="var(--halo)"
                  className="transition-all duration-200 ease-out"
                />
                {fillPct >= 28 && (
                  <rect
                    x="36"
                    y="114"
                    width="108"
                    height="5"
                    fill="var(--cherry)"
                    opacity={Math.min(1, (fillPct - 24) / 25)}
                  />
                )}
                {fillPct >= 62 && (
                  <path
                    d="M36 96 H144 V103 Q136 108 128 103 Q120 98 112 104 Q104 110 96 103 Q88 97 80 104 Q72 110 64 103 Q56 97 48 104 Q41 108 36 102 Z"
                    fill="var(--buttercream)"
                    opacity={Math.min(1, (fillPct - 58) / 22)}
                  />
                )}
                {fillPct >= 75 && (
                  <rect
                    x="54"
                    y="77"
                    width="72"
                    height="4.5"
                    fill="var(--cherry)"
                    opacity={Math.min(1, (fillPct - 70) / 20)}
                  />
                )}
                {fillPct >= 90 && (
                  <path
                    d="M54 60 H126 V68 Q119 74 112 67 Q105 61 98 68 Q90 75 82 67 Q74 61 66 68 Q60 73 54 67 Z"
                    fill="var(--buttercream)"
                    opacity={Math.min(1, (fillPct - 86) / 14)}
                  />
                )}
              </g>

              {/* Cake 2-tier outline & stand */}
              <path
                d="M56 96 V66 Q56 60 62 60 H118 Q124 60 124 66 V96"
                fill="none"
                stroke="var(--buttercream)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.9"
              />
              <path
                d="M38 136 V102 Q38 96 44 96 H136 Q142 96 142 102 V136"
                fill="none"
                stroke="var(--buttercream)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.9"
              />
              <path
                d="M28 136 H152 M42 136 L48 143 H132 L138 136 M83 143 V153 M97 143 V153 M70 153 H110"
                fill="none"
                stroke="var(--buttercream)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.72"
              />

              {/* Three top candles + lit flames on 100% */}
              {CANDLES.map((candle, i) => (
                <g key={i}>
                  <rect
                    x={candle.x - 3}
                    y={candle.topY}
                    width="6"
                    height={candle.h}
                    rx="2"
                    fill={
                      candlesLit
                        ? "var(--buttercream)"
                        : "rgba(246, 234, 215, 0.35)"
                    }
                    stroke="var(--buttercream)"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={candle.x}
                    y1={candle.topY}
                    x2={candle.x}
                    y2={candle.topY - 5}
                    stroke="var(--buttercream)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {candlesLit && (
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: 1,
                        scale: [1, 1.08, 0.96, 1.04, 1],
                        y: [0, -1, 0],
                      }}
                      transition={{
                        delay: candle.delay,
                        duration: 0.32,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                      style={{
                        transformOrigin: `${candle.x}px ${candle.topY - 5}px`,
                      }}
                    >
                      <path
                        d={`M${candle.x} ${candle.topY - 19} C${candle.x + 5.5} ${candle.topY - 12}, ${candle.x + 5.5} ${candle.topY - 6}, ${candle.x} ${candle.topY - 5} C${candle.x - 5.5} ${candle.topY - 6}, ${candle.x - 5.5} ${candle.topY - 12}, ${candle.x} ${candle.topY - 19} Z`}
                        fill="var(--halo)"
                      />
                      <path
                        d={`M${candle.x} ${candle.topY - 14} C${candle.x + 2.6} ${candle.topY - 10}, ${candle.x + 2.4} ${candle.topY - 6.5}, ${candle.x} ${candle.topY - 6} C${candle.x - 2.4} ${candle.topY - 6.5}, ${candle.x - 2.6} ${candle.topY - 10}, ${candle.x} ${candle.topY - 14} Z`}
                        fill="#FFF8E7"
                      />
                    </motion.g>
                  )}
                </g>
              ))}
            </svg>

            <span className="font-data text-base leading-none tracking-[0.12em] text-[var(--halo)]">
              {candlesLit ? "CANDLES LIT · FLOOR B1" : `BAKING FLOOR B1 · ${fillPct}%`}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
