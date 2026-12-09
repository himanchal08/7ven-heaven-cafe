"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const RECEIPT_META = [
  { orderNo: "#0418", item: "500G TRIPLE CHOCO", rot: -2.8, tone: "kraft" },
  { orderNo: "#0712", item: "1KG RED VELVET", rot: 2.2, tone: "buttercream" },
  { orderNo: "#0904", item: "PAAN EXOTIC + COFFEE", rot: -1.8, tone: "sugar" },
  { orderNo: "#1152", item: "2KG BIRTHDAY CAKE", rot: 2.6, tone: "kraft" },
  { orderNo: "#1289", item: "BROWNIE + COLD COFFEE", rot: -2.1, tone: "buttercream" },
] as const;

const TONE_CLASSES: Record<string, string> = {
  kraft: "bg-buttercream-deep text-night border-night/20",
  buttercream: "bg-[#FFFDF8] text-night border-night/20",
  sugar: "bg-sugar text-night border-night/20",
};

export function ReceiptWall() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [canDrag, setCanDrag] = useState(false);
  const [rating, setRating] = useState("4.8");

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const sync = () => {
      setCanDrag(mq.matches);
      setResetKey((k) => k + 1);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obj = { val: 3.4 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: 4.8,
        duration: 1.15,
        ease: "power2.out",
        onUpdate: () => setRating(obj.val.toFixed(1)),
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      data-floor="03"
      data-floor-label="RECEIPT WALL"
      aria-label="Reviews from Jhansi"
      className="surface-light relative bg-[var(--buttercream)] text-night py-10 md:py-14 border-t border-[var(--line-light)] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-6 md:space-y-7">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-4 border-b border-[var(--line-light)] pb-4 text-center md:text-left">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-night px-3.5 py-1 font-data text-base sm:text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
              <span>{rating} ★</span>
              <span aria-hidden="true">·</span>
              <span>8+ YEARS IN JHANSI</span>
            </span>
            <h2
              className="font-display text-night leading-[1.06]"
              style={{ fontSize: "clamp(1.85rem, 3.8vw, 3.2rem)" }}
            >
              THE RECEIPT <span className="accent-word">wall.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3.5">
            <span className="hidden md:inline-block font-scribble text-xl text-[var(--cherry)] -rotate-1">
              drag &amp; toss these counter notes
            </span>
            {canDrag && (
              <button
                type="button"
                onClick={() => {
                  playPop();
                  setResetKey((k) => k + 1);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-light)] bg-[#FFFBF2] px-3.5 py-1.5 font-data text-base leading-none tracking-[0.08em] text-night hover:border-night transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                TIDY DESK
              </button>
            )}
          </div>
        </div>

        <div
          ref={boardRef}
          key={resetKey}
          className="relative flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar py-1.5"
        >
          {siteConfig.testimonials.slice(0, 5).map((t, idx) => {
            const meta = RECEIPT_META[idx % RECEIPT_META.length];
            const cardRot = canDrag && !prefersReduced ? meta.rot : 0;
            return (
              <motion.article
                key={`${t.author}-${resetKey}`}
                data-cursor="drag"
                drag={canDrag && !prefersReduced}
                dragConstraints={boardRef}
                dragElastic={0.18}
                whileHover={
                  canDrag && !prefersReduced
                    ? { scale: 1.03, rotate: 0 }
                    : undefined
                }
                whileDrag={{ scale: 1.05, rotate: 0, zIndex: 40 }}
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0, rotate: cardRot }
                    : { opacity: 0, y: 18, rotate: cardRot }
                }
                whileInView={{ opacity: 1, y: 0, rotate: cardRot }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24,
                  delay: canDrag ? idx * 0.04 : 0,
                }}
                className={`relative shrink-0 w-[82vw] sm:w-[320px] md:w-auto snap-center flex flex-col justify-between gap-3 rounded-sm border p-4 shadow-[0_14px_28px_-14px_rgba(21,13,24,0.2)] text-left select-none ${
                  canDrag ? "cursor-grab active:cursor-grabbing" : ""
                } ${TONE_CLASSES[meta.tone]}`}
              >
                <div className="flex items-center justify-between border-b border-dashed border-night/25 pb-2 font-data text-sm leading-none tracking-[0.08em] text-night/70">
                  <span>7VEN HEAVEN · B1</span>
                  <span>{meta.orderNo}</span>
                </div>

                <blockquote className="text-left border-l-[3px] border-dashed border-[var(--cherry)]/65 pl-3 font-scribble text-[1.12rem] sm:text-[1.18rem] leading-[1.35] text-night">
                  “{t.quote}”
                </blockquote>

                <div className="space-y-1 border-t border-dashed border-night/25 pt-2">
                  <div className="flex items-center justify-between font-data text-sm leading-none tracking-[0.06em] text-cherry">
                    <span>{meta.item}</span>
                    <span>★★★★★</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-scribble text-lg text-night">
                      by {t.author}
                    </span>
                    <span className="font-data text-sm leading-none text-night/65">
                      {t.location}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}

          <motion.figure
            key={`team-polaroid-${resetKey}`}
            data-cursor="drag"
            drag={canDrag && !prefersReduced}
            dragConstraints={boardRef}
            dragElastic={0.18}
            whileHover={
              canDrag && !prefersReduced
                ? { scale: 1.03, rotate: 0 }
                : undefined
            }
            whileDrag={{ scale: 1.05, rotate: 0, zIndex: 40 }}
            initial={
              prefersReduced
                ? { opacity: 1, y: 0, rotate: canDrag ? 2.4 : 0 }
                : { opacity: 0, y: 18, rotate: canDrag ? 2.4 : 0 }
            }
            whileInView={{ opacity: 1, y: 0, rotate: canDrag ? 2.4 : 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className={`relative shrink-0 w-[82vw] sm:w-[320px] md:w-auto snap-center flex flex-col justify-between bg-[#FFFDF8] border border-night/20 p-3 pb-3.5 shadow-[0_16px_30px_-14px_rgba(21,13,24,0.24)] select-none ${
              canDrag ? "cursor-grab active:cursor-grabbing" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 -rotate-2 bg-halo/65 border border-night/10 shadow-sm"
            />
            <div className="overflow-hidden aspect-[16/9] bg-night">
              <img
                src={assets.photos.teamPortrait.src}
                alt={assets.photos.teamPortrait.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-1">
              <span className="font-scribble text-lg text-night">
                the Civil Lines crew
              </span>
              <span className="font-data text-sm leading-none tracking-[0.08em] text-cherry">
                OPEN TILL 12 AM
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
