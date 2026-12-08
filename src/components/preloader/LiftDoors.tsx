"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { playLiftDing } from "@/lib/motion/sound";

const SEQUENCE = [
  { code: "G", label: "SHIVPURI ROAD" },
  { code: "01", label: "DESCENDING" },
  { code: "B1", label: "7VEN HEAVEN" },
] as const;

/**
 * Architectural Lift-Door Preloader ("G -> 01 -> B1 -> Doors Slide Apart").
 * - React 19 StrictMode safe: session flag is written only when doors open.
 * - First visit: ~1.35s. Repeat visit in same session: ~0.35s quick part.
 * - Click anywhere to skip immediately; never blocks SSR/LCP HTML.
 */
export function LiftDoors() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const [doorsOpen, setDoorsOpen] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setMounted(false);
      window.dispatchEvent(new CustomEvent("7h:doors-open"));
      return;
    }

    let isRepeat = false;
    try {
      isRepeat = window.sessionStorage.getItem("7h_lift_seen") === "1";
    } catch {
      isRepeat = false;
    }

    const timers: number[] = [];

    const openDoors = () => {
      try {
        window.sessionStorage.setItem("7h_lift_seen", "1");
      } catch {
        // ignore
      }
      playLiftDing();
      setDoorsOpen(true);
      window.dispatchEvent(new CustomEvent("7h:doors-open"));
      timers.push(window.setTimeout(() => setMounted(false), 680));
    };

    if (isRepeat) {
      setStepIdx(2);
      timers.push(window.setTimeout(openDoors, 120));
    } else {
      timers.push(window.setTimeout(() => setStepIdx(1), 280));
      timers.push(window.setTimeout(() => setStepIdx(2), 560));
      timers.push(window.setTimeout(openDoors, 860));
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem("7h_lift_seen", "1");
    } catch {
      // ignore
    }
    setDoorsOpen(true);
    window.dispatchEvent(new CustomEvent("7h:doors-open"));
    window.setTimeout(() => setMounted(false), 420);
  };

  if (!mounted) return null;

  const current = SEQUENCE[stepIdx] ?? SEQUENCE[2];

  return (
    <div
      role="status"
      aria-label="Descending to 7ven Heaven Cafe"
      onClick={handleSkip}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
    >
      {/* Left Lift Door */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: doorsOpen ? "-102%" : "0%" }}
        transition={{ duration: 0.66, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[var(--night-deep)] border-r border-[var(--halo)]/35 flex items-center justify-end"
      >
        <div className="h-24 w-1 rounded-l-full bg-[var(--halo)]/25 mr-3" />
      </motion.div>

      {/* Right Lift Door */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: doorsOpen ? "102%" : "0%" }}
        transition={{ duration: 0.66, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[var(--night-deep)] border-l border-[var(--halo)]/35 flex items-center justify-start"
      >
        <div className="h-24 w-1 rounded-r-full bg-[var(--halo)]/25 ml-3" />
      </motion.div>

      {/* Center Brass LED Floor Indicator */}
      <AnimatePresence>
        {!doorsOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 flex flex-col items-center gap-4 px-8 py-7 rounded-2xl border border-[var(--halo)]/40 bg-[var(--night)]/95 shadow-[0_0_60px_rgba(255,194,61,0.16)]"
          >
            <span className="font-led text-[10px] tracking-[0.22em] text-[var(--buttercream)]/55">
              GOING DOWN · CIVIL LINES
            </span>

            <div className="flex items-center gap-3">
              <span className="font-led text-lg text-[var(--halo)]">▼</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.code}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="font-led text-5xl sm:text-6xl text-[var(--halo)] min-w-[78px] text-center"
                >
                  {current.code}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="font-led text-[11px] tracking-[0.2em] text-[var(--buttercream)]/80">
              {current.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
