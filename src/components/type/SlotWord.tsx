"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface SlotWordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Synchronized vertical slot-machine word switcher (inspired by Svarn's philosophy slot).
 */
export function SlotWord({
  words,
  intervalMs = 2400,
  className = "",
}: SlotWordProps) {
  const prefersReduced = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [prefersReduced, words.length, intervalMs]);

  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[var(--buttercream)] px-4 sm:px-6 py-1 sm:py-1.5 text-[var(--night)] align-baseline ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[idx]}
          initial={prefersReduced ? false : { y: "95%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={prefersReduced ? undefined : { y: "-95%", opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="font-shout inline-block whitespace-nowrap"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
