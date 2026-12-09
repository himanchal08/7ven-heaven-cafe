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
      className={`relative grid w-full overflow-hidden text-[var(--accent-dark)] min-h-[1.35em] place-items-center md:place-items-start ${className}`}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.span
          key={words[idx]}
          initial={prefersReduced ? false : { y: "75%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={prefersReduced ? undefined : { y: "-75%", opacity: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 font-display inline-block whitespace-nowrap leading-[1.2]"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
