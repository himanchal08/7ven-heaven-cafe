"use client";

import React, { useState } from "react";

interface PriceFlipProps {
  price: number;
  slicesLabel?: string;
  className?: string;
}

/**
 * Tactile micro-interaction: hover flips `₹800` smoothly to `~8 SLICES`.
 */
export function PriceFlip({
  price,
  slicesLabel = "~8 SLICES",
  className = "",
}: PriceFlipProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <span
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      tabIndex={0}
      aria-label={`Rupees ${price}, serves approximately ${slicesLabel}`}
      className={`relative inline-flex h-10 min-w-[118px] items-center justify-center overflow-hidden rounded-full border border-[var(--halo)]/45 bg-[var(--night-deep)]/85 px-4 font-led text-sm tracking-[0.08em] text-[var(--halo)] cursor-default select-none ${className}`}
    >
      <span
        className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: flipped ? "translateY(-150%)" : "translateY(0%)",
        }}
      >
        ₹{price.toLocaleString("en-IN")}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-[var(--buttercream)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: flipped ? "translateY(0%)" : "translateY(150%)",
        }}
      >
        {slicesLabel}
      </span>
    </span>
  );
}
