"use client";

import React, { useState } from "react";

interface PriceFlipProps {
  price: number;
  slicesLabel?: string;
  light?: boolean;
  className?: string;
}

export function PriceFlip({
  price,
  slicesLabel = "~8 slices · 500g",
  light = false,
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
      aria-label={`Rupees ${price}, serves ${slicesLabel}`}
      style={{ perspective: "600px" }}
      className={`relative inline-flex h-11 min-w-[152px] items-center justify-center rounded-full border px-4 cursor-default select-none transition-colors ${
        light
          ? "border-[#150D18]/25 bg-[#150D18] text-[var(--halo)]"
          : "border-[var(--halo)]/45 bg-[#0B060D]/85 text-[var(--halo)]"
      } ${className}`}
    >
      <span
        className="relative block h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d]"
        style={{
          transform: flipped ? "rotateX(180deg)" : "rotateX(0deg)",
        }}
      >
        <span className="absolute inset-0 flex items-center justify-center font-data text-[1.75rem] leading-none text-[var(--halo)] [backface-visibility:hidden]">
          ₹{price.toLocaleString("en-IN")}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-data text-[1.15rem] leading-none tracking-[0.04em] text-[var(--buttercream)] whitespace-nowrap [backface-visibility:hidden]"
          style={{ transform: "rotateX(180deg)" }}
        >
          {slicesLabel}
        </span>
      </span>
    </span>
  );
}
