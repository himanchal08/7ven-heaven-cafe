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
    <div className="surface-light flex min-h-screen flex-col bg-[var(--buttercream)] text-[#150D18]">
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
              className="font-display text-[#150D18] leading-[1.04]"
              style={{ fontSize: "clamp(2.4rem, 5.8vw, 4.9rem)" }}
            >
              THE FINE PRINT
            </h1>
            <p
              className="font-display accent-word leading-[1.15]"
              style={{ fontSize: "clamp(1.7rem, 3.6vw, 2.9rem)" }}
            >
              kept plain.
            </p>
            <p className="pt-2 font-data text-lg leading-snug tracking-[0.08em] text-[#6B5852]">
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
                <h2 className="font-display text-xl sm:text-2xl leading-[1.2] text-[#150D18]">
                  <span className="font-data text-2xl text-[var(--cherry)] mr-2">
                    01 /
                  </span>
                  Privacy Policy (DPDP Act)
                </h2>

                <p className="text-prose-light leading-[1.76]">
                  <strong className="font-bold text-[#150D18]">
                    We respect your peace.
                  </strong>{" "}
                  In line with India&apos;s Digital Personal Data Protection
                  (DPDP) Act, 7ven Heaven Cafe ({siteConfig.address.short})
                  collects only the details you voluntarily share in our cake
                  studio or catering forms: your name, WhatsApp or phone number,
                  and event preferences.
                </p>

                <p className="text-prose-light leading-[1.76]">
                  We use those details strictly to confirm availability, share
                  design previews or pricing, and coordinate pickup or delivery
                  in Jhansi. Customer numbers are never sold, rented, or traded
                  to third parties. Minimal browser storage is used only for
                  site preferences (sessionStorage for the lift preloader and
                  localStorage for audio or game high scores). To request data
                  deletion, message us on WhatsApp at{" "}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="link-icing text-[#150D18]"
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
                <h2 className="font-display text-xl sm:text-2xl leading-[1.2] text-[#150D18]">
                  <span className="font-data text-2xl text-[var(--cherry)] mr-2">
                    02 /
                  </span>
                  Orders, Exact Weight &amp; Refund Transparency
                </h2>

                <p className="text-prose-light leading-[1.76]">
                  <strong className="font-bold text-[#150D18]">
                    Honesty by the gram.
                  </strong>{" "}
                  Submitting an online form initiates a direct WhatsApp
                  conversation with our Civil Lines desk. Your baking slot is
                  officially locked once our counter team acknowledges the
                  flavour, weight, final INR price, and pickup or delivery
                  window.
                </p>

                <p className="text-prose-light leading-[1.76]">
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
                <h2 className="font-display text-xl sm:text-2xl leading-[1.2] text-[#150D18]">
                  <span className="font-data text-2xl text-[var(--cherry)] mr-2">
                    03 /
                  </span>
                  Allergens &amp; FSSAI Compliance
                </h2>

                <p className="text-prose-light leading-[1.76]">
                  <strong className="font-bold text-[#150D18]">
                    100% Eggless &amp; Vegetarian.
                  </strong>{" "}
                  Every celebration cake, pastry, and brownie baked at 7ven
                  Heaven Cafe is strictly eggless and vegetarian.
                </p>

                <ul className="list-bakery text-left mx-auto lg:mx-0 max-w-md text-sm sm:text-base text-prose-light">
                  <li>Wheat (gluten) across sponges, brownies, and café breads</li>
                  <li>Dairy including milk, butter, fresh cream, paneer, and cheese</li>
                  <li>Soy emulsifiers inside dark, milk, and white chocolate</li>
                  <li>Tree nuts &amp; peanuts (almonds, walnuts, pistachios, hazelnuts, cashews)</li>
                </ul>

                <p className="text-prose-light leading-[1.76]">
                  Trace cross-contact is possible for severe nut allergies;
                  please inform our bakers before placing an order.
                </p>

                <p className="pt-2 font-data text-lg leading-snug tracking-[0.06em] text-[#6B5852]">
                  FSSAI COMPLIANCE: 7VEN HEAVEN CAFE, CIVIL LINES, JHANSI ·
                  FSSAI REGISTERED (CERTIFICATE DISPLAYED AT OUR B1 COUNTER)
                </p>
              </article>

              <div className="pt-8 lg:hidden text-center text-caption">
                Need clarity? Call or WhatsApp{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="link-icing text-[#150D18]"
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
