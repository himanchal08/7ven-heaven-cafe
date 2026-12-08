"use client";

import React from "react";
import { useIstClock } from "@/lib/motion/useIstClock";

interface CountdownChipProps {
  className?: string;
}

export function CountdownChip({ className = "" }: CountdownChipProps) {
  const clock = useIstClock();

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-[var(--line-dark)] bg-[var(--night-elevated)]/95 px-3.5 py-1.5 font-led text-[11px] tracking-[0.1em] text-[var(--buttercream)] ${className}`}
    >
      {clock.isLastCall ? (
        <span
          className="candle-flicker inline-block text-sm leading-none"
          aria-hidden="true"
        >
          🕯️
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={
            clock.isOpen
              ? "status-dot-live"
              : "inline-block h-2 w-2 rounded-full bg-[var(--halo)]"
          }
        />
      )}
      <span className={clock.isLastCall ? "text-[var(--halo)]" : ""}>
        {clock.countdownText}
      </span>
    </div>
  );
}
