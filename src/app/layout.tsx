import type { Metadata, Viewport } from "next";
import { DynaPuff, Quicksand, VT323, Caveat_Brush } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { getSiteUrl } from "@/lib/siteUrl";
import { OG_IMAGE_META, buildBakeryJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/lib/motion/MotionProvider";
import { GlobalChrome } from "@/components/GlobalChrome";

const dynaPuff = DynaPuff({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

const caveatBrush = Caveat_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-scribble",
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
    images: [OG_IMAGE_META],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESC,
    images: [OG_IMAGE_META.url],
  },
};

const BAKERY_JSON_LD = buildBakeryJsonLd(OG_DESC);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dynaPuff.variable} ${quicksand.variable} ${vt323.variable} ${caveatBrush.variable}`}
    >
      <body className="min-h-screen bg-[var(--night)] text-[var(--buttercream)] antialiased selection:bg-[var(--cherry)] selection:text-[var(--buttercream)]">
        <JsonLd id="bakery-jsonld" data={BAKERY_JSON_LD} />
        <MotionProvider>
          <GlobalChrome />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
