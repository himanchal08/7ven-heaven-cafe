"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { playPop } from "@/lib/motion/sound";

const RECEIPT_META = [
  { orderNo: "#0418", item: "500G TRIPLE CHOCO", rot: -3, tone: "kraft" },
  { orderNo: "#0712", item: "1KG RED VELVET", rot: 2.4, tone: "buttercream" },
  { orderNo: "#0904", item: "PAAN EXOTIC + COFFEE", rot: -2, tone: "sugar" },
  { orderNo: "#1152", item: "MIDNIGHT BROWNIE BOX", rot: 3, tone: "kraft" },
] as const;

const TONE_CLASSES: Record<string, string> = {
  kraft: "bg-[#EFE1C6] text-[#150D18] border-[#150D18]/20",
  buttercream: "bg-[#FFFBF2] text-[#150D18] border-[#150D18]/20",
  sugar: "bg-[#F4C9D2] text-[#150D18] border-[#150D18]/20",
};

/**
 * Floor 02: The Receipt Wall.
 * Draggable counter-receipt review cards with Framer Motion spring physics
 * plus a 3-frame behind-the-counter craft strip using the uploaded bakery photos.
 */
export function ReceiptWall() {
  const prefersReduced = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    setCanDrag(window.matchMedia("(pointer: fine) and (min-width: 768px)").matches);
  }, []);

  return (
    <section
      id="reviews"
      data-floor="02"
      data-floor-label="RECEIPT WALL"
      aria-label="Reviews from Jhansi"
      className="relative bg-after-hours text-[var(--buttercream)] py-20 md:py-28 border-t border-[var(--line-dark)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-12">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-5 md:gap-6 border-b border-[var(--line-dark)] pb-6 text-center md:text-left">
          <div className="space-y-2">
            <span className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              THE RECEIPT WALL · LOVED ACROSS CIVIL LINES
            </span>
            <h2
              className="font-shout candle-glow-text text-[var(--buttercream)]"
              style={{ fontSize: "clamp(2.6rem, 5.8vw, 5.2rem)" }}
            >
              KIND WORDS FROM{" "}
              <span className="font-whisper text-[var(--halo)]">Jhansi.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
            <span className="hidden md:inline-block font-scribble text-xl text-[var(--halo)] -rotate-2">
              psst… you can drag &amp; toss these receipts
            </span>
            {canDrag && (
              <button
                type="button"
                onClick={() => {
                  playPop();
                  setResetKey((k) => k + 1);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--night-elevated)] px-4 py-2 font-led text-[11px] tracking-[0.12em] text-[var(--buttercream)] hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                TIDY DESK
              </button>
            )}
          </div>
        </div>

        {/* Draggable Counter Receipts Board */}
        <div
          ref={boardRef}
          key={resetKey}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 py-4"
        >
          {siteConfig.testimonials.map((t, idx) => {
            const meta = RECEIPT_META[idx % RECEIPT_META.length];
            return (
              <motion.article
                key={`${t.author}-${resetKey}`}
                drag={canDrag && !prefersReduced}
                dragConstraints={boardRef}
                dragElastic={0.18}
                whileHover={
                  canDrag && !prefersReduced ? { scale: 1.03, rotate: 0 } : undefined
                }
                whileDrag={{ scale: 1.06, rotate: 0, zIndex: 40 }}
                initial={{ rotate: canDrag && !prefersReduced ? meta.rot : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`relative flex flex-col justify-between gap-6 rounded-sm border p-6 shadow-[0_22px_40px_-14px_rgba(0,0,0,0.65)] text-center md:text-left select-none ${
                  canDrag ? "cursor-grab active:cursor-grabbing" : ""
                } ${TONE_CLASSES[meta.tone]}`}
              >
                {/* Receipt Perforation Header */}
                <div className="flex items-center justify-between border-b border-dashed border-[#150D18]/25 pb-3 font-led text-[10px] tracking-[0.12em] text-[#150D18]/65">
                  <span>7VEN HEAVEN · B1</span>
                  <span>{meta.orderNo}</span>
                </div>

                {/* Quote Body */}
                <p className="font-whisper text-2xl sm:text-[1.6rem] leading-snug text-[#150D18]">
                  “{t.quote}”
                </p>

                {/* Receipt Footer */}
                <div className="space-y-2 border-t border-dashed border-[#150D18]/25 pt-3">
                  <div className="flex items-center justify-between font-led text-[10px] tracking-[0.1em] text-[#E1213A]">
                    <span>{meta.item}</span>
                    <span>★★★★★</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-scribble text-xl text-[#150D18]">
                      by {t.author}
                    </span>
                    <span className="font-led text-[10px] text-[#150D18]/60">
                      {t.location}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Behind-the-Counter Real Craft Triptych (Uploaded Photos p5, p6, p7) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 border-t border-[var(--line-dark)]">
          {[
            {
              slot: assets.photos.pipingInscription,
              tag: "01 · HAND-PIPED",
              caption: "Fresh rosettes & custom inscriptions piped on cue.",
            },
            {
              slot: assets.photos.boxingCake,
              tag: "02 · EXACT WEIGHT",
              caption: "Weighed at the counter and boxed crisp for transit.",
            },
            {
              slot: assets.photos.teamPortrait,
              tag: "03 · CIVIL LINES CREW",
              caption: "The friendly faces keeping the lights on till 12 AM.",
            },
          ].map((card) => (
            <figure
              key={card.tag}
              className="group overflow-hidden rounded-xl border border-[var(--line-dark)] bg-[var(--night-elevated)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={card.slot.src}
                  alt={card.slot.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute top-3 left-3 rounded bg-[var(--night)]/85 px-2.5 py-1 font-led text-[10px] tracking-[0.14em] text-[var(--halo)]">
                  {card.tag}
                </span>
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm text-[var(--muted-on-dark)] text-center md:text-left">
                {card.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
