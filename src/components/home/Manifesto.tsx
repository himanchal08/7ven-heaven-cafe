"use client";

import React, { useRef } from "react";
import { useReveal } from "@/lib/motion/useReveal";
import { SlotWord } from "@/components/type/SlotWord";
import { ScribbleArrow } from "@/components/type/Scribble";

const OCCASION_SLOTS = [
  "BIRTHDAYS",
  "BREAKUPS",
  "BOARD EXAMS",
  "11:58 PM SURPRISES",
] as const;

/**
 * Midnight Manifesto:
 * - Scroll-scrubbed word-by-word opacity reveal (SplitText scrub-words).
 * - Synchronized SlotWord switcher ("BIRTHDAYS / BREAKUPS / BOARD EXAMS / 11:58 PM SURPRISES").
 * - Hand-drawn wavy icing highlight underline.
 */
export function Manifesto() {
  const paraRef = useRef<HTMLParagraphElement>(null);

  useReveal(paraRef, {
    mode: "scrub-words",
    start: "top 82%",
    end: "bottom 42%",
  });

  return (
    <section
      id="manifesto"
      data-floor="05"
      data-floor-label="MIDNIGHT CLUB"
      aria-label="Midnight Manifesto"
      className="relative min-h-[85svh] w-full bg-after-hours text-[var(--buttercream)] flex items-center py-24 md:py-36 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12 space-y-10 sm:space-y-14 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 border-b border-[var(--line-dark)] pb-4">
          <span className="font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
            THE MIDNIGHT MANIFESTO
          </span>
          <span className="font-led text-[11px] tracking-[0.16em] text-[var(--muted-on-dark)]">
            10:00 AM to 12:00 AM IST
          </span>
        </div>

        {/* Scroll-Scrubbed Monumental Paragraph */}
        <p
          ref={paraRef}
          className="font-shout candle-glow-text text-[var(--buttercream)] leading-[0.98]"
          style={{ fontSize: "clamp(2.1rem, 5.2vw, 4.75rem)" }}
        >
          Birthdays at 11:58. Breakups at 10:40. Board-exam survival at 9.
          Post-dinner sweet tooths on Shivpuri Road. Whatever brought you down
          these stairs,
        </p>

        {/* Slot-Machine Punchline Row */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-4 pt-2">
          <SlotWord
            words={OCCASION_SLOTS}
            className="text-3xl sm:text-5xl md:text-6xl"
          />

          <span
            className="relative inline-block font-whisper text-[var(--halo)]"
            style={{ fontSize: "clamp(2.6rem, 5.8vw, 5.2rem)" }}
          >
            …deserves cake.
            {/* Wavy Icing Underline */}
            <svg
              viewBox="0 0 260 22"
              fill="none"
              aria-hidden="true"
              className="absolute -bottom-2 left-0 w-full h-4 text-[var(--cherry)]"
            >
              <path
                d="M4 13 C 42 3, 76 21, 118 11 C 160 1, 200 19, 256 9"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        {/* Quirky Handwritten Footnote */}
        <div className="flex items-center justify-center md:justify-start gap-3 pt-4">
          <ScribbleArrow
            direction="loop-right"
            className="hidden sm:block w-16 h-9 shrink-0"
          />
          <p className="font-scribble text-xl sm:text-2xl text-[var(--buttercream)]/80 -rotate-1">
            Especially at 11:50 PM when every other bakery has pulled the shutter.
          </p>
        </div>
      </div>
    </section>
  );
}
