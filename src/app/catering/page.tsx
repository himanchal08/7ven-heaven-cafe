import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CateringShowcase } from "@/components/catering/CateringShowcase";
import { CateringInquiryForm } from "@/components/CateringInquiryForm";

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

        <section
          id="catering-form"
          aria-label="Catering inquiry form"
          className="bg-[var(--buttercream)] text-[#150D18] py-20 md:py-28 scroll-mt-16"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8">
            <div className="text-center md:text-left space-y-3">
              <span className="font-data text-[11px] tracking-[0.18em] text-[var(--cherry)]">
                EVENT DESK · CIVIL LINES, JHANSI
              </span>
              <h2
                className="font-shout text-[#150D18]"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.4rem)" }}
              >
                TELL US ABOUT YOUR{" "}
                <span className="font-whisper text-[var(--cherry)]">
                  event.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted-on-light)] max-w-xl mx-auto md:mx-0">
                Share your date, guest count, and preferences below. We reply on
                WhatsApp during store hours with clear per-box pricing.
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
