import React from "react";
import { siteConfig } from "@/config/siteConfig";
import { buildFaqJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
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
      <JsonLd id="website-jsonld" data={buildWebsiteJsonLd()} />
      <JsonLd id="home-faq-jsonld" data={buildFaqJsonLd(siteConfig.faqs)} />
      <Navbar />

      <main className="flex-1">
        <Hero />

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
          roleMode="hero-to-stairs"
          seed="home-hero-to-staircase"
        />

        <Staircase />

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          roleMode="stairs-to-wonders"
          seed="home-staircase-to-wonders"
        />

        <SevenWonders />

        <Manifesto />

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
          seed="home-manifesto-to-builder"
        />

        <CakeBuilder />

        <ReceiptWall />

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          seed="home-receipts-to-visit"
        />

        <FindHeaven />

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
          seed="home-visit-to-faq"
        />

        <section
          id="faq"
          data-floor="01"
          data-floor-label="GOOD TO KNOW"
          aria-label="Frequently asked questions"
          className="surface-light relative bg-[var(--buttercream)] text-[var(--night)] py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 text-center lg:text-left">
              <span className="inline-block font-data text-lg leading-none tracking-[0.08em] text-[var(--cherry)]">
                COUNTER ANSWERS
              </span>
              <h2
                className="font-display text-[var(--night)] leading-[1.08]"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
              >
                GOOD TO <span className="accent-word">know.</span>
              </h2>
              <p className="text-base text-prose-light leading-[1.74]">
                Quick answers on 100% eggless baking, midnight birthday rescues,
                and exact-weight Jhansi cake orders.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={siteConfig.faqs} />
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          seed="home-faq-to-footer"
        />
      </main>

      <Footer showGame />
    </div>
  );
}
