"use client";

import React from "react";
import { useIstClock } from "@/lib/motion/useIstClock";

export function BioLinksStatusPill() {
  const clock = useIstClock();

  const label = !clock.mounted
    ? "OPEN TILL 12 AM · CIVIL LINES"
    : clock.isLastCall
      ? "LAST CALL · CLOSES AT 12 AM 🕯️"
      : clock.isOpen
        ? "OPEN TILL 12 AM · CIVIL LINES"
        : "OPENS AT 10 AM · CIVIL LINES";

  return (
    <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FFC23D]/40 bg-[#0B060D] px-4 py-1.5 font-data text-lg leading-none tracking-[0.08em] text-[#FFC23D] shadow-[0_0_24px_rgba(255,194,61,0.18)]">
      {!clock.isLastCall && (
        <span
          aria-hidden="true"
          className={
            !clock.mounted || clock.isOpen
              ? "status-dot-live"
              : "inline-block h-2 w-2 rounded-full bg-[#FFC23D]"
          }
        />
      )}
      <span>{label}</span>
    </div>
  );
}
