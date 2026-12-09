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
  kraft: "bg-[#EFE1C6] text-[#150D18] border-[#150D18]/20",
  buttercream: "bg-[#FFFBF2] text-[#150D18] border-[#150D18]/20",
  sugar: "bg-[#F4C9D2] text-[#150D18] border-[#150D18]/20",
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
      data-floor="02"
      data-floor-label="RECEIPT WALL"
      aria-label="Reviews from Jhansi"
      className="surface-light relative bg-[var(--buttercream)] text-[#150D18] py-16 md:py-28 border-t border-[var(--line-light)] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-10 md:space-y-12">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-5 md:gap-6 border-b border-[var(--line-light)] pb-6 text-center md:text-left">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#150D18] px-4 py-1.5 font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
              <span>{rating} ★</span>
              <span aria-hidden="true">·</span>
              <span>8+ YEARS IN JHANSI</span>
            </span>
            <h2
              className="font-display text-[#150D18] leading-[1.08]"
              style={{ fontSize: "clamp(2.1rem, 4.6vw, 4rem)" }}
            >
              THE RECEIPT <span className="accent-word">wall.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
            <span className="hidden md:inline-block font-scribble text-2xl text-[var(--cherry)] -rotate-2">
              drag &amp; toss these counter notes
            </span>
            {canDrag && (
              <button
                type="button"
                onClick={() => {
                  playPop();
                  setResetKey((k) => k + 1);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-light)] bg-[#FFFBF2] px-4 py-2 font-data text-lg leading-none tracking-[0.08em] text-[#150D18] hover:border-[#150D18] transition-colors cursor-pointer"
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
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-7 py-2 md:py-4"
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
                    : { opacity: 0, y: 24, rotate: cardRot }
                }
                whileInView={{ opacity: 1, y: 0, rotate: cardRot }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24,
                  delay: canDrag ? idx * 0.05 : 0,
                }}
                className={`relative flex flex-col justify-between gap-6 rounded-sm border p-6 shadow-[0_18px_36px_-14px_rgba(21,13,24,0.22)] text-center md:text-left select-none ${
                  canDrag ? "cursor-grab active:cursor-grabbing" : ""
                } ${TONE_CLASSES[meta.tone]}`}
              >
                <div className="flex items-center justify-between border-b border-dashed border-[#150D18]/25 pb-3 font-data text-base leading-none tracking-[0.08em] text-[#150D18]/70">
                  <span>7VEN HEAVEN · B1</span>
                  <span>{meta.orderNo}</span>
                </div>

                <blockquote className="text-left border-l-[3px] border-dashed border-[var(--cherry)]/65 pl-4 font-scribble text-[1.45rem] sm:text-[1.55rem] leading-[1.34] text-[#150D18]">
                  “{t.quote}”
                </blockquote>

                <div className="space-y-2 border-t border-dashed border-[#150D18]/25 pt-3">
                  <div className="flex items-center justify-between font-data text-base leading-none tracking-[0.06em] text-[#E1213A]">
                    <span>{meta.item}</span>
                    <span>★★★★★</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-scribble text-xl text-[#150D18]">
                      by {t.author}
                    </span>
                    <span className="font-data text-base leading-none text-[#150D18]/65">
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
                : { opacity: 0, y: 24, rotate: canDrag ? 2.4 : 0 }
            }
            whileInView={{ opacity: 1, y: 0, rotate: canDrag ? 2.4 : 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className={`relative flex flex-col justify-between bg-[#FFFDF8] border border-[#150D18]/20 p-3.5 pb-5 shadow-[0_20px_38px_-14px_rgba(21,13,24,0.28)] select-none ${
              canDrag ? "cursor-grab active:cursor-grabbing" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-20 -rotate-2 bg-[#FFC23D]/65 border border-[#150D18]/10 shadow-sm"
            />
            <div className="overflow-hidden aspect-[4/3] bg-[#150D18]">
              <img
                src={assets.photos.teamPortrait.src}
                alt={assets.photos.teamPortrait.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
              <span className="font-scribble text-xl text-[#150D18]">
                the Civil Lines crew
              </span>
              <span className="font-data text-base leading-none tracking-[0.08em] text-[#E1213A]">
                OPEN TILL 12 AM
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
