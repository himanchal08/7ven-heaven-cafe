import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CateringShowcase } from "@/components/catering/CateringShowcase";
import { CateringInquiryForm } from "@/components/CateringInquiryForm";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
  description:
    "Custom eggless multi-tier cakes, brownie boxes & party trays for birthdays, weddings & fests in Jhansi.",
  alternates: { canonical: "/catering" },
  openGraph: {
    type: "website",
    url: "/catering",
    title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
    description:
      "Custom eggless multi-tier cakes, brownie boxes & party trays for birthdays, weddings & fests in Jhansi.",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Catering & Bulk Cakes | 7ven Heaven Cafe, Jhansi",
    description:
      "Custom eggless multi-tier cakes, brownie boxes & party trays for birthdays, weddings & fests in Jhansi.",
    images: ["/assets/og-image.png"],
  },
};

export default function CateringPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        <CateringShowcase />

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
          seed="catering-showcase-to-form"
        />

        <section
          id="catering-form"
          aria-label="Catering inquiry form"
          className="surface-light bg-[var(--buttercream)] text-[#150D18] py-20 md:py-28 scroll-mt-16"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
            <div className="text-center md:text-left space-y-3">
              <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--cherry)]">
                EVENT DESK · CIVIL LINES, JHANSI
              </span>
              <h2
                className="font-display text-[#150D18] leading-[1.08]"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
              >
                TELL US ABOUT YOUR <span className="accent-word">event.</span>
              </h2>
              <p className="text-base text-prose-light max-w-xl mx-auto md:mx-0 leading-[1.74]">
                Share your date, guest count, and preferences below. We reply on
                WhatsApp during store hours with clear per-box pricing.
              </p>
            </div>

            <CateringInquiryForm />
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          seed="catering-form-to-footer"
        />
      </main>

      <Footer showGame={false} />
    </div>
  );
}
