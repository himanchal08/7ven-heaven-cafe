import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitExperience } from "@/components/visit/VisitExperience";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = buildPageMetadata({
  title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Civil Lines, Jhansi. Open 10 AM - 12 AM.",
  path: "/visit",
});

export default function VisitPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <JsonLd
        id="visit-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd("Visit & Directions", "/visit")}
      />
      <Navbar />

      <main className="flex-1">
        <VisitExperience />

        <IcingDripDivider
          topColor="var(--buttercream)"
          bottomColor="var(--night)"
          seed="visit-gallery-to-footer"
        />
      </main>

      <Footer showGame={false} />
    </div>
  );
}
