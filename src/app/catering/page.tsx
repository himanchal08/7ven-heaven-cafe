import React from "react";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CateringInquiryForm } from "@/components/CateringInquiryForm";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
  description:
    "Custom multi-tier eggless cakes, brownie boxes & party trays for birthdays, weddings & college fests in Jhansi. Book with 7ven Heaven Cafe.",
  alternates: { canonical: "/catering" },
  openGraph: {
    type: "website",
    url: "/catering",
    title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
    description:
      "Custom multi-tier eggless cakes, brownie boxes & party trays for birthdays, weddings & college fests in Jhansi. Book with 7ven Heaven Cafe.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
    description:
      "Custom multi-tier eggless cakes, brownie boxes & party trays for birthdays, weddings & college fests in Jhansi. Book with 7ven Heaven Cafe.",
    images: ["/assets/og-image.png"],
  },
};

const BOOKING_STEPS = [
  {
    num: "01",
    title: "Share your date & guest count",
    desc: "Fill in the 60-second form below or ping our Civil Lines desk on WhatsApp.",
  },
  {
    num: "02",
    title: "Lock flavours & exact weight",
    desc: "Drop by B1 for a quick tasting or approve design references digitally.",
  },
  {
    num: "03",
    title: "Freshly baked & ready on cue",
    desc: "Packed chilled in sturdy transit boxes for pickup or venue delivery in Jhansi.",
  },
] as const;

const PKG_PHOTOS = [
  assets.photos.counterDisplay.src,
  assets.photos.pipingInscription.src,
  assets.photos.boxingCake.src,
] as const;

export default function CateringPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        {/* Floor E2 Hero */}
        <section
          data-floor="E2"
          data-floor-label="BIG DAYS"
          aria-label="Catering hero"
          className="relative bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-16 md:pb-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-7 text-center md:text-left">
            <span className="inline-block font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
              FLOOR E2 · BIRTHDAYS · ENGAGEMENTS · COLLEGE &amp; OFFICE EVENTS
            </span>

            <h1
              className="font-shout candle-glow-text text-[var(--buttercream)] max-w-5xl mx-auto md:mx-0"
              style={{ fontSize: "clamp(3rem, 8.2vw, 7.2rem)" }}
            >
              DESSERT TABLES JHANSI{" "}
              <span className="font-whisper text-[var(--halo)]">
                talks about.
              </span>
            </h1>

            <p className="mx-auto md:mx-0 text-base sm:text-lg text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
              From multi-tier anniversary cakes to 150 individually boxed
              brownies and sandwiches for college fests, freshly prepared at our
              Civil Lines kitchen and packed on schedule.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <IcingButton
                href="#catering-form"
                variant="cherry"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4" />
              </IcingButton>
              <IcingButton
                href={siteConfig.contact.phoneHref}
                external
                variant="ghost-dark"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </IcingButton>
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Editorial Tall Package Panels */}
        <section
          aria-label="Event packages"
          className="bg-[var(--buttercream)] text-[var(--night)] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-12">
            <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left justify-between gap-4 border-b border-[var(--line-light)] pb-6">
              <div>
                <span className="font-led text-[11px] tracking-[0.18em] text-[var(--cherry)]">
                  100% EGGLESS CELEBRATION SPREADS
                </span>
                <h2
                  className="font-shout text-[var(--night)] mt-1"
                  style={{ fontSize: "clamp(2.4rem, 5vw, 4.4rem)" }}
                >
                  READY-TO-BOOK PACKAGES
                </h2>
              </div>
              <p className="max-w-sm mx-auto md:mx-0 text-sm text-[var(--muted-on-light)]">
                Pick a starting spread below or mix-and-match cakes, brownies,
                and savoury trays for your Jhansi gathering.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {siteConfig.cateringPackages.map((pkg, idx) => (
                <article
                  key={pkg.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] shadow-lg shadow-[var(--night)]/5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--night)]">
                      <img
                        src={PKG_PHOTOS[idx] ?? pkg.image}
                        alt={pkg.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <span className="absolute top-3 left-3 rounded bg-[var(--night)]/90 px-2.5 py-1 font-led text-[10px] tracking-[0.14em] text-[var(--halo)]">
                        {pkg.guests}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-scribble text-xl text-[var(--cherry)]">
                          ★ {pkg.badge}
                        </span>
                        <span className="font-led text-sm text-[var(--night)] bg-[var(--buttercream)] border border-[var(--line-light)] rounded-full px-3 py-1">
                          {pkg.startingPrice}
                        </span>
                      </div>

                      <h3 className="font-shout text-3xl text-[var(--night)] text-center sm:text-left">
                        {pkg.name}
                      </h3>

                      <ul className="space-y-2.5 pt-2 border-t border-[var(--line-light)]">
                        {pkg.includes.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2.5 text-sm text-[var(--muted-on-light)]"
                          >
                            <Check
                              className="w-4 h-4 text-[var(--cherry)] shrink-0 mt-0.5"
                              strokeWidth={2.5}
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <IcingButton
                      href="#catering-form"
                      variant="ghost-light"
                      className="w-full py-3 text-xs sm:text-sm"
                    >
                      <span>Inquire about this spread</span>
                      <ArrowRight className="w-4 h-4" />
                    </IcingButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
        />

        {/* 3-Step Process */}
        <section
          aria-label="How event booking works"
          className="bg-after-hours text-[var(--buttercream)] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-10">
            <div className="space-y-2 text-center md:text-left">
              <span className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
                THREE SIMPLE STEPS
              </span>
              <h2
                className="font-shout candle-glow-text"
                style={{ fontSize: "clamp(2.2rem, 4.6vw, 4rem)" }}
              >
                HOW EVENT BOOKING WORKS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BOOKING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)]/85 p-7 space-y-3 text-center md:text-left"
                >
                  <span className="font-led text-xs tracking-[0.16em] text-[var(--halo)]">
                    STEP {step.num}
                  </span>
                  <h3 className="font-shout text-2xl text-[var(--buttercream)]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Event Inquiry Form */}
        <section
          id="catering-form"
          aria-label="Catering inquiry form"
          className="bg-[var(--buttercream)] text-[var(--night)] py-20 md:py-28 scroll-mt-20"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
            <div className="text-center space-y-3">
              <span className="font-led text-[11px] tracking-[0.18em] text-[var(--cherry)]">
                EVENT DESK · CIVIL LINES, JHANSI
              </span>
              <h2
                className="font-shout text-[var(--night)]"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
              >
                TELL US ABOUT YOUR{" "}
                <span className="font-whisper text-[var(--cherry)]">
                  event.
                </span>
              </h2>
              <p className="text-base text-[var(--muted-on-light)] max-w-xl mx-auto">
                We reply within a few hours during store timings with menu
                options and clear per-box pricing.
              </p>
            </div>

            <CateringInquiryForm />
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
