"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface SlotWordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

export function SlotWord({
  words,
  intervalMs = 2200,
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
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-[var(--cherry)]/40 bg-[var(--cherry)]/14 px-4 sm:px-6 py-1.5 sm:py-2 text-[var(--cherry)] align-baseline ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[idx]}
          initial={prefersReduced ? false : { y: "95%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={prefersReduced ? undefined : { y: "-95%", opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="font-display inline-block whitespace-nowrap leading-[1.12]"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
