import React from "react";
import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PoliciesView } from "@/components/PoliciesView";

const POLICIES_FAQS = [
  {
    q: "Are all cakes at 7ven Heaven Cafe 100% eggless and vegetarian?",
    a: "Yes. Every celebration cake, pastry, and brownie baked at 7ven Heaven Cafe is strictly eggless and 100% vegetarian.",
  },
  {
    q: "How are whole cakes weighed and billed?",
    a: "Every whole cake is weighed on counter digital scales and billed transparently by stated weight (500g, 1 kg, 1.5 kg+) with a printed or WhatsApp digital bill.",
  },
  {
    q: "What is the custom cake advance and cancellation policy?",
    a: "Custom 3D, fondant, photo, and multi-tier cakes require a 50% advance upon design approval. Cancellations made 24+ hours ahead receive a full refund or free reschedule.",
  },
  {
    q: "What allergens are used in the Civil Lines kitchen?",
    a: "Regularly used ingredients include wheat (gluten), dairy, soy emulsifiers, and tree nuts/peanuts (almonds, walnuts, pistachios, hazelnuts, cashews). Trace cross-contact is possible.",
  },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy, Exact Weight & Allergens | 7ven Heaven Cafe",
  description:
    "DPDP privacy policy, exact cake weight billing, refund terms, and 100% eggless allergen notice for 7ven Heaven Cafe.",
  path: "/policies",
});

export default function PoliciesPage() {
  return (
    <>
      <JsonLd
        id="policies-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd("Policies & Care", "/policies")}
      />
      <JsonLd
        id="policies-faq-jsonld"
        data={buildFaqJsonLd(POLICIES_FAQS)}
      />
      <PoliciesView />
    </>
  );
}
