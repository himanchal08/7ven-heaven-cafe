import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Staircase } from "@/components/home/Staircase";
import { SevenWonders } from "@/components/home/SevenWonders";
import { Manifesto } from "@/components/home/Manifesto";
import { CakeBuilder } from "@/components/home/CakeBuilder";
import { ReceiptWall } from "@/components/home/ReceiptWall";
import { FindHeaven } from "@/components/home/FindHeaven";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        {/* Floor G · "HEAVEN IS one floor DOWNSTAIRS." Hero */}
        <Hero />

        {/* Liquid Icing Drip: Night -> Buttercream */}
        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Floors 07 -> 01 · Pinned 7-Step Staircase Descent */}
        <Staircase />

        {/* Liquid Icing Drip: Buttercream -> Night */}
        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
        />

        {/* Floor 06 · The 7 Wonders (Pinned Horizontal Gallery with 7 Real Cutouts) */}
        <SevenWonders />

        {/* Floor 05 · Midnight Manifesto (Scroll-Scrubbed Words + SlotWord) */}
        <Manifesto />

        {/* Liquid Icing Drip: Night -> Buttercream */}
        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Floor 03 · Interactive Layered Build-a-Cake Studio */}
        <CakeBuilder />

        {/* Liquid Icing Drip: Buttercream -> Night */}
        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
        />

        {/* Floor 02 · The Receipt Wall (Draggable Reviews + Real Craft Triptych) */}
        <ReceiptWall />

        {/* Liquid Icing Drip: Night -> Buttercream */}
        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Floor 01 · How to Find Heaven (Scroll-Drawn Map + 5 Real Café Photos) */}
        <FindHeaven />

        {/* Good to Know FAQ */}
        <section
          id="faq"
          data-floor="01"
          data-floor-label="GOOD TO KNOW"
          aria-label="Frequently asked questions"
          className="relative bg-[var(--buttercream)] text-[var(--night)] py-16 md:py-24 border-t border-[var(--line-light)]"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 text-center lg:text-left">
              <span className="inline-block font-led text-[11px] tracking-[0.18em] text-[var(--cherry)]">
                COUNTER ANSWERS
              </span>
              <h2
                className="font-shout text-[var(--night)]"
                style={{ fontSize: "clamp(2.4rem, 4.4vw, 3.8rem)" }}
              >
                GOOD TO{" "}
                <span className="font-whisper text-[var(--cherry)]">know.</span>
              </h2>
              <p className="text-base text-[var(--muted-on-light)] leading-relaxed">
                Quick answers on 100% eggless baking, midnight birthday rescues,
                and exact-weight Jhansi cake orders.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={siteConfig.faqs} />
            </div>
          </div>
        </section>
      </main>

      {/* Floor B1 · Footer with Stack-a-Cake Arcade Game */}
      <Footer showGame />
    </div>
  );
}
