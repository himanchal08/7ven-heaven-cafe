# 7ven Heaven Cafe

Official web application for **7ven Heaven Cafe**, a 100% eggless bakery, custom cake studio, and midnight dessert cafe in Civil Lines, Jhansi (est. 2018).

Built around the **"Heaven is Downstairs"** semi-basement lift theme with an **After Hours** editorial palette (`#150D18` Blackcurrant Night, `#F6EAD7` Buttercream, `#FFC23D` Candle Halo, `#E1213A` Cherry).

## Store Details

- **Address:** 1081, Semi Basement, Opposite Pramod Petrol Pump, Shivpuri Road, Civil Lines, Jhansi, UP 284001
- **Hours:** Open daily, 10:00 AM - 12:00 AM IST
<<<<<<< HEAD
- **Phone / WhatsApp:** +91 12345 67898
=======
- **Phone / WhatsApp:** +91 123456789
>>>>>>> f363c59e8f6691db93cc326fe6fce23a207c43a9
- **Kitchen:** 100% eggless cakes, pastries, brownies, ice cream, cafe savouries, and shakes

## Key Features

- **Floor-by-Floor Lift Experience:** Live floor indicator (`LiftDisplay`) and full-screen elevator directory (`FloorMenu`) with optional ambient lift chimes and automatic/manual **Midnight Mode**.
- **Interactive 7 Wonders Showcase:** Signature eggless cake lineup with smooth transitions, INR pricing, and one-click loading into the Cake Studio.
- **Build-a-Cake Studio:** Real-time layered SVG cake builder (sponge, frosting drip, signature toppings, exact counter weight, piped inscription) that opens a prefilled WhatsApp counter order with zero upfront payment.
- **The Counter (`/menu`):** Filterable 30+ item INR price board with instant search, category tabs, desktop floating image preview, and 1-click WhatsApp ordering.
- **Event Catering (`/catering`):** Celebration packages for birthdays, engagements, college fests, and office events with a WhatsApp quote builder.
- **Find Heaven (`/visit`):** Illustrated landmark directions, interactive Google Maps embed, 5-photo cafe gallery, live IST open/close status, and walk-in info.
- **B1 Stack-a-Cake Mini-Game:** Canvas arcade game in the basement footer with a 7-tier secret counter code unlock.
- **Responsive & SEO Ready:** Tuned across 1440px, 1280px, 1024px, 768px, and mobile viewports, complete with a branded `1200x630` Open Graph card, canonical URLs, `Bakery` JSON-LD schema, `robots.txt`, and `sitemap.xml`.

## Routes

| Route | Floor | Description |
| --- | --- | --- |
| `/` | `G` - `B1` | Home descent: Hero, Staircase story, 7 Wonders, Manifesto, Build-a-Cake Studio, Receipt Wall, Find Heaven, FAQ, Stack-a-Cake |
| `/menu` | `C1` | Full 100% eggless menu & INR price board with search and category filters |
| `/catering` | `E2` | Celebration spreads, 3-step booking flow, and event inquiry form |
| `/visit` | `M1` | Directions opposite Pramod Petrol Pump, live map, gallery, and best hours |
| `/legal` | `L0` | India DPDP privacy policy, exact weight & refund terms, and allergen/FSSAI notice |
| `/robots.txt` & `/sitemap.xml` | - | Search engine crawl rules and static sitemap |

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 with self-hosted `.woff2` typography (`Big Shoulders Display`, `Cormorant Garamond`, `Kalam`, `IBM Plex Mono`, `Manrope`)
- **Motion & 3D:** GSAP 3.15 (`ScrollTrigger` + `SplitText`), Lenis smooth scroll, Framer Motion, React Three Fiber (`three`, `@react-three/drei`)
- **Icons:** Lucide React

## Project Structure

```text
src/
  app/              # App Router pages, layout, SEO metadata, self-hosted fonts
  components/
    chrome/         # LiftDisplay, FloorMenu, Cursor, ToastStack
    game/           # StackACake canvas mini-game
    home/           # Hero, Staircase, SevenWonders, Manifesto, CakeBuilder, ReceiptWall, FindHeaven
    preloader/      # LiftDoors intro
    three/          # HeroSliceStage & 3D canvas helpers
    type/           # Scribble & SlotWord kinetic typography
    ui/             # IcingButton, IcingDripDivider, CountdownChip, PriceFlip
  config/           # Centralized siteConfig.ts & assets.ts
  lib/motion/       # MotionProvider, floorStore, Web Audio sound effects, IST clock
public/
  assets/           # Brand SVGs, illustrations, favicons, og-image.png
  images/           # Optimized WebP cutouts & cafe photography
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm run start
```
