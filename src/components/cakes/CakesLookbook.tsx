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
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";
import { getDishHoverTheme } from "@/lib/dishHoverTheme";
import { playPop } from "@/lib/motion/sound";

interface LookbookCardProps {
  design: LookbookDesign;
  prefersReduced: boolean;
  whatsAppHref: string;
}

function LookbookCard({
  design,
  prefersReduced,
  whatsAppHref,
}: LookbookCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const hoverTheme = getDishHoverTheme(
    `${design.id} ${design.title} ${design.studioPreset.sponge} ${design.studioPreset.frosting} ${design.studioPreset.topping}`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !tiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 15).toFixed(2);
    const ry = (px * 17).toFixed(2);
    tiltRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(18px) scale(1.06)`;
  };

  const handleMouseLeave = () => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
  };

  return (
    <motion.article
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col items-center justify-between gap-5 px-6 sm:px-8 py-10 sm:py-12 border-b border-[var(--line-light)] md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 text-center"
    >
      <div
        data-cursor="taste →"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl transition-colors duration-500 [perspective:900px]"
      >
        {/* Ingredient-matched flavour background fade-in inside the image stage only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
          style={{ background: hoverTheme.hoverGradient }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-90 group-focus-within:opacity-90"
          style={{ background: hoverTheme.spotGlow }}
        />

        <div
          aria-hidden="true"
          style={{ animationDuration: "4.5s", animationDelay: "0s" }}
          className="pointer-events-none absolute top-3 left-4 z-20 animate-float-slow"
        >
          <img
            src={hoverTheme.garnishes[0]}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-13 h-13 object-contain opacity-0 scale-50 -rotate-12 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-6 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
          />
        </div>
        <div
          aria-hidden="true"
          style={{ animationDuration: "5.2s", animationDelay: "0.8s" }}
          className="pointer-events-none absolute top-3 right-4 z-20 animate-float-slow"
        >
          <img
            src={hoverTheme.garnishes[1]}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-12 h-12 object-contain opacity-0 scale-50 rotate-12 transition-all duration-500 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
          />
        </div>
        <div
          aria-hidden="true"
          style={{ animationDuration: "4.8s", animationDelay: "1.5s" }}
          className="pointer-events-none absolute bottom-2 right-5 z-20 animate-float-slow"
        >
          <img
            src={hoverTheme.garnishes[2]}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-13 h-13 object-contain opacity-0 scale-50 rotate-6 transition-all duration-500 delay-100 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:rotate-12 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
          />
        </div>

        <div
          ref={tiltRef}
          className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d]"
        >
          <img
            src={design.image}
            alt={design.alt}
            loading="lazy"
            draggable={false}
            className={
              design.isCutout
                ? "h-60 w-auto max-w-full object-contain [filter:drop-shadow(0_16px_26px_rgba(21,13,24,0.28))] group-hover:[filter:drop-shadow(0_24px_34px_rgba(0,0,0,0.55))]"
                : "h-56 w-full max-w-[340px] object-cover border border-night/18 group-hover:border-[var(--halo)]/50"
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <h2
          className="font-display font-semibold text-night leading-[1.15]"
          style={{ fontSize: "1.45rem" }}
        >
          {design.title}
        </h2>

        <div
          style={{ perspective: "560px" }}
          className="h-6 overflow-hidden flex items-center justify-center"
        >
          <div className="relative grid transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)] group-focus-within:[transform:rotateX(180deg)]">
            <span className="col-start-1 row-start-1 font-data text-lg sm:text-xl leading-none tracking-[0.06em] text-[#6B5852] [backface-visibility:hidden] whitespace-nowrap">
              {design.priceLabel}
            </span>
            <span
              aria-hidden="true"
              className="col-start-1 row-start-1 font-data text-base sm:text-lg leading-none tracking-[0.06em] text-[var(--cherry)] [backface-visibility:hidden] [transform:rotateX(180deg)] whitespace-nowrap"
            >
              {design.flipLabel}
            </span>
          </div>
        </div>

        <p className="font-scribble text-lg leading-[1.25] text-[#6B5852]">
          &ldquo;{design.note}&rdquo;
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 pt-1">
        <Link
          href={`/?flavour=${design.flavourParam}#order-cake`}
          onClick={() => playPop()}
          className="link-icing text-sm text-night"
        >
          Customize in Studio →
        </Link>

        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playPop()}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-night/25 bg-transparent px-5 py-2.5 font-display font-semibold text-xs sm:text-sm text-night transition-all duration-200 group-hover:bg-[var(--cherry)] group-hover:border-[var(--cherry)] group-hover:text-[var(--buttercream)] group-hover:shadow-[0_4px_0_var(--cherry-deep)] group-focus-within:bg-[var(--cherry)] group-focus-within:border-[var(--cherry)] group-focus-within:text-[var(--buttercream)] group-focus-within:shadow-[0_4px_0_var(--cherry-deep)] hover:-translate-y-0.5 active:translate-y-0.5 active:scale-95"
        >
          <span>Order this on WhatsApp</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
        </a>
      </div>
    </motion.article>
  );
}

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
    return CAKE_LOOKBOOK_DESIGNS.filter((d) =>
      d.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const buildWhatsAppOrder = (design: LookbookDesign) =>
    siteConfig.contact.whatsappPrefill(
      `Hi 7ven Heaven Cafe, I want to order the ${design.title} cake (${design.priceLabel}) from The Lookbook. Can we customize the flavour, weight & name?`
    );

  const customReferenceUrl = siteConfig.contact.whatsappPrefill(
    "Hi 7ven Heaven Cafe! I found a cake design on Pinterest/Instagram and wanted to get a quote for weight & price."
  );

  return (
    <>
      <section
        data-floor="02"
        data-floor-label="THE LOOKBOOK"
        aria-label="Custom Cake Lookbook Hero"
        className="relative bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-14 md:pb-18 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center space-y-4">
          <PipedPageHeadline
            lines={["THE LOOKBOOK"]}
            surface="dark"
            align="center"
            className="max-w-[860px] mx-auto"
          />

          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <p
              className="font-display font-semibold text-[var(--halo)] leading-[1.15]"
              style={{ fontSize: "clamp(1.45rem, 3vw, 2.35rem)" }}
            >
              100% eggless, custom built.
            </p>

            <div className="flex items-center gap-2 text-[var(--halo)] sm:pl-2">
              <svg
                width="36"
                height="28"
                viewBox="0 0 36 28"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0"
              >
                <path
                  ref={heroArrowRef}
                  d="M 32 24 C 20 22, 10 15, 6 4"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  ref={heroHeadRef}
                  d="M 2 9 L 5.5 3.5 L 11 6.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-scribble text-lg sm:text-xl leading-[1.2] text-[var(--buttercream)]/90 -rotate-2">
                pick a vibe, we pipe your name on it.
              </span>
            </div>
          </div>
        </div>
      </section>

      <IcingDripDivider
        topColor="var(--night)"
        bottomColor="var(--buttercream)"
        seed="cakes-hero-to-gallery"
      />

      <section
        aria-label="Filterable Custom Cake Gallery"
        className="surface-light relative bg-[var(--buttercream)] text-night"
      >
        <div className="sticky top-[64px] md:top-[72px] z-30 backdrop-blur-md bg-buttercream/92 border-b border-[var(--line-light)]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3 flex items-center justify-start sm:justify-center">
            <div
              role="tablist"
              aria-label="Filter cake designs by occasion"
              className="no-scrollbar flex items-center gap-2.5 sm:gap-4 overflow-x-auto pb-1 sm:pb-0"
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
                      className={`relative shrink-0 px-2 py-2 font-data text-lg sm:text-xl leading-none tracking-[0.06em] transition-colors cursor-pointer ${
                        isActive
                          ? "text-night"
                          : "text-night/58 hover:text-night"
                      }`}
                    >
                      {LOOKBOOK_TAB_LABELS[category]}
                      {isActive && (
                        <motion.span
                          layoutId="lookbookFilterUnderline"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 460, damping: 36 }
                          }
                          className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--cherry)] rounded-full"
                        />
                      )}
                    </button>
                    {idx < LOOKBOOK_CATEGORIES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-night/30 select-none text-xs"
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px]">
          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[var(--line-light)]"
          >
            <AnimatePresence mode="popLayout">
              {visibleDesigns.map((design) => (
                <LookbookCard
                  key={design.id}
                  design={design}
                  prefersReduced={Boolean(prefersReduced)}
                  whatsAppHref={buildWhatsAppOrder(design)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <IcingDripDivider
        topColor="var(--buttercream)"
        bottomColor="var(--night)"
        seed="cakes-gallery-to-cta"
      />

      <section
        aria-label="Send your Pinterest or Instagram cake reference"
        className="bg-[var(--night)] text-[var(--buttercream)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 flex flex-col items-center text-center gap-5">
          <h2 className="font-display text-2xl sm:text-4xl leading-[1.12] text-[var(--buttercream)]">
            Found a design on Pinterest or Instagram?
          </h2>

          <p className="text-base sm:text-lg text-prose-dark max-w-2xl leading-[1.72]">
            Send us the screenshot on WhatsApp - our Civil Lines bakers will
            quote exact weight &amp; price in 15 mins.
          </p>

          <IcingButton
            href={customReferenceUrl}
            external
            variant="cherry"
            className="mt-1 px-7 py-4 text-sm sm:text-base whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Screenshot on WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </IcingButton>
        </div>
      </section>
    </>
  );
}
