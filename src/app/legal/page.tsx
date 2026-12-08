import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalTabs } from "@/components/LegalTabs";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
  description:
    "Plain-English DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe, Civil Lines.",
  alternates: { canonical: "/legal" },
  openGraph: {
    type: "website",
    url: "/legal",
    title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
    description:
      "Plain-English DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe, Civil Lines.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
    description:
      "Plain-English DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe, Civil Lines.",
    images: ["/assets/og-image.png"],
  },
};

export default function LegalPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        {/* Floor L0 Calm Hero */}
        <section
          data-floor="L0"
          data-floor-label="FINE PRINT"
          aria-label="Legal hero"
          className="bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-16 md:pb-20"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-5 text-center md:text-left">
            <span className="inline-block font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
              FLOOR L0 · LAST UPDATED DECEMBER 2026
            </span>
            <h1
              className="font-shout candle-glow-text"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
            >
              THE FINE PRINT,{" "}
              <span className="font-whisper text-[var(--halo)]">
                kept plain.
              </span>
            </h1>
            <p className="mx-auto md:mx-0 text-base sm:text-lg text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
              Clear policies on privacy, custom cake bookings, exact weight
              transparency, and food allergens.
            </p>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Sticky Section Tabs */}
        <LegalTabs />

        {/* Policy Cards */}
        <section
          aria-label="Policies"
          className="bg-[var(--buttercream)] text-[var(--night)] py-14 md:py-20"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
            <article
              id="privacy"
              className="rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-6 sm:p-10 space-y-5 scroll-mt-36"
            >
              <div className="border-b border-[var(--line-light)] pb-4 text-center sm:text-left">
                <span className="font-led text-[10px] tracking-[0.18em] text-[var(--cherry)]">
                  SECTION 01 · INDIA DPDP ACT
                </span>
                <h2 className="font-shout text-3xl text-[var(--night)] mt-1">
                  PRIVACY POLICY
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[var(--night)] leading-relaxed">
                <strong>7ven Heaven Cafe</strong> ({siteConfig.address.full})
                respects your privacy in line with India&apos;s Digital Personal
                Data Protection (DPDP) Act.
              </p>

              <ul className="space-y-3.5 text-sm sm:text-base text-[var(--muted-on-light)] leading-relaxed">
                <li>
                  <strong className="text-[var(--night)]">
                    What we collect:
                  </strong>{" "}
                  Only the details you voluntarily enter in our cake studio or
                  catering forms: your name, phone/WhatsApp number, event date,
                  and order notes.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    How we use it:
                  </strong>{" "}
                  Strictly to confirm cake availability, share design
                  previews/pricing, and coordinate pickup or delivery in Jhansi.
                  We never sell, rent, or trade customer numbers.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Local storage:
                  </strong>{" "}
                  Used minimally to remember your theme, sound preference,
                  preloader state, and Stack-a-Cake high score.
                </li>
                <li>
                  <strong className="text-[var(--night)]">Data deletion:</strong>{" "}
                  Message us on WhatsApp at{" "}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-bold text-[var(--cherry)] underline"
                  >
                    {siteConfig.contact.phoneInternational}
                  </a>
                  .
                </li>
              </ul>
            </article>

            <article
              id="terms"
              className="rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-6 sm:p-10 space-y-5 scroll-mt-36"
            >
              <div className="border-b border-[var(--line-light)] pb-4 text-center sm:text-left">
                <span className="font-led text-[10px] tracking-[0.18em] text-[var(--cherry)]">
                  SECTION 02 · BOOKINGS &amp; BILLING
                </span>
                <h2 className="font-shout text-3xl text-[var(--night)] mt-1">
                  ORDERS, EXACT WEIGHT &amp; REFUNDS
                </h2>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-[var(--muted-on-light)] leading-relaxed">
                <li>
                  <strong className="text-[var(--night)]">
                    Inquiry vs. Confirmed Order:
                  </strong>{" "}
                  Submitting a form opens a WhatsApp conversation. An order is
                  confirmed once our Civil Lines desk acknowledges the flavour,
                  exact weight, final INR price, and pickup/delivery slot.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Exact Weight Transparency:
                  </strong>{" "}
                  Every whole cake is sold by stated weight (`500g`, `1 kg`,
                  `1.5 kg`, or multi-tier specification) with a clear printed or
                  WhatsApp digital bill.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Advance Payment:
                  </strong>{" "}
                  Sculpted 3D fondant, photo, and multi-tier cakes require a 50%
                  advance via UPI or at the counter once approved.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Cancellations:
                  </strong>{" "}
                  24+ hours prior → full refund or free reschedule. Under 24
                  hours → once baking or custom crafting begins, advances cannot
                  be refunded, though we gladly adjust same-day pickup times.
                </li>
              </ul>
            </article>

            <article
              id="allergens"
              className="rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-6 sm:p-10 space-y-5 scroll-mt-36"
            >
              <div className="border-b border-[var(--line-light)] pb-4 text-center sm:text-left">
                <span className="font-led text-[10px] tracking-[0.18em] text-[var(--cherry)]">
                  SECTION 03 · 100% EGGLESS KITCHEN
                </span>
                <h2 className="font-shout text-3xl text-[var(--night)] mt-1">
                  ALLERGEN &amp; FOOD SAFETY NOTICE
                </h2>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-[var(--muted-on-light)] leading-relaxed">
                <li>
                  <strong className="text-[var(--night)]">
                    100% Eggless:
                  </strong>{" "}
                  All celebration cakes, pastries, and brownies are crafted 100%
                  eggless and vegetarian.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Common Allergens:
                  </strong>{" "}
                  Regularly contain wheat (gluten), dairy (milk, butter, cream,
                  paneer, cheese), and soy (chocolate emulsifiers).
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    Nut Cross-Contact Warning:
                  </strong>{" "}
                  Our kitchen actively handles almonds, walnuts, cashews,
                  hazelnuts, pistachios, and peanuts.
                </li>
                <li>
                  <strong className="text-[var(--night)]">
                    FSSAI Registration:
                  </strong>{" "}
                  <span className="font-led text-xs text-[var(--night)]">
                    7ven Heaven Cafe, Civil Lines, Jhansi · FSSAI Lic. No.{" "}
                    {siteConfig.fssaiPlaceholder}
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
