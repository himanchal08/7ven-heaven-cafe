import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { assets } from "@/config/assets";
import { siteConfig } from "@/config/siteConfig";
import { BioLinksStatusPill } from "@/components/links/BioLinksStatusPill";
import { BioLinksCopyPhone } from "@/components/links/BioLinksCopyPhone";

export const metadata: Metadata = {
  title: "Links | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Order custom 100% eggless cakes on WhatsApp, browse the counter menu, lookbook, Swiggy delivery & Civil Lines directions.",
  alternates: { canonical: "/links" },
  openGraph: {
    type: "website",
    url: "/links",
    title: "Links | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Order custom 100% eggless cakes on WhatsApp, browse the counter menu, lookbook, Swiggy delivery & Civil Lines directions.",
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
    title: "Links | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Order custom 100% eggless cakes on WhatsApp, browse the counter menu, lookbook, Swiggy delivery & Civil Lines directions.",
    images: ["/assets/og-image.png"],
  },
};

export default function LinksPage() {
  const whatsappOrderUrl = siteConfig.contact.whatsappPrefill(
    "Hi 7ven Heaven Cafe, I'd like to order a cake!"
  );

  return (
    <main
      data-floor="B1"
      data-floor-label="BIO LINKS"
      className="min-h-screen w-full bg-after-hours text-[var(--buttercream)] flex flex-col justify-between"
    >
      <div className="mx-auto w-full max-w-[460px] min-h-screen px-5 py-10 flex flex-col justify-between gap-9">
        <header className="flex flex-col items-center text-center gap-4">
          <Link
            href="/"
            aria-label="7ven Heaven Cafe Home"
            className="flex flex-col items-center gap-3 group"
          >
            <img
              src={assets.brand.markSvg}
              alt="7ven Heaven mark"
              width={64}
              height={64}
              className="h-16 w-16 transition-transform duration-300 group-hover:scale-105"
            />
            <img
              src={assets.brand.wordmarkSvg}
              alt="7ven Heaven Cafe"
              className="h-7 w-auto"
            />
          </Link>

          <BioLinksStatusPill />

          <p className="font-scribble text-2xl leading-[1.25] text-[var(--halo)] -rotate-1">
            Heaven is one floor down ↓
          </p>
        </header>

        <nav
          aria-label="7ven Heaven quick links"
          className="flex flex-col gap-3.5 w-full"
        >
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cherry-icing w-full min-h-[56px] px-5 py-3.5 text-sm sm:text-base text-center"
          >
            <span>Order a Custom Cake on WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </a>

          <Link
            href="/menu"
            className="icing-btn icing-btn-ghost-dark w-full min-h-[54px] px-5 py-3.5 text-sm sm:text-base text-center"
          >
            <span>Browse Full Counter Menu</span>
          </Link>

          <Link
            href="/cakes"
            className="icing-btn icing-btn-ghost-dark w-full min-h-[54px] px-5 py-3.5 text-sm sm:text-base text-center"
          >
            <span>Custom Cake Lookbook</span>
          </Link>

          <a
            href={siteConfig.contact.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icing-btn icing-btn-ghost-dark w-full min-h-[54px] px-5 py-3.5 text-sm sm:text-base text-center"
          >
            <span>Order Delivery on Swiggy</span>
            <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          </a>

          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icing-btn icing-btn-ghost-dark w-full min-h-[56px] px-5 py-3.5 text-sm sm:text-base text-center leading-snug"
          >
            <span>Directions to Civil Lines (Opp. Pramod Petrol Pump)</span>
            <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          </a>
        </nav>

        <footer className="border-t border-[var(--line-dark)] pt-6 flex flex-col items-center gap-3 text-center">
          <BioLinksCopyPhone />

          <Link href="/" className="link-icing text-sm text-[var(--buttercream)]">
            7venheavencafe.in →
          </Link>

          <p className="font-data text-base leading-none tracking-[0.08em] text-[var(--buttercream)]/55 pt-1">
            @7VENHEAVENCAFE · EST. {siteConfig.established} · 100% EGGLESS
          </p>
        </footer>
      </div>
    </main>
  );
}
