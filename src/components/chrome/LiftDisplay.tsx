"use client";

import React, { forwardRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiftFloor } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

interface LiftDisplayProps {
  onClick?: () => void;
  expanded?: boolean;
  controlsId?: string;
  className?: string;
}

export const LiftDisplay = forwardRef<HTMLButtonElement, LiftDisplayProps>(
  function LiftDisplay(
    { onClick, expanded = false, controlsId = "lift-menu-overlay", className = "" },
    ref
  ) {
    const { floor } = useLiftFloor();

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => {
          playPop();
          onClick?.();
        }}
        aria-expanded={expanded}
        aria-controls={controlsId}
        aria-label={`Current floor ${floor.code} ${floor.label}. Open lift floor directory`}
        title={`Floor ${floor.code} (${floor.label}) - Open lift directory`}
        className={`group relative inline-flex h-10 min-w-[48px] items-center justify-center rounded-md border border-[var(--halo)]/35 bg-night-deep px-2.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.85),0_0_20px_rgba(255,194,61,0.18)] transition-all duration-200 hover:border-[var(--halo)]/80 hover:shadow-[inset_0_2px_8px_rgba(0,0,0,0.85),0_0_26px_rgba(255,194,61,0.34)] active:scale-95 cursor-pointer ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] rounded-[4px] border border-[var(--halo)]/15"
        />

        <span className="relative inline-flex h-7 items-center justify-center overflow-hidden font-data text-[1.6rem] sm:text-[1.75rem] leading-none tracking-[0.06em] text-[var(--halo)] [text-shadow:0_0_12px_rgba(255,194,61,0.55)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={floor.code}
              initial={{ y: floor.direction === "up" ? -16 : 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: floor.direction === "up" ? 16 : -16, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block leading-none -mt-[1px]"
            >
              {floor.code}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
    );
  }
);
