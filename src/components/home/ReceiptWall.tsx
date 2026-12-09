"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";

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
  const [rating, setRating] = useState("4.8");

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
      className="surface-light relative bg-[var(--buttercream)] text-night py-12 md:py-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-7 md:space-y-9">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-4 text-center md:text-left">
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

          <span className="hidden md:inline-block font-scribble text-xl text-[var(--cherry)] -rotate-1">
            straight from the counter
          </span>
          <span className="md:hidden font-scribble text-lg text-[var(--cherry)]">
            scroll notes inside ↓
          </span>
        </div>

        <div className="h-96 overflow-y-auto snap-y snap-mandatory space-y-3 rounded-2xl border border-night/15 bg-buttercream-deep/35 p-3 no-scrollbar md:h-auto md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 md:py-1.5">
          {siteConfig.testimonials.slice(0, 5).map((t, idx) => {
            const meta = RECEIPT_META[idx % RECEIPT_META.length];
            const cardRot = prefersReduced ? 0 : meta.rot;
            return (
              <motion.article
                key={t.author}
                whileHover={
                  prefersReduced ? undefined : { y: -4, scale: 1.02, rotate: 0 }
                }
                whileTap={
                  prefersReduced ? undefined : { y: -3, scale: 1.01, rotate: 0 }
                }
                className={`relative snap-start h-full min-h-[19rem] md:min-h-0 md:h-auto shrink-0 flex flex-col justify-between gap-3 rounded-xl md:rounded-sm border p-5 md:p-4 shadow-[0_14px_28px_-14px_rgba(21,13,24,0.2)] text-left transition-transform duration-300 md:[transform:rotate(var(--card-rot))] hover:md:[transform:rotate(0deg)] ${TONE_CLASSES[meta.tone]}`}
                style={{ "--card-rot": `${cardRot}deg` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between border-b border-dashed border-night/25 pb-2 font-data text-sm leading-none tracking-[0.08em] text-night/70">
                  <span>7VEN HEAVEN · B1</span>
                  <span>{meta.orderNo}</span>
                </div>

                <blockquote className="text-left border-l-[3px] border-dashed border-[var(--cherry)]/65 pl-3 font-scribble text-xl sm:text-[1.25rem] md:text-[1.18rem] leading-[1.36] text-night">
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
            whileHover={
              prefersReduced ? undefined : { y: -4, scale: 1.02, rotate: 0 }
            }
            whileTap={
              prefersReduced ? undefined : { y: -3, scale: 1.01, rotate: 0 }
            }
            className="relative snap-start h-full min-h-[19rem] md:min-h-0 md:h-auto shrink-0 flex flex-col justify-between gap-2.5 bg-[#FFFDF8] border border-night/20 rounded-xl md:rounded-none p-3.5 pb-4 shadow-[0_16px_30px_-14px_rgba(21,13,24,0.24)] transition-transform duration-300 md:rotate-[2.2deg] hover:md:rotate-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 -rotate-2 bg-halo/65 border border-night/10 shadow-sm"
            />
            <div className="flex-1 min-h-0 overflow-hidden aspect-[4/3] md:aspect-[16/10] rounded-md md:rounded-none bg-night">
              <img
                src={assets.photos.teamPortrait.src}
                alt={assets.photos.teamPortrait.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-1 shrink-0">
              <span className="font-scribble text-base xl:text-lg text-night">
                the Civil Lines crew
              </span>
              <span className="font-data text-xs leading-none tracking-[0.06em] text-cherry whitespace-nowrap">
                OPEN TILL 12 AM
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
