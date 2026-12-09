"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
  index: number;
  prefersReduced: boolean;
  whatsAppHref: string;
  isActive: boolean;
  onActivate: () => void;
}

function LookbookCard({
  design,
  index,
  prefersReduced,
  whatsAppHref,
  isActive,
  onActivate,
}: LookbookCardProps) {
  const hoverTheme = getDishHoverTheme(
    `${design.id} ${design.title} ${design.studioPreset.sponge} ${design.studioPreset.frosting} ${design.studioPreset.topping}`
  );

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              duration: 0.28,
              delay: Math.min(index * 0.035, 0.2),
              ease: [0.16, 1, 0.3, 1],
            }
      }
      onClick={(e) => {
        if ((e.target as Element | null)?.closest("a")) return;
        onActivate();
      }}
      data-active={isActive ? "true" : "false"}
      className={`group relative flex flex-col items-center justify-between gap-5 rounded-3xl p-6 sm:p-7 text-center transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_38px_-28px_rgba(21,13,24,0.28)] ${
        isActive
          ? "bg-night/[0.065] -translate-y-1"
          : "bg-night/[0.04] hover:bg-night/[0.065]"
      }`}
    >
      <div
        data-cursor="taste →"
        className="relative flex h-60 w-full items-center justify-center overflow-hidden rounded-2xl"
        style={{
          background: design.isCutout
            ? hoverTheme.hoverGradient
            : "var(--night)",
        }}
      >
        {design.isCutout && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-85"
              style={{ background: hoverTheme.spotGlow }}
            />
            <div
              aria-hidden="true"
              style={{ animationDuration: "4.5s", animationDelay: "0s" }}
              className="pointer-events-none absolute top-3 left-3.5 z-20 animate-float-slow"
            >
              <img
                src={hoverTheme.garnishes[0]}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-11 h-11 object-contain opacity-90 -rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
              />
            </div>
            <div
              aria-hidden="true"
              style={{ animationDuration: "5.2s", animationDelay: "0.9s" }}
              className="pointer-events-none absolute bottom-3 right-3.5 z-20 animate-float-slow"
            >
              <img
                src={hoverTheme.garnishes[1]}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-11 h-11 object-contain opacity-90 rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
              />
            </div>
          </>
        )}

        <img
          src={design.image}
          alt={design.alt}
          loading="lazy"
          draggable={false}
          className={
            design.isCutout
              ? `relative z-10 h-52 w-auto max-w-[84%] object-contain [filter:drop-shadow(0_16px_26px_rgba(0,0,0,0.34))] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                  isActive ? "scale-[1.04]" : ""
                }`
              : `relative z-10 h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                  isActive ? "scale-[1.04]" : ""
                }`
          }
        />
      </div>

      <div className="space-y-2">
        <span className="inline-block rounded-full bg-night/[0.06] px-3 py-1 font-data text-sm leading-none tracking-[0.06em] text-[var(--cherry)]">
          {design.flipLabel}
        </span>

        <h2
          className="font-display font-semibold text-night leading-[1.16]"
          style={{ fontSize: "1.45rem" }}
        >
          {design.title}
        </h2>

        <p className="font-data text-xl leading-none tracking-[0.06em] text-night/80 tabular-nums">
          {design.priceLabel}
        </p>

        <p className="font-scribble text-lg leading-[1.25] text-[var(--muted-on-light)]">
          &ldquo;{design.note}&rdquo;
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 pt-1 w-full">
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
          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-display font-semibold text-xs sm:text-sm transition-all duration-200 group-hover:bg-[var(--cherry)] group-hover:text-[var(--buttercream)] group-hover:shadow-[0_4px_0_var(--cherry-deep)] group-focus-within:bg-[var(--cherry)] group-focus-within:text-[var(--buttercream)] group-focus-within:shadow-[0_4px_0_var(--cherry-deep)] hover:-translate-y-0.5 active:translate-y-0.5 active:scale-95 ${
            isActive
              ? "bg-[var(--cherry)] text-[var(--buttercream)] shadow-[0_4px_0_var(--cherry-deep)]"
              : "bg-[var(--buttercream)] text-night shadow-[0_2px_10px_rgba(21,13,24,0.08)]"
          }`}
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
  const [activeCategory, setActiveCategory] = useState<LookbookCategory>("All");
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<LookbookCategory, number> = {
      All: CAKE_LOOKBOOK_DESIGNS.length,
      Birthdays: 0,
      Anniversary: 0,
      "Kids 3D": 0,
      "Photo Cakes": 0,
      "Multi-Tier": 0,
    };
    for (const design of CAKE_LOOKBOOK_DESIGNS) {
      for (const cat of design.categories) {
        counts[cat] = (counts[cat] ?? 0) + 1;
      }
    }
    return counts;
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
        className="relative bg-[var(--night)] text-[var(--buttercream)] pt-22 md:pt-28 pb-10 md:pb-12 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center space-y-3">
          <PipedPageHeadline
            lines={["THE LOOKBOOK"]}
            surface="dark"
            align="center"
            className="max-w-[860px] mx-auto"
          />

          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <p
              className="font-display font-semibold text-[var(--halo)] leading-[1.15]"
              style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)" }}
            >
              100% eggless, custom built.
            </p>

            <div className="flex items-center gap-2 text-[var(--halo)] sm:pl-2">
              <svg
                width="34"
                height="26"
                viewBox="0 0 36 28"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0"
              >
                <path
                  d="M 32 24 C 20 22, 10 15, 6 4"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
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
        <div className="sticky top-[64px] md:top-[72px] z-30 backdrop-blur-md bg-[var(--buttercream)]/95">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3 flex items-center justify-start sm:justify-center">
            <div
              role="tablist"
              aria-label="Filter cake designs by occasion"
              className="no-scrollbar flex items-center gap-2.5 sm:gap-4 overflow-x-auto pb-1 sm:pb-0"
            >
              {LOOKBOOK_CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                const count = categoryCounts[category];
                return (
                  <React.Fragment key={category}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        playPop();
                        setActiveCategory(category);
                        setActiveCardId(null);
                      }}
                      className={`relative shrink-0 px-2 py-2 font-data text-lg sm:text-xl leading-none tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "text-night"
                          : "text-night/58 hover:text-night"
                      }`}
                    >
                      <span>{LOOKBOOK_TAB_LABELS[category]}</span>
                      <span className="ml-1 text-sm text-night/45">
                        ({count})
                      </span>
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

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {visibleDesigns.map((design, idx) => (
              <LookbookCard
                key={design.id}
                design={design}
                index={idx}
                prefersReduced={Boolean(prefersReduced)}
                whatsAppHref={buildWhatsAppOrder(design)}
                isActive={activeCardId === design.id}
                onActivate={() =>
                  setActiveCardId((prev) =>
                    prev === design.id ? null : design.id
                  )
                }
              />
            ))}
          </div>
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
