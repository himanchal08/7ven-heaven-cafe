"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { playPop } from "@/lib/motion/sound";

interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                playPop();
                setOpenIndex(isOpen ? null : idx);
              }}
              className="group flex w-full items-center justify-between gap-3 sm:gap-4 py-5 text-center sm:text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--night)]"
            >
              <span className="flex-1 font-shout text-xl sm:text-2xl leading-[1.14] sm:leading-[1.1] text-[var(--night)] group-hover:text-[var(--cherry)] transition-colors">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                  isOpen
                    ? "bg-[var(--night)] border-[var(--night)] text-[var(--halo)]"
                    : "bg-transparent border-[var(--line-light)] text-[var(--night)] group-hover:border-[var(--night)]"
                }`}
              >
                <Plus
                  className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  strokeWidth={2.5}
                  style={{
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReduced ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 px-2 sm:px-0 sm:pr-12 text-center sm:text-left text-sm sm:text-base text-[var(--muted-on-light)] leading-relaxed">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
