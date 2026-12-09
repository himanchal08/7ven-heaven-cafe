"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { assets } from "@/config/assets";
import { IcingButton } from "@/components/ui/IcingButton";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { playPop } from "@/lib/motion/sound";

export const CATERING_SPREADS = [
  {
    num: "01",
    title: "HOUSE PARTY BOX",
    price: "₹2,499",
    label: "House Party Box (₹2,499)",
    meta: "SERVES 15-25 · 100% EGGLESS · SWEET & SAVOURY",
    photo: assets.photos.boxingCake,
    desc: "1 kg Exotic Cake, 12 Warm Brownie Bites, 12 Veg Cheese Grilled Sandwich Halves, birthday candles, and a ready-to-serve counter pack.",
    occasion: "House Gathering",
    guests: "15-30",
  },
  {
    num: "02",
    title: "BIRTHDAY SPREAD",
    price: "₹5,499",
    label: "Birthday Spread (₹5,499)",
    meta: "SERVES 30-60 · CUSTOM CENTERPIECE · 7 WONDERS",
    photo: assets.photos.counterDisplay,
    desc: "2 kg Custom Theme or Edible Photo Cake, 24 Assorted Mini Pastries & Cupcakes, 24 Crispy Mini Burgers, custom topper, and return treat boxes.",
    occasion: "Birthday",
    guests: "30-60",
  },
  {
    num: "03",
    title: "WEDDINGS & GIFTING",
    price: "CUSTOM",
    label: "Weddings & Gifting (CUSTOM)",
    meta: "60-300+ GUESTS · BESPOKE MENU · VENUE DELIVERY",
    photo: assets.photos.interiorWide,
    desc: "2-tier or 3-tier sculptural celebration cake, curated dessert & ice cream counter, ribbon-tied festive gift hampers, and scheduled Jhansi venue delivery.",
    occasion: "Wedding & Sangeet",
    guests: "120+",
  },
] as const;

const PIPING_STEPS = [
  { num: "01", label: "SHARE DATE" },
  { num: "02", label: "TASTE & LOCK" },
  { num: "03", label: "BOXED ON CUE" },
] as const;

export function CateringShowcase() {
  const handleSelectPackage = (spread: (typeof CATERING_SPREADS)[number]) => {
    playPop();
    window.dispatchEvent(
      new CustomEvent("7h:select-catering", {
        detail: {
          spread: spread.label,
          occasion: spread.occasion,
          guests: spread.guests,
        },
      })
    );
    scrollToTarget("#catering-form", -72);
  };

  return (
    <div className="bg-[var(--night)] text-[var(--buttercream)]">
      <section
        data-floor="01"
        data-floor-label="BIG DAYS"
        aria-label="Catering hero"
        className="relative bg-[var(--night)] pt-22 md:pt-28 pb-8 md:pb-12"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-4 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-start gap-2 sm:gap-5">
            <PipedPageHeadline
              lines={["BIG DAYS"]}
              srText="BIG DAYS sweetened."
              surface="dark"
              align="center"
              className="max-w-[540px] mx-auto lg:mx-0 shrink-0"
            />
            <span
              className="font-display accent-word leading-[1.04]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.1rem)" }}
            >
              sweetened.
            </span>
          </div>

          <div className="space-y-1.5 max-w-2xl mx-auto lg:mx-0">
            <p className="text-lead text-[var(--buttercream)]/92 mx-auto lg:mx-0">
              From intimate living rooms to the grand sangeet.
            </p>
            <p className="text-base text-prose-dark">
              100% eggless custom spreads from our Civil Lines B1 kitchen.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Event catering spreads"
        className="bg-[var(--night)] py-4 sm:py-6"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {CATERING_SPREADS.map((panel) => (
            <article
              key={panel.num}
              className="group flex flex-col justify-between gap-6 rounded-3xl bg-[var(--night-deep)]/65 hover:bg-[var(--night-deep)]/85 transition-colors duration-300 p-6 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-left">
                  <span className="font-data text-4xl sm:text-5xl leading-none text-[var(--halo)]">
                    {panel.num}
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl sm:text-2xl leading-[1.16] text-[var(--buttercream)]">
                      {panel.title}{" "}
                      <span className="font-data text-2xl text-[var(--halo)]">
                        ({panel.price})
                      </span>
                    </h2>
                    <p className="font-data text-base leading-snug tracking-[0.06em] text-[var(--muted-on-dark)]">
                      {panel.meta}
                    </p>
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--night)]">
                  <img
                    src={panel.photo.src}
                    alt={panel.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <p className="text-sm sm:text-[15px] text-prose-dark leading-[1.72] text-center lg:text-left">
                  {panel.desc}
                </p>
              </div>

              <div className="pt-1 text-center lg:text-left">
                <button
                  type="button"
                  onClick={() => handleSelectPackage(panel)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--buttercream)]/10 hover:bg-[var(--cherry)] px-5 py-2.5 font-display text-xs sm:text-sm text-[var(--buttercream)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Select this spread</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-label="Event booking steps"
        className="bg-[var(--night)] pt-8 pb-10 md:pt-10 md:pb-12"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-3">
            {PIPING_STEPS.map((step, idx) => (
              <React.Fragment key={step.num}>
                <div className="inline-flex items-center gap-2 font-data text-xl sm:text-2xl leading-none tracking-[0.06em]">
                  <span className="text-[var(--halo)]">{step.num}</span>
                  <span className="text-[var(--buttercream)]/92">
                    {step.label}
                  </span>
                </div>
                {idx < PIPING_STEPS.length - 1 && (
                  <svg
                    width="34"
                    height="14"
                    viewBox="0 0 34 14"
                    fill="none"
                    aria-hidden="true"
                    className="hidden sm:block text-[var(--halo)] shrink-0"
                  >
                    <path
                      d="M 2 7 C 11 5, 20 9, 30 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 25 3 L 31 7 L 25 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </React.Fragment>
            ))}
          </div>

          <IcingButton
            type="button"
            onClick={() => scrollToTarget("#catering-form", -72)}
            variant="cherry"
            className="px-6 py-3 text-sm whitespace-nowrap"
          >
            <span>Plan your event</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </IcingButton>
        </div>
      </section>
    </div>
  );
}
