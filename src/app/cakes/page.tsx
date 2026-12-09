import React from "react";
import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildLookbookOfferCatalogJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CakesLookbook } from "@/components/cakes/CakesLookbook";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Cake Lookbook | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Browse 100% eggless birthday, anniversary, photo, kids theme & multi-tier cake designs in Jhansi. Order on WhatsApp.",
  path: "/cakes",
});

export default function CakesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <JsonLd
        id="cakes-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd("Custom Cake Lookbook", "/cakes")}
      />
      <JsonLd
        id="cakes-catalog-jsonld"
        data={buildLookbookOfferCatalogJsonLd()}
      />
      <Navbar />

      <main className="flex-1">
        <CakesLookbook />
      </main>

      <Footer showGame={false} />
    </div>
  );
}
