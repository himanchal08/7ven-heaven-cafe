import React from "react";
import type { Metadata } from "next";
import { Clock, CreditCard, Coffee, PackageCheck } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FindHeaven } from "@/components/home/FindHeaven";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Shivpuri Road, Civil Lines, Jhansi. Open daily 10 AM–12 AM. Easy pickup.",
  alternates: { canonical: "/visit" },
  openGraph: {
    type: "website",
    url: "/visit",
    title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Shivpuri Road, Civil Lines, Jhansi. Open daily 10 AM–12 AM. Easy pickup.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Shivpuri Road, Civil Lines, Jhansi. Open daily 10 AM–12 AM. Easy pickup.",
    images: ["/assets/og-image.png"],
  },
};

const WALK_IN_AMENITIES = [
  {
    title: "100% Eggless Cakes",
    body: "Every sponge, brownie, and pastry on display is purely vegetarian.",
    icon: "eggless",
  },
  {
    title: "Cozy B1 Booths",
    body: "Air-conditioned semi-basement seating built for friends, dates, and families.",
    icon: "coffee",
  },
  {
    title: "2-Minute Counter Pickup",
    body: "Pre-ordered cakes are chilled, weighed, and boxed ready at the desk.",
    icon: "pickup",
  },
  {
    title: "Easy Payments",
    body: "UPI (GPay / PhonePe / Paytm), debit/credit cards, and cash accepted.",
    icon: "pay",
  },
] as const;

const BEST_TIMES = [
  {
    window: "10:00 AM – 2:00 PM",
    title: "Calm Café Hours",
    desc: "Unhurried cold coffee, grilled sandwiches, and freshly stocked morning pastry trays.",
  },
  {
    window: "5:00 PM – 9:30 PM",
    title: "Peak Hangout Buzz",
    desc: "Busy Civil Lines evening crowd for pizzas, thick shakes, warm brownies, and family pickups.",
  },
  {
    window: "9:30 PM – 12:00 AM",
    title: "Midnight Rescue Window",
    desc: "Ideal for surprise birthday pickups. WhatsApp us by 8:30 PM to lock your exotic flavour.",
  },
] as const;

export default function VisitPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        {/* Floor M1 Hero */}
        <section
          data-floor="M1"
          data-floor-label="FIND HEAVEN"
          aria-label="Visit hero"
          className="relative bg-after-hours text-[var(--buttercream)] pt-28 md:pt-36 pb-16 md:pb-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <span className="inline-block font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
                FLOOR M1 · CIVIL LINES · SHIVPURI ROAD · EST. 2018
              </span>
              <h1
                className="font-shout candle-glow-text"
                style={{ fontSize: "clamp(3rem, 8.2vw, 7.2rem)" }}
              >
                DROP IN FOR A{" "}
                <span className="font-whisper text-[var(--halo)]">slice.</span>
              </h1>
              <p className="mx-auto lg:mx-0 text-base sm:text-lg text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
                Grab a quiet semi-basement booth for warm brownies and cold
                coffee, pick up a fresh birthday cake on your way home, or swing
                by late for midnight cravings.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--halo)]/30 shadow-2xl aspect-[16/10]">
                <img
                  src={assets.photos.storefrontStreet.src}
                  alt={assets.photos.storefrontStreet.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--night)"
          bottomColor="var(--buttercream)"
        />

        {/* Illustrated Landmark Map + 5 Real Café Photos + Weekly Hours */}
        <FindHeaven />

        {/* Live Google Map + Amenities */}
        <section
          aria-label="Live map and amenities"
          className="bg-[var(--buttercream)] text-[var(--night)] pb-20 md:pb-28 border-t border-[var(--line-light)] pt-16"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-16">
            {/* Real Interactive Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] shadow-lg">
              <div className="flex flex-wrap items-center justify-center sm:justify-between text-center sm:text-left gap-2 bg-[var(--night)] px-5 py-3.5 text-[var(--buttercream)]">
                <span className="font-led text-[11px] tracking-[0.14em] text-[var(--halo)]">
                  GOOGLE MAPS · OPP. PRAMOD PETROL PUMP, SHIVPURI ROAD
                </span>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-led text-[11px] underline text-[var(--buttercream)] hover:text-[var(--halo)]"
                >
                  OPEN FULL DIRECTIONS ↗
                </a>
              </div>
              <iframe
                title="7ven Heaven Cafe Civil Lines Jhansi Location Map"
                src={siteConfig.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[360px] md:h-[420px] border-0"
              />
            </div>

            {/* Walk-in Amenities */}
            <div className="space-y-8">
              <h2
                className="font-shout text-[var(--night)] text-center sm:text-left"
                style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)" }}
              >
                GOOD TO KNOW BEFORE YOU WALK IN
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WALK_IN_AMENITIES.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col items-center text-center sm:items-start sm:text-left rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-6 space-y-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--night)] text-[var(--halo)]">
                      {item.icon === "eggless" && (
                        <img
                          src="/assets/svgs/icon-eggless-veg.svg"
                          alt="Eggless Veg"
                          className="w-5 h-5"
                        />
                      )}
                      {item.icon === "coffee" && <Coffee className="w-5 h-5" />}
                      {item.icon === "pickup" && (
                        <PackageCheck className="w-5 h-5" />
                      )}
                      {item.icon === "pay" && (
                        <CreditCard className="w-5 h-5" />
                      )}
                    </div>
                    <h3 className="font-shout text-xl text-[var(--night)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-on-light)] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
        />

        {/* Best Times to Visit */}
        <section
          aria-label="Best times to visit"
          className="bg-after-hours text-[var(--buttercream)] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-10">
            <div className="flex items-center justify-center md:justify-start gap-3 text-center md:text-left">
              <Clock className="w-7 h-7 text-[var(--halo)] shrink-0" strokeWidth={2} />
              <h2
                className="font-shout candle-glow-text"
                style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)" }}
              >
                BEST TIMES TO VISIT
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BEST_TIMES.map((slot) => (
                <div
                  key={slot.window}
                  className="rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)]/85 p-7 space-y-3 text-center md:text-left"
                >
                  <span className="inline-block rounded-md bg-[var(--halo)] px-3 py-1 font-led text-[11px] text-[var(--night)]">
                    {slot.window}
                  </span>
                  <h3 className="font-shout text-2xl text-[var(--buttercream)]">
                    {slot.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                    {slot.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
