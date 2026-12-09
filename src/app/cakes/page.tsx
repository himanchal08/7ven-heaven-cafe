import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CakesLookbook } from "@/components/cakes/CakesLookbook";

export const metadata: Metadata = {
  title: "Custom Cake Lookbook | 7ven Heaven Cafe, Civil Lines, Jhansi",
  description:
    "Browse 100% eggless birthday, anniversary, photo, kids theme & multi-tier cake designs in Jhansi. Order on WhatsApp.",
  alternates: { canonical: "/cakes" },
  openGraph: {
    type: "website",
    url: "/cakes",
    title: "Custom Cake Lookbook | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Browse 100% eggless birthday, anniversary, photo, kids theme & multi-tier cake designs in Jhansi. Order on WhatsApp.",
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
    title: "Custom Cake Lookbook | 7ven Heaven Cafe, Civil Lines, Jhansi",
    description:
      "Browse 100% eggless birthday, anniversary, photo, kids theme & multi-tier cake designs in Jhansi. Order on WhatsApp.",
    images: ["/assets/og-image.png"],
  },
};

export default function CakesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main className="flex-1">
        <CakesLookbook />
      </main>

      <Footer showGame={false} />
    </div>
  );
}
