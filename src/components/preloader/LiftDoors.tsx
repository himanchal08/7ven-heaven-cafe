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

    if (isRepeat) {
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
            const onLoad = () => res();
            window.addEventListener("load", onLoad, { once: true });
          });
    const minTick = new Promise<void>((res) => {
      timers.push(window.setTimeout(() => setStepIdx(1), 180));
      timers.push(
        window.setTimeout(() => {
          setStepIdx(2);
          res();
        }, 380)
      );
    });
    const maxWait = new Promise<void>((res) => {
      timers.push(window.setTimeout(res, 780));
    });

    Promise.race([Promise.all([fontsReady, windowReady, minTick]), maxWait]).then(
      () => {
        if (!cancelled) {
          setStepIdx(2);
          triggerOpen(0.42);
        }
      }
    );

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  if (!mounted) return null;

  const current = SEQUENCE[stepIdx] ?? SEQUENCE[2];
  const pct = stepIdx === 0 ? "34%" : stepIdx === 1 ? "68%" : "100%";

  return (
    <div
      role="status"
      aria-label="Descending to 7ven Heaven Cafe"
      onClick={() => triggerOpen(0.32)}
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
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 flex flex-col items-center gap-3.5 px-8 py-7 rounded-2xl border border-[var(--halo)]/35 bg-[var(--night-deep)] shadow-[0_24px_70px_rgba(0,0,0,0.6)] min-w-[260px]"
          >
            <div className="flex items-center gap-2 font-data text-sm leading-none tracking-[0.1em] text-[var(--buttercream)]/70">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-[var(--halo)]/35 border-t-[var(--halo)] animate-spin" />
              <span>LOADING FLOOR B1</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-data text-xl leading-none text-[var(--halo)]">
                ▼
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.code}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="font-data text-6xl leading-none text-[var(--halo)] min-w-[76px] text-center"
                >
                  {current.code}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="font-data text-base leading-none tracking-[0.1em] text-[var(--buttercream)]/88">
              {current.label}
            </span>

            <div className="w-full h-1 rounded-full bg-[var(--line-dark)] overflow-hidden mt-1">
              <div
                className="h-full bg-[var(--halo)] transition-all duration-300 ease-out"
                style={{ width: pct }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
