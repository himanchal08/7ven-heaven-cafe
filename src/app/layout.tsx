import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { getSiteUrl } from "@/lib/siteUrl";
import { MotionProvider } from "@/lib/motion/MotionProvider";
import { LiftDoors } from "@/components/preloader/LiftDoors";
import { Cursor } from "@/components/chrome/Cursor";
import { ToastStack } from "@/components/chrome/ToastStack";

const bigShoulders = localFont({
  src: "./fonts/BigShouldersDisplay-Variable.woff2",
  weight: "700 900",
  variable: "--font-shout",
  display: "swap",
});

const cormorantItalic = localFont({
  src: "./fonts/CormorantGaramond-Italic.woff2",
  weight: "500 600",
  style: "italic",
  variable: "--font-whisper",
  display: "swap",
});

const kalam = localFont({
  src: "./fonts/Kalam-Regular.woff2",
  weight: "400",
  variable: "--font-scribble",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: "./fonts/IBMPlexMono-Medium.woff2",
  weight: "500",
  variable: "--font-led",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = getSiteUrl();
const OG_TITLE = "7ven Heaven Cafe Jhansi | 100% Eggless Cakes Till Midnight";
const OG_DESC =
  "100% eggless cakes, warm brownies & cafe bites at Civil Lines, Jhansi. Open daily 10 AM - 12 AM. Order on WhatsApp.";

export const viewport: Viewport = {
  themeColor: "#150D18",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: OG_TITLE,
    template: "%s",
  },
  description: OG_DESC,
  keywords: [
    "7ven Heaven Cafe Jhansi",
    "eggless cake shop Civil Lines Jhansi",
    "midnight cake delivery Jhansi",
    "custom birthday cakes Jhansi",
    "best bakery Shivpuri Road Jhansi",
    "Refreshing Paan cake Jhansi",
    "brownies and cold coffee Jhansi",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/assets/logos/favicon.svg", type: "image/svg+xml" },
      {
        url: "/assets/logos/favicon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/assets/logos/favicon-512.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.fullName,
    title: OG_TITLE,
    description: OG_DESC,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "7ven Heaven Cafe: 100% Eggless Cakes Till Midnight, Civil Lines, Jhansi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESC,
    images: ["/assets/og-image.png"],
  },
};

const BAKERY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteConfig.fullName,
  description: OG_DESC,
  url: SITE_URL,
  image: `${SITE_URL}/assets/og-image.png`,
  telephone: "+91-12345-67898",
  priceRange: "₹₹",
  servesCuisine: ["Bakery", "Eggless Cakes", "Desserts", "Cafe"],
  foundingDate: String(siteConfig.established),
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "1081, Semi Basement, Opposite Pramod Petrol Pump, Shivpuri Road, Civil Lines",
    addressLocality: "Jhansi",
    addressRegion: "UP",
    postalCode: "284001",
    addressCountry: "IN",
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
  sameAs: [siteConfig.contact.swiggyUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${cormorantItalic.variable} ${kalam.variable} ${ibmPlexMono.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[var(--night)] text-[var(--buttercream)] antialiased selection:bg-[var(--cherry)] selection:text-[var(--buttercream)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BAKERY_JSON_LD) }}
        />
        <MotionProvider>
          <LiftDoors />
          <Cursor />
          {children}
          <ToastStack />
        </MotionProvider>
      </body>
    </html>
  );
}
