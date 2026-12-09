import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalTabs } from "@/components/LegalTabs";

export const metadata: Metadata = {
  title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
  description:
    "DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe.",
  alternates: { canonical: "/legal" },
  openGraph: {
    type: "website",
    url: "/legal",
    title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
    description:
      "DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe.",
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
    title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
    description:
      "DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe.",
    images: ["/assets/og-image.png"],
  },
};

export default function LegalPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--buttercream)] text-[#150D18]">
      <Navbar />

      <main className="flex-1">
        <section
          data-floor="L"
          data-floor-label="FINE PRINT"
          aria-label="Legal header"
          className="bg-[var(--buttercream)] text-[#150D18] pt-28 md:pt-36 pb-12 md:pb-16 border-b border-[#150D18]/18"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center space-y-3">
            <h1
              className="font-shout text-[#150D18]"
              style={{ fontSize: "clamp(3rem, 7.6vw, 6.2rem)" }}
            >
              THE FINE PRINT
            </h1>
            <p
              className="font-whisper text-[#150D18]"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
            >
              kept plain.
            </p>
            <p className="pt-2 font-data text-[10px] sm:text-[11px] tracking-[0.16em] text-[#6B5852]">
              LAST UPDATED: DEC 2026 // 7VEN HEAVEN CAFE // CIVIL LINES, JHANSI
            </p>
          </div>
        </section>

        <section
          aria-label="Policies"
          className="bg-[var(--buttercream)] text-[#150D18]"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#150D18]/18">
            <div className="lg:col-span-4 xl:col-span-3 py-8 lg:py-14 lg:pr-8 border-b lg:border-b-0 border-[#150D18]/18">
              <LegalTabs />
            </div>

            <div className="lg:col-span-8 xl:col-span-9 py-10 lg:py-14 lg:pl-12 divide-y divide-[#150D18]/18 text-center lg:text-left">
              <article
                id="privacy"
                className="mx-auto lg:mx-0 max-w-prose pb-12 space-y-4 scroll-mt-24"
              >
                <h2 className="font-data text-sm sm:text-base font-semibold tracking-[0.12em] text-[#150D18]">
                  01 / PRIVACY POLICY (DPDP ACT)
                </h2>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/85">
                  <strong className="text-[#150D18]">
                    We respect your peace.
                  </strong>{" "}
                  In line with India&apos;s Digital Personal Data Protection
                  (DPDP) Act, 7ven Heaven Cafe ({siteConfig.address.short})
                  collects only the details you voluntarily share in our cake
                  studio or catering forms: your name, WhatsApp or phone number,
                  and event preferences.
                </p>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/80">
                  We use those details strictly to confirm availability, share
                  design previews or pricing, and coordinate pickup or delivery
                  in Jhansi. Customer numbers are never sold, rented, or traded
                  to third parties. Minimal browser storage is used only for
                  site preferences (sessionStorage for the lift preloader and
                  localStorage for audio or game high scores). To request data
                  deletion, message us on WhatsApp at{" "}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-semibold text-[var(--cherry)] underline underline-offset-4"
                  >
                    {siteConfig.contact.phoneInternational}
                  </a>
                  .
                </p>
              </article>

              <article
                id="terms"
                className="mx-auto lg:mx-0 max-w-prose py-12 space-y-4 scroll-mt-24"
              >
                <h2 className="font-data text-sm sm:text-base font-semibold tracking-[0.12em] text-[#150D18]">
                  02 / ORDERS, EXACT WEIGHT &amp; REFUND TRANSPARENCY
                </h2>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/85">
                  <strong className="text-[#150D18]">
                    Honesty by the gram.
                  </strong>{" "}
                  Submitting an online form initiates a direct WhatsApp
                  conversation with our Civil Lines desk. Your baking slot is
                  officially locked once our counter team acknowledges the
                  flavour, weight, final INR price, and pickup or delivery
                  window.
                </p>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/80">
                  Every whole cake is weighed transparently on counter digital
                  scales and billed by stated weight (500g, 1 kg, 1.5 kg+)
                  with a clear printed or WhatsApp digital bill and counter
                  inspection at pickup. Custom 3D, fondant, photo, and
                  multi-tier cakes require a 50% UPI or counter advance once the
                  design is approved. Cancellations made 24+ hours ahead receive
                  a full refund or free reschedule; same-day cancellations after
                  prep begins cannot be refunded, though we gladly adjust pickup
                  timings. Please allow slight natural variations in handmade
                  piping and colour tones.
                </p>
              </article>

              <article
                id="allergens"
                className="mx-auto lg:mx-0 max-w-prose pt-12 space-y-4 scroll-mt-24"
              >
                <h2 className="font-data text-sm sm:text-base font-semibold tracking-[0.12em] text-[#150D18]">
                  03 / ALLERGENS &amp; FSSAI COMPLIANCE
                </h2>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/85">
                  <strong className="text-[#150D18]">
                    100% Eggless &amp; Vegetarian.
                  </strong>{" "}
                  Every celebration cake, pastry, and brownie baked at 7ven
                  Heaven Cafe is strictly eggless and vegetarian.
                </p>

                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#150D18]/80">
                  Our kitchen regularly handles wheat (gluten), dairy (milk,
                  butter, cream, paneer, cheese), soy (chocolate emulsifiers),
                  and tree nuts or peanuts (almonds, walnuts, pistachios,
                  hazelnuts, cashews). Trace cross-contact is possible for
                  severe nut allergies; please inform our bakers before placing
                  an order.
                </p>

                <p className="pt-2 font-data text-xs tracking-[0.1em] text-[#6B5852]">
                  FSSAI COMPLIANCE: 7VEN HEAVEN CAFE, CIVIL LINES, JHANSI ·
                  FSSAI REGISTERED (CERTIFICATE DISPLAYED AT OUR B1 COUNTER)
                </p>
              </article>

              <div className="pt-8 lg:hidden text-center font-data text-[11px] tracking-[0.1em] text-[#6B5852]">
                Need clarity? Call or WhatsApp{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-[#150D18] underline underline-offset-4"
                >
                  {siteConfig.contact.phoneInternational}
                </a>
                .
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
