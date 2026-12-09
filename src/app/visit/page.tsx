import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitExperience } from "@/components/visit/VisitExperience";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";

export const metadata: Metadata = {
  title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Civil Lines, Jhansi. Open 10 AM - 12 AM.",
  alternates: { canonical: "/visit" },
  openGraph: {
    type: "website",
    url: "/visit",
    title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Civil Lines, Jhansi. Open 10 AM - 12 AM.",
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
    title: "Visit & Directions | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Find 7ven Heaven Cafe at 1081 Semi Basement, Opp. Pramod Petrol Pump, Civil Lines, Jhansi. Open 10 AM - 12 AM.",
    images: ["/assets/og-image.png"],
  },
};

export default function VisitPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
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
