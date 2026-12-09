import type { Metadata } from "next";
import { assets } from "@/config/assets";
import { MENU_CATEGORIES, siteConfig } from "@/config/siteConfig";
import { CAKE_LOOKBOOK_DESIGNS } from "@/config/lookbook";
import { getSiteUrl } from "@/lib/siteUrl";

export const OG_IMAGE_META = {
  url: assets.brand.ogImage,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "7ven Heaven Cafe - Heaven is one floor downstairs, Civil Lines, Jhansi",
} as const;

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.fullName,
      url: path,
      title,
      description,
      images: [OG_IMAGE_META],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_META.url],
    },
  };
}

export function buildBakeryJsonLd(description: string) {
  const siteUrl = getSiteUrl();
  const sameAs = [siteConfig.contact.swiggyUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["Bakery", "CafeOrCoffeeShop"],
    "@id": `${siteUrl}/#bakery`,
    name: siteConfig.fullName,
    description,
    url: siteUrl,
    logo: `${siteUrl}${assets.brand.markSvg}`,
    image: `${siteUrl}${OG_IMAGE_META.url}`,
    telephone: siteConfig.contact.phoneInternational,
    foundingDate: String(siteConfig.established),
    priceRange: "₹₹",
    servesCuisine: ["Bakery", "Cakes", "Pastries", "Desserts", "Cafe"],
    keywords:
      "100% Eggless Cakes, Custom Birthday Cakes, Late Night Bakery Jhansi",
    acceptsReservations: false,
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    currenciesAccepted: "INR",
    hasMap: siteConfig.address.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "1081, Semi Basement, Opposite Pramod Petrol Pump, Shivpuri Road, Civil Lines",
      addressLocality: "Jhansi",
      addressRegion: "Uttar Pradesh",
      postalCode: "284001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.geo.latitude,
      longitude: siteConfig.address.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "23:59",
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.fullName,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteUrl}/#bakery`,
    },
  };
}

export function buildBreadcrumbJsonLd(pageName: string, pagePath: string) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageName,
        item: `${siteUrl}${pagePath}`,
      },
    ],
  };
}

export function buildMenuJsonLd() {
  const siteUrl = getSiteUrl();
  const categories = MENU_CATEGORIES.filter((c) => c !== "All");

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "7ven Heaven Cafe Menu",
    url: `${siteUrl}/menu`,
    mainEntityOfPage: `${siteUrl}/menu`,
    hasMenuSection: categories.map((cat) => ({
      "@type": "MenuSection",
      name: cat,
      hasMenuItem: siteConfig.menu
        .filter((item) => item.category === cat)
        .map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          suitableForDiet: "https://schema.org/VegetarianDiet",
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: item.priceInr,
            availability: "https://schema.org/InStock",
          },
        })),
    })),
  };
}

export function buildLookbookOfferCatalogJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "7ven Heaven Custom Cake Lookbook",
    url: `${siteUrl}/cakes`,
    itemListElement: CAKE_LOOKBOOK_DESIGNS.map((design, idx) => {
      const priceMatch = design.priceLabel.replace(/,/g, "").match(/\d+/);
      const numericPrice = priceMatch ? Number(priceMatch[0]) : 800;
      return {
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Product",
          name: design.title,
          description: `${design.note}. ${design.flipLabel}.`,
          image: `${siteUrl}${design.image}`,
        },
        priceCurrency: "INR",
        price: numericPrice,
        availability: "https://schema.org/InStock",
      };
    }),
  };
}

export function buildFaqJsonLd(
  faqs: readonly { q: string; a: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.a,
      },
    })),
  };
}
