"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { playLiftDing } from "@/lib/motion/sound";

const SEQUENCE = [
  { code: "G", label: "SHIVPURI ROAD" },
  { code: "1", label: "DESCENDING" },
  { code: "B1", label: "7VEN HEAVEN" },
] as const;

export function LiftDoors() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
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

    let isRepeat = false;
    try {
      isRepeat = window.sessionStorage.getItem("7h_lift_seen") === "1";
    } catch {
      isRepeat = false;
    }

    const timers: number[] = [];

    if (isRepeat) {
      setStepIdx(2);
      timers.push(window.setTimeout(() => triggerOpen(0.32), 80));
    } else {
      timers.push(window.setTimeout(() => setStepIdx(1), 260));
      timers.push(window.setTimeout(() => setStepIdx(2), 540));
      timers.push(window.setTimeout(() => triggerOpen(0.58), 820));
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  if (!mounted) return null;

  const current = SEQUENCE[stepIdx] ?? SEQUENCE[2];

  return (
    <div
      role="status"
      aria-label="Descending to 7ven Heaven Cafe"
      onClick={() => triggerOpen(0.36)}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
    >
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[var(--buttercream)] border-r border-[#150D18]/20 flex items-center justify-end will-change-transform"
      >
        <div className="h-28 w-[3px] rounded-l-full bg-[#150D18]/25 mr-3" />
      </div>

      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[var(--buttercream)] border-l border-[#150D18]/20 flex items-center justify-start will-change-transform"
      >
        <div className="h-28 w-[3px] rounded-r-full bg-[#150D18]/25 ml-3" />
      </div>

      <AnimatePresence>
        {!doorsOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex flex-col items-center gap-3.5 px-8 py-7 rounded-xl border border-[var(--halo)]/40 bg-[#150D18] shadow-[0_24px_70px_rgba(21,13,24,0.45)]"
          >
            <span className="font-data text-base leading-none tracking-[0.1em] text-[var(--buttercream)]/70">
              GOING DOWN · CIVIL LINES
            </span>

            <div className="flex items-center gap-3">
              <span className="font-data text-xl leading-none text-[var(--halo)]">▼</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.code}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="font-data text-6xl sm:text-7xl leading-none text-[var(--halo)] [text-shadow:0_0_18px_rgba(255,194,61,0.45)] min-w-[84px] text-center"
                >
                  {current.code}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="font-data text-lg leading-none tracking-[0.1em] text-[var(--buttercream)]/90">
              {current.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
