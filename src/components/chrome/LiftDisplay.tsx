"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFloorState } from "@/lib/motion/floorStore";
import { playPop } from "@/lib/motion/sound";

interface LiftDisplayProps {
  onClick?: () => void;
  className?: string;
}

/**
 * Brass-framed LED elevator floor readout in Departure Mono.
 * Ticks live as you descend the page; clicking opens the FloorMenu.
 */
export function LiftDisplay({ onClick, className = "" }: LiftDisplayProps) {
  const floor = useFloorState();

  return (
    <button
      type="button"
      onClick={() => {
        playPop();
        onClick?.();
      }}
      aria-label={`Current floor ${floor.code} ${floor.label}. Open floor directory`}
      className={`group inline-flex items-center gap-2.5 rounded-md border border-[var(--halo)]/35 bg-[var(--night-deep)]/95 px-3 py-1.5 transition-colors hover:border-[var(--halo)] cursor-pointer ${className}`}
    >
      {/* Direction LED Arrow */}
      <span
        aria-hidden="true"
        className="font-led text-[10px] leading-none text-[var(--halo)]/80"
      >
        {floor.direction === "up" ? "▲" : "▼"}
      </span>

      {/* Animated Floor Code */}
      <span className="relative inline-flex h-4 min-w-[24px] items-center justify-center overflow-hidden font-led text-xs font-normal tracking-[0.08em] text-[var(--halo)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={floor.code}
            initial={{ y: floor.direction === "up" ? -14 : 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: floor.direction === "up" ? 14 : -14, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="block leading-none"
          >
            {floor.code}
          </motion.span>
        </AnimatePresence>
      </span>

      <span
        aria-hidden="true"
        className="hidden sm:inline-block h-3 w-px bg-[var(--line-dark)]"
      />

      {/* Floor Label */}
      <span className="hidden sm:inline-block font-led text-[10px] tracking-[0.14em] text-[var(--buttercream)]/75 group-hover:text-[var(--buttercream)] transition-colors">
        {floor.label}
      </span>
    </button>
  );
}
