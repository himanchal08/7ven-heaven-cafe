import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BioLinksHub } from "@/components/links/BioLinksHub";

export const metadata: Metadata = buildPageMetadata({
  title: "7ven Heaven Cafe - Order Cakes, Menu & Directions (Civil Lines, Jhansi)",
  description:
    "Order custom 100% eggless cakes on WhatsApp, browse the Civil Lines cafe menu, order on Swiggy, or get directions to 7ven Heaven Cafe, Jhansi.",
  path: "/links",
});

export default function BioLinksPage() {
  return (
    <div className="min-h-[100dvh] bg-[var(--night)] text-[var(--buttercream)] sm:py-6 sm:px-4">
      <JsonLd
        id="links-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd("Quick Links", "/links")}
      />
      <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-[460px] flex-col justify-between overflow-hidden bg-[var(--night)] px-5 py-8 sm:min-h-[calc(100dvh-3rem)] sm:rounded-3xl sm:border sm:border-[var(--line-dark)] sm:shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {/* Subtle ambient corner glow behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,194,61,0.1)_0%,transparent_70%)]"
        />
        <BioLinksHub />
      </main>
    </div>
  );
}
