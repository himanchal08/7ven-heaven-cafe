"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { assets } from "@/config/assets";
import { IcingButton } from "@/components/ui/IcingButton";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const CATERING_PANELS = [
  {
    num: "01",
    title: "HOUSE PARTY BOX",
    price: "₹2,499",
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
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const frames = root.querySelectorAll<HTMLElement>("[data-cat-frame]");
        frames.forEach((frame) => {
          const img = frame.querySelector<HTMLElement>("[data-cat-img]");

          gsap.fromTo(
            frame,
            { clipPath: "inset(18% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top 92%",
                end: "top 45%",
                scrub: true,
              },
            }
          );

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12 },
              {
                scale: 1.0,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 92%",
                  end: "bottom 35%",
                  scrub: true,
                },
              }
            );
          }
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from("[data-cat-panel]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-cat-grid]",
            start: "top 86%",
            once: true,
          },
        });
      });

      const arrows = root.querySelectorAll<SVGPathElement>("[data-piping-arrow]");
      arrows.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (arrows.length > 0) {
        gsap.to(arrows, {
          strokeDashoffset: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-piping-strip]",
            start: "top 88%",
            once: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSelectPackage = (occasion: string, guests: string) => {
    playPop();
    window.dispatchEvent(
      new CustomEvent("7h:select-catering", { detail: { occasion, guests } })
    );
    scrollToTarget("#catering-form", -72);
  };

  return (
    <div ref={rootRef} className="bg-[var(--night)] text-[var(--buttercream)]">
      <section
        data-floor="02"
        data-floor-label="BIG DAYS"
        aria-label="Catering hero"
        className="relative bg-after-hours pt-28 md:pt-32 pb-12 md:pb-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5 text-center lg:text-left">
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
              style={{ fontSize: "clamp(2.3rem, 5.4vw, 4.4rem)" }}
            >
              sweetened.
            </span>
          </div>

          <div className="space-y-2 max-w-2xl mx-auto lg:mx-0">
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
        className="border-y border-[var(--line-dark)] bg-[var(--night)]"
      >
        <div
          data-cat-grid
          className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line-dark)]"
        >
          {CATERING_PANELS.map((panel) => (
            <article
              key={panel.num}
              data-cat-panel
              className="flex flex-col justify-between gap-6 px-5 sm:px-8 lg:px-9 py-10 lg:py-12"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-center lg:justify-start gap-3.5 text-center lg:text-left">
                  <span className="font-data text-4xl sm:text-5xl leading-none text-[var(--halo)] shrink-0">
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

                <div
                  data-cat-frame
                  className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--line-dark)] bg-[var(--night-deep)]"
                >
                  <img
                    data-cat-img
                    src={panel.photo.src}
                    alt={panel.title}
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>

                <p className="text-sm sm:text-[15px] text-prose-dark leading-[1.72] text-center lg:text-left">
                  {panel.desc}
                </p>
              </div>

              <div className="pt-2 text-center lg:text-left">
                <button
                  type="button"
                  onClick={() => handleSelectPackage(panel.occasion, panel.guests)}
                  className="link-icing group inline-flex items-center gap-2 text-sm text-[var(--buttercream)] cursor-pointer"
                >
                  <span>Select this spread</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        data-piping-strip
        aria-label="Event booking steps"
        className="border-b border-[var(--line-dark)] bg-[var(--night-deep)]/65 py-8 md:py-10"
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
                      data-piping-arrow
                      d="M 2 7 C 11 5, 20 9, 30 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      data-piping-arrow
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
