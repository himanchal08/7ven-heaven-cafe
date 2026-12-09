"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { playLiftDing } from "@/lib/motion/sound";

export function LiftDoors() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const [progress, setProgress] = useState(0);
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
    let assetsReady = false;
    let rafId = 0;
    let litDoneTimer = 0;
    const startMs = performance.now();
    let prevMs = startMs;
    const minFillDurationMs = 1550;
    const hardCapMs = 3400;

    const fontsReady =
      document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();
    const windowReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((res) => {
            window.addEventListener("load", () => res(), { once: true });
          });

    const maxWait = new Promise<void>((res) => {
      window.setTimeout(res, hardCapMs);
    });

    Promise.race([Promise.all([fontsReady, windowReady]), maxWait]).then(() => {
      assetsReady = true;
    });

    const tick = (now: number) => {
      if (cancelled || openedRef.current) return;

      const elapsed = now - startMs;
      const dtSec = Math.min(0.05, Math.max(0.001, (now - prevMs) / 1000));
      prevMs = now;

      // Smoothly fill up to 88% while assets load, then finish to 100% smoothly over minFillDurationMs
      const timeProgress = Math.min(1, elapsed / minFillDurationMs);
      let target = assetsReady
        ? Math.min(1, timeProgress)
        : Math.min(0.88, elapsed / 1900);

      if (elapsed >= hardCapMs) {
        target = 1;
      }

      const cap = assetsReady || elapsed >= hardCapMs ? 1 : 0.88;
      const lerpAlpha = 1 - Math.exp(-dtSec * 12);

      setProgress((prev) => {
        const next = Math.max(prev, prev + (target - prev) * lerpAlpha);
        return next >= 0.995 && (assetsReady || elapsed >= hardCapMs)
          ? 1
          : Math.min(cap, next);
      });

      if (target >= 1 && (assetsReady || elapsed >= hardCapMs) && elapsed >= minFillDurationMs) {
        setProgress(1);
        setCandlesLit(true);
        litDoneTimer = window.setTimeout(() => {
          if (!cancelled) triggerOpen(0.48);
        }, 650);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (litDoneTimer) window.clearTimeout(litDoneTimer);
    };
  }, [prefersReduced]);

  if (!mounted) return null;

  const pctInt = Math.round(progress * 100);

  // Map progress: Bottom Tier fills 0%->58%, Top Tier fills 44%->100%
  const bottomFill = Math.max(0, Math.min(1, progress / 0.58));
  const topFill = Math.max(0, Math.min(1, (progress - 0.44) / 0.56));
  const bottomTranslateY = (1 - bottomFill) * 68;
  const topTranslateY = (1 - topFill) * 58;

  return (
    <div
      role="status"
      aria-label="Loading 7ven Heaven Cafe"
      onClick={() => {
        setProgress(1);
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
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <svg
              viewBox="0 0 280 280"
              fill="none"
              aria-hidden="true"
              className="w-44 h-44 sm:w-52 sm:h-52 overflow-visible"
            >
              <defs>
                <clipPath id="preloader-bottom-clip">
                  <path d="M 52 214 V 164 C 52 156, 58 150, 66 150 H 214 C 222 150, 228 156, 228 164 V 214 Z" />
                </clipPath>
                <clipPath id="preloader-top-clip">
                  <path d="M 78 150 V 108 C 78 100, 84 94, 92 94 H 188 C 196 94, 202 100, 202 108 V 150 Z" />
                </clipPath>
                <radialGradient id="preloader-flame-glow" cx="50%" cy="55%" r="50%">
                  <stop offset="0%" stopColor="#FFE89E" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#E6A83A" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#E6A83A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="preloader-flame-grad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7D6" />
                  <stop offset="45%" stopColor="#F5B841" />
                  <stop offset="100%" stopColor="#C9532B" />
                </linearGradient>
              </defs>

              {/* 1. CAKE PEDESTAL */}
              <g stroke="#F9EFE1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 34 218 H 246" />
                <path d="M 112 218 L 122 244 H 158 L 168 218" />
                <path d="M 92 244 H 188" />
              </g>

              {/* 2. LIQUID FILL LAYERS */}
              <g clipPath="url(#preloader-bottom-clip)">
                <g transform={`translate(0, ${bottomTranslateY.toFixed(2)})`}>
                  <rect x="48" y="150" width="184" height="68" fill="#E6A83A" />
                  <rect x="48" y="179" width="184" height="9" fill="#F9EFE1" opacity="0.94" />
                  <path
                    d="M 52 164 C 66 176, 80 156, 94 168 C 108 180, 122 156, 136 168 C 150 180, 166 156, 180 168 C 194 180, 212 158, 228 164 V 150 H 52 Z"
                    fill="#C9532B"
                  />
                </g>
              </g>

              <g clipPath="url(#preloader-top-clip)">
                <g transform={`translate(0, ${topTranslateY.toFixed(2)})`}>
                  <rect x="74" y="94" width="132" height="60" fill="#E6A83A" />
                  <rect x="74" y="120" width="132" height="8" fill="#F9EFE1" opacity="0.94" />
                  <path
                    d="M 78 108 C 90 120, 102 100, 114 112 C 126 124, 138 100, 150 112 C 162 124, 174 100, 186 112 C 194 120, 198 106, 202 108 V 94 H 78 Z"
                    fill="#C9532B"
                  />
                </g>
              </g>

              {/* 3. CRISP CAKE CONTOUR & PIPED PEARLS */}
              <g stroke="#F9EFE1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 52 214 V 164 C 52 156, 58 150, 66 150 H 214 C 222 150, 228 156, 228 164 V 214 Z" />
                <path d="M 78 150 V 108 C 78 100, 84 94, 92 94 H 188 C 196 94, 202 100, 202 108 V 150" />
                <g fill="#F9EFE1" stroke="none">
                  <circle cx="84" cy="150" r="3.5" />
                  <circle cx="98" cy="150" r="3.5" />
                  <circle cx="112" cy="150" r="3.5" />
                  <circle cx="126" cy="150" r="3.5" />
                  <circle cx="140" cy="150" r="3.5" />
                  <circle cx="154" cy="150" r="3.5" />
                  <circle cx="168" cy="150" r="3.5" />
                  <circle cx="182" cy="150" r="3.5" />
                  <circle cx="196" cy="150" r="3.5" />
                </g>
              </g>

              {/* 4. THREE BIRTHDAY CANDLES */}
              <g stroke="#F9EFE1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <g>
                  <rect x="103" y="64" width="9" height="30" rx="3" fill="#F9EFE1" />
                  <path d="M 103 73 L 112 70 M 103 82 L 112 79" stroke="#C9532B" strokeWidth="2.2" />
                  <path d="M 107.5 64 V 57" strokeWidth="2.4" />
                </g>

                <g>
                  <path
                    d="M 129 54 H 153 L 141 94 H 133 L 144 61 H 129 Z"
                    fill="#E6A83A"
                    stroke="#F9EFE1"
                    strokeWidth="2.5"
                  />
                  <path d="M 141 54 V 46" strokeWidth="2.6" />
                </g>

                <g>
                  <rect x="168" y="64" width="9" height="30" rx="3" fill="#F9EFE1" />
                  <path d="M 168 73 L 177 70 M 168 82 L 177 79" stroke="#C9532B" strokeWidth="2.2" />
                  <path d="M 172.5 64 V 57" strokeWidth="2.4" />
                </g>
              </g>

              {/* 5. CANDLE FLAMES & HALO GLOW (Ignite at 100%) */}
              {candlesLit && (
                <g>
                  <g transform="translate(107.5, 55)">
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: [1, 1.1, 0.96, 1.05, 1] }}
                      transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ transformOrigin: "0px 0px" }}
                    >
                      <circle cx="0" cy="-9" r="18" fill="url(#preloader-flame-glow)" />
                      <path
                        d="M 0 -20 C 5.5 -12, 5.5 -4, 0 -1 C -5.5 -4, -5.5 -12, 0 -20 Z"
                        fill="url(#preloader-flame-grad)"
                      />
                    </motion.g>
                  </g>

                  <g transform="translate(141, 44)">
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: [1, 1.12, 0.96, 1.06, 1] }}
                      transition={{ delay: 0.06, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ transformOrigin: "0px 0px" }}
                    >
                      <circle cx="0" cy="-11" r="24" fill="url(#preloader-flame-glow)" />
                      <path
                        d="M 0 -25 C 7 -15, 7 -5, 0 -1 C -7 -5, -7 -15, 0 -25 Z"
                        fill="url(#preloader-flame-grad)"
                      />
                      <g stroke="#E6A83A" strokeWidth="2" strokeLinecap="round">
                        <path d="M 0 -33 V -29" />
                        <path d="M -13 -22 L -10 -19" />
                        <path d="M 13 -22 L 10 -19" />
                      </g>
                    </motion.g>
                  </g>

                  <g transform="translate(172.5, 55)">
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: [1, 1.1, 0.96, 1.05, 1] }}
                      transition={{ delay: 0.12, duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ transformOrigin: "0px 0px" }}
                    >
                      <circle cx="0" cy="-9" r="18" fill="url(#preloader-flame-glow)" />
                      <path
                        d="M 0 -20 C 5.5 -12, 5.5 -4, 0 -1 C -5.5 -4, -5.5 -12, 0 -20 Z"
                        fill="url(#preloader-flame-grad)"
                      />
                    </motion.g>
                  </g>
                </g>
              )}
            </svg>

            <div className="flex items-center gap-3 w-52 sm:w-64">
              <div className="flex-1 h-1.5 rounded-full bg-[var(--buttercream)]/18 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E6A83A]"
                  style={{ width: `${(progress * 100).toFixed(1)}%` }}
                />
              </div>
              <span className="font-data text-xl leading-none tracking-[0.06em] text-[#E6A83A] tabular-nums min-w-[42px] text-right">
                {pctInt}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
