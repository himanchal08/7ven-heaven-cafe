"use client";

import React, { useState } from "react";
import { playPop } from "@/lib/motion/sound";

const TABS = [
  { id: "privacy", label: "PRIVACY POLICY" },
  { id: "terms", label: "TERMS & REFUNDS" },
  { id: "allergens", label: "ALLERGENS & FSSAI" },
] as const;

export function LegalTabs() {
  const [active, setActive] = useState<string>("privacy");

  return (
    <div className="sticky top-0 z-30 bg-[var(--buttercream)] border-b border-[var(--line-light)] pt-[64px] md:pt-[72px] pb-4 shadow-[0_6px_18px_-10px_rgba(21,13,24,0.14)]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav
          aria-label="Legal sections"
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => {
                  playPop();
                  setActive(tab.id);
                }}
                className={`shrink-0 rounded-md border px-3.5 py-2 font-led text-[11px] tracking-[0.12em] transition-colors ${
                  isActive
                    ? "bg-[var(--night)] border-[var(--night)] text-[var(--halo)]"
                    : "bg-[#FFFBF4] border-[var(--line-light)] text-[var(--night)] hover:border-[var(--night)]"
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
