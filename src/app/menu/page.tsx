import React from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuCatalog } from "@/components/MenuCatalog";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "30+ eggless classic & exotic cakes, brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Jhansi.",
  alternates: { canonical: "/menu" },
  openGraph: {
    type: "website",
    url: "/menu",
    title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "30+ eggless classic & exotic cakes, brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Jhansi.",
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
    title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "30+ eggless classic & exotic cakes, brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Jhansi.",
    images: ["/assets/og-image.png"],
  },
};

export default function MenuPage() {
  return (
    <div className="surface-light flex min-h-screen flex-col bg-[var(--buttercream)] text-[#150D18]">
      <Navbar />

      <main className="flex-1">
        <section
          data-floor="04"
          data-floor-label="THE COUNTER"
          aria-label="The Counter Menu Header"
          className="relative bg-[var(--buttercream)] text-[#150D18] pt-24 md:pt-28 pb-6 md:pb-8"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-4">
            <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-3 lg:gap-6 text-center lg:text-left">
              <PipedPageHeadline
                lines={["THE COUNTER"]}
                surface="light"
                align="center"
                className="max-w-[780px] mx-auto lg:mx-0"
              />
              <p
                className="font-display accent-word leading-[1.14] lg:pb-2 shrink-0"
                style={{ fontSize: "clamp(1.75rem, 3.6vw, 3.2rem)" }}
              >
                fresh till
                <br className="hidden lg:inline" /> midnight.
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-2 pt-1 lg:pl-10 text-[#150D18]">
              <svg
                width="30"
                height="24"
                viewBox="0 0 30 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 -mb-2"
              >
                <path
                  d="M27 4 C16 5, 9 11, 7 20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M3.5 16 L7 20.5 L11.5 17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-scribble text-xl sm:text-2xl -rotate-2 text-[#150D18]/85">
                All eggless, always fresh
              </span>
            </div>
          </div>
        </section>

        <MenuCatalog />

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          seed="menu-to-studio-cta"
        />

        <section
          aria-label="Custom cake studio callout"
          className="bg-[#150D18] text-[var(--buttercream)] py-12 md:py-16"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2">
              <span className="font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
                BESPOKE COUNTER ORDERS · CIVIL LINES
              </span>
              <h2 className="font-display text-2xl sm:text-3xl leading-[1.15] text-[var(--buttercream)]">
                Need 1 kg+, a photo cake, or a custom theme?
              </h2>
            </div>

            <IcingButton
              href="/#order-cake"
              variant="cherry"
              className="px-6 py-3.5 text-sm whitespace-nowrap"
            >
              <span>Open Build-a-Cake Studio</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </IcingButton>
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
