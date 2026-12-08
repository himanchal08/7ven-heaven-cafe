import React from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuCatalog } from "@/components/MenuCatalog";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Explore 30+ eggless classic & exotic cakes (500g/1kg), brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Civil Lines, Jhansi.",
  alternates: { canonical: "/menu" },
  openGraph: {
    type: "website",
    url: "/menu",
    title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Explore 30+ eggless classic & exotic cakes (500g/1kg), brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Civil Lines, Jhansi.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Menu & INR Prices | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Explore 30+ eggless classic & exotic cakes (500g/1kg), brownies, ice cream, pizzas & shakes in INR at 7ven Heaven Cafe, Civil Lines, Jhansi.",
    images: ["/assets/og-image.png"],
  },
};

export default function MenuPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        {/* Floor C1 Editorial Velvet Hero */}
        <section
          data-floor="C1"
          data-floor-label="THE COUNTER"
          aria-label="The Counter Menu Hero"
          className="relative bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-16 md:pb-20"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-6 text-center md:text-left">
            <span className="inline-block font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
              FLOOR C1 · 100% EGGLESS CAKES · CAFÉ BITES · ICE CREAM
            </span>
            <h1
              className="font-shout candle-glow-text text-[var(--buttercream)]"
              style={{ fontSize: "clamp(3rem, 8.5vw, 7.6rem)" }}
            >
              THE{" "}
              <span className="font-whisper text-[var(--halo)]">midnight</span>{" "}
              COUNTER.
            </h1>
            <p className="mx-auto md:mx-0 text-base sm:text-lg text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
              Classic and exotic cakes in exact 500g, 1 kg, or custom
              celebration weights, plus warm brownies, scoops, pizzas, and
              shakes. Hover any item on desktop to preview. All prices in INR.
            </p>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Editorial Price Board */}
        <MenuCatalog />

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
        />

        {/* Custom Quote Band */}
        <section
          aria-label="Custom cake quote"
          className="bg-after-hours text-[var(--buttercream)] py-20 md:py-28"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
            <span className="font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
              BESPOKE COUNTER ORDERS · CIVIL LINES
            </span>
            <h2
              className="font-shout candle-glow-text"
              style={{ fontSize: "clamp(2.4rem, 5.2vw, 4.4rem)" }}
            >
              NEED A PHOTO CAKE OR{" "}
              <span className="font-whisper text-[var(--halo)]">2-tier</span>{" "}
              DESIGN?
            </h2>
            <p className="text-base sm:text-lg text-[var(--muted-on-dark)] max-w-xl mx-auto leading-relaxed">
              Prices above are counter estimates for standard finishes. Build
              your custom cake or send a reference photo on WhatsApp.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <IcingButton
                href="/#order-cake"
                variant="cherry"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Open Build-a-Cake Studio</span>
                <ArrowRight className="w-4 h-4" />
              </IcingButton>
              <IcingButton
                href={siteConfig.contact.whatsappPrefill(
                  "Hi 7ven Heaven Cafe! I'd like a quote for a custom weight or theme cake."
                )}
                external
                variant="ghost-dark"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                <span>Chat on WhatsApp</span>
              </IcingButton>
            </div>
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
