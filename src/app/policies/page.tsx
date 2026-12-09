import React from "react";
import type { Metadata } from "next";
import { PoliciesView } from "@/components/PoliciesView";

export const metadata: Metadata = {
  title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
  description:
    "DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe.",
  alternates: { canonical: "/policies" },
  openGraph: {
    type: "website",
    url: "/policies",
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

export default function PoliciesPage() {
  return <PoliciesView />;
}
