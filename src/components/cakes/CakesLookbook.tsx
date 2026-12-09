"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import {
  CAKE_LOOKBOOK_DESIGNS,
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_TAB_LABELS,
  type LookbookCategory,
  type LookbookDesign,
} from "@/config/lookbook";
import { siteConfig } from "@/config/siteConfig";
import { IcingButton } from "@/components/ui/IcingButton";
import { playPop } from "@/lib/motion/sound";

export function CakesLookbook() {
  const prefersReduced = useReducedMotion();
  const heroArrowRef = useRef<SVGPathElement>(null);
  const heroHeadRef = useRef<SVGPathElement>(null);
  const [activeCategory, setActiveCategory] = useState<LookbookCategory>("All");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paths = [heroArrowRef.current, heroHeadRef.current].filter(
      Boolean
    ) as SVGPathElement[];

    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });

    const ctx = gsap.context(() => {
      if (paths.length > 0) {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.72,
          stagger: 0.14,
          delay: 0.25,
          ease: "power2.out",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const visibleDesigns = useMemo(() => {
    if (activeCategory === "All") return CAKE_LOOKBOOK_DESIGNS;
    return CAKE_LOOKBOOK_DESIGNS.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const buildWhatsAppOrder = (design: LookbookDesign) =>
    siteConfig.contact.whatsappPrefill(
      `Hi 7ven Heaven Cafe! I want to order the ${design.title} cake (${design.category} · ${design.priceLabel}) from The Lookbook.\n• Flavour / Date / Name to pipe:`
    );

  const customReferenceUrl = siteConfig.contact.whatsappPrefill(
    "Hi 7ven Heaven Cafe! I found a custom cake design reference and wanted a price & weight quote from your Civil Lines counter."
  );

  return (
    <>
      <section
        data-floor="03"
        data-floor-label="THE LOOKBOOK"
        aria-label="Custom Cake Lookbook Hero"
        className="relative bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-14 md:pb-20 border-b border-[var(--line-dark)] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6 text-center lg:text-left">
          <span className="inline-block font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
            03 / CUSTOM CAKE ARCHIVE · CIVIL LINES, JHANSI
          </span>

          <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 lg:gap-10">
            <h1 className="candle-glow-text leading-[1.02]">
              <span
                className="font-display text-[var(--buttercream)] block sm:inline sm:mr-5"
                style={{ fontSize: "clamp(2.6rem, 6.8vw, 5.8rem)" }}
              >
                THE LOOKBOOK
              </span>
              <span
                className="font-display accent-word mt-2 sm:mt-0"
                style={{ fontSize: "clamp(1.65rem, 3.3vw, 2.85rem)" }}
              >
                100% eggless, custom built.
              </span>
            </h1>

            <div className="flex items-center justify-center lg:justify-end gap-3 text-[var(--halo)] shrink-0">
              <svg
                width="48"
                height="36"
                viewBox="0 0 48 36"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0"
              >
                <path
                  ref={heroArrowRef}
                  d="M 4 28 C 12 10, 26 8, 42 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  ref={heroHeadRef}
                  d="M 34 10 L 43 18 L 32 23"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="font-scribble text-xl sm:text-2xl leading-[1.2] -rotate-2">
                pick a vibe, we pipe your name on it.
              </p>
            </div>
          </div>

          <p className="text-lead text-prose-dark mx-auto lg:mx-0">
            Save the &ldquo;designs bhejo&rdquo; wait on WhatsApp. Pick any
            template below to tweak flavours in our Studio, or ping the counter
            directly.
          </p>
        </div>
      </section>

      <section
        aria-label="Filterable Custom Cake Gallery"
        className="surface-light relative bg-[var(--buttercream)] text-[#150D18]"
      >
        <div className="sticky top-[64px] md:top-[72px] z-30 bg-[var(--buttercream)]/95 backdrop-blur-md border-b border-[var(--line-light)]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3.5 flex flex-col lg:flex-row items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter cake designs by occasion"
              className="no-scrollbar flex w-full lg:w-auto items-center justify-start lg:justify-start gap-2 sm:gap-3 overflow-x-auto pb-1 lg:pb-0"
            >
              {LOOKBOOK_CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                return (
                  <React.Fragment key={category}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        playPop();
                        setActiveCategory(category);
                      }}
                      className={`relative shrink-0 px-2.5 py-2 font-data text-lg sm:text-xl leading-none tracking-[0.06em] transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#150D18]"
                          : "text-[#150D18]/60 hover:text-[#150D18]"
                      }`}
                    >
                      {LOOKBOOK_TAB_LABELS[category]}
                      {isActive && (
                        <motion.span
                          layoutId="lookbookCategoryUnderline"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 460, damping: 36 }
                          }
                          className="absolute inset-x-1 bottom-0 flex items-center justify-center"
                        >
                          <span className="block h-[2px] w-full bg-[var(--cherry)]" />
                          <span className="absolute h-2 w-2 rounded-full bg-[var(--cherry)]" />
                        </motion.span>
                      )}
                    </button>
                    {idx < LOOKBOOK_CATEGORIES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[#150D18]/30 select-none text-xs"
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <span className="font-data text-base sm:text-lg leading-none tracking-[0.08em] text-[#150D18]/65 shrink-0">
              SHOWING {String(visibleDesigns.length).padStart(2, "0")} DESIGNS
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px]">
          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[var(--line-light)]"
          >
            <AnimatePresence mode="popLayout">
              {visibleDesigns.map((design) => {
                const spanWide =
                  activeCategory === "All" && Boolean(design.featured);
                return (
                  <motion.article
                    key={design.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 border-b border-[var(--line-light)] md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 ${
                      spanWide ? "md:col-span-2 lg:col-span-2" : ""
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-data text-lg leading-none tracking-[0.06em]">
                        <span className="text-[var(--cherry)]">
                          {design.num} · {design.category.toUpperCase()}
                        </span>
                        <span className="text-[#150D18]/80 tabular-nums">
                          {design.priceLabel}
                        </span>
                      </div>

                      <div
                        className={`relative overflow-hidden border border-[#150D18]/18 flex items-center justify-center ${
                          spanWide ? "aspect-[16/9]" : "aspect-[4/3]"
                        }`}
                        style={{
                          background: design.isCutout
                            ? design.darkStage
                              ? "radial-gradient(circle at 50% 52%, #2B1A2E 0%, #150D18 100%)"
                              : "radial-gradient(circle at 50% 52%, #FFFDF8 0%, #EFE0C6 70%, #E5D1B0 100%)"
                            : "#150D18",
                        }}
                      >
                        <img
                          src={design.image}
                          alt={design.alt}
                          loading="lazy"
                          draggable={false}
                          className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                            design.isCutout
                              ? "h-[84%] w-[84%] object-contain"
                              : "h-full w-full object-cover"
                          }`}
                        />
                      </div>

                      <div className="space-y-2 text-center md:text-left">
                        <h2 className="font-display text-2xl sm:text-[1.75rem] leading-[1.15] text-[#150D18]">
                          {design.title}
                        </h2>
                        <p className="font-scribble text-xl leading-[1.25] text-[var(--cherry)]">
                          “{design.note}”
                        </p>
                        <p className="text-sm sm:text-[15px] text-prose-light leading-[1.7] pt-1">
                          {design.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#150D18]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <Link
                        href={`/?design=${design.id}#order-cake`}
                        onClick={() => playPop()}
                        className="link-icing text-sm text-[#150D18]"
                      >
                        Customize in Studio →
                      </Link>

                      <a
                        href={buildWhatsAppOrder(design)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playPop()}
                        className="btn-cherry-icing px-4 py-2 text-xs sm:text-[13px] whitespace-nowrap lg:opacity-0 lg:translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0 transition-all duration-200"
                      >
                        <span>Order this on WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section
        aria-label="Send your Instagram or Pinterest cake reference"
        className="bg-[var(--night)] text-[var(--buttercream)] border-t border-[var(--line-dark)] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
              CUSTOM SCREENSHOT DESK · DIRECT TO B1 KITCHEN
            </span>
            <h2 className="font-display text-2xl sm:text-4xl leading-[1.12] text-[var(--buttercream)]">
              Found a design on Instagram? Send us the screenshot.
            </h2>
            <p className="font-scribble text-xl sm:text-2xl text-[var(--halo)] -rotate-1">
              Pin it, DM it, we bake it 100% eggless in Jhansi.
            </p>
          </div>

          <IcingButton
            href={customReferenceUrl}
            external
            variant="cherry"
            className="px-7 py-4 text-sm sm:text-base whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send screenshot on WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </IcingButton>
        </div>
      </section>
    </>
  );
}
