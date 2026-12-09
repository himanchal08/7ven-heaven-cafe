"use client";

import React from "react";
import { useIstClock } from "@/lib/motion/useIstClock";

export function BioLinksStatusPill() {
  const clock = useIstClock();

  const label = !clock.mounted
    ? "OPEN TILL 12 AM · CIVIL LINES, JHANSI"
    : clock.isLastCall
      ? `${clock.countdownText} · CIVIL LINES, JHANSI`
      : clock.isOpen
        ? "OPEN TILL 12 AM · CIVIL LINES, JHANSI"
        : "OPENS AT 10 AM · CIVIL LINES, JHANSI";

  return (
    <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--halo)]/30 bg-[#0B060D]/80 px-4 py-1.5 font-data text-base sm:text-lg leading-none tracking-[0.06em] text-[var(--halo)] shadow-[0_0_20px_rgba(255,194,61,0.12)]">
      {clock.isLastCall ? (
        <span
          aria-hidden="true"
          className="candle-flicker inline-block text-sm leading-none"
        >
          🕯️
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={
            !clock.mounted || clock.isOpen
              ? "status-dot-live"
              : "inline-block h-2 w-2 rounded-full bg-[var(--halo)]"
          }
        />
      )}
      <span>{label}</span>
    </div>
  );
}
