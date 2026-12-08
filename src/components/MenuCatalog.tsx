"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Search, X } from "lucide-react";
import {
  formatInrPrice,
  MENU_CATEGORIES,
  siteConfig,
  type MenuCategory,
  type MenuItem,
} from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { playPop } from "@/lib/motion/sound";

const CATEGORY_META: Record<
  MenuCategory,
  { code: string; subtitle: string; note?: string }
> = {
  "Classic Cakes": {
    code: "01",
    subtitle: "Light whipped cream & fresh fruit fillings · 100% eggless.",
    note: "500G · 1 KG AVAILABLE",
  },
  "Exotic Cakes": {
    code: "02",
    subtitle:
      "Rich ganaches, cream cheese frostings & signature Civil Lines flavours.",
    note: "500G · SIGNATURE LINEUP",
  },
  "Pastries & Brownies": {
    code: "03",
    subtitle: "Single-serve slices & warm crinkle-top brownies heated on cue.",
  },
  "Ice Cream": {
    code: "04",
    subtitle: "Chilled scoops & loaded sundae cups served till midnight.",
  },
  "Café Savouries": {
    code: "05",
    subtitle: "Thin-crust pizzas, cheesy burgers, grilled sandwiches & pasta.",
  },
  "Shakes & Coffee": {
    code: "06",
    subtitle: "Thick cold shakes, iced coffee with scoops & table coolers.",
  },
};

/** Upgrade known signature cakes to their real transparent WEBP cutouts */
function getPreviewImage(item: MenuItem): { src: string; isCutout: boolean } {
  const map: Record<string, string> = {
    "triple-chocolate": assets.wonders.tripleChocolate.src,
    "red-velvet": assets.wonders.redVelvet.src,
    "refreshing-paan": assets.wonders.paan.src,
    "pineapple-classic": assets.wonders.pineapple.src,
    "caramel-white-choco": assets.wonders.caramelWhiteChoco.src,
    "mango-blueberry": assets.wonders.mangoBlueberry.src,
    "black-forest-classic": assets.wonders.blackForest.src,
  };
  if (map[item.id]) return { src: map[item.id], isCutout: true };
  return { src: item.image, isCutout: false };
}

/**
 * Floor C1: "The Counter" Editorial Bakery Price Board.
 * - Sticky Departure Mono category rail + live instant search.
 * - Editorial price-list rows (Item name ··· dotted leader ··· ₹Price + WhatsApp).
 * - Hovering any row reveals a crisp floating image preview tracking the cursor on desktop.
 */
export function MenuCatalog() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<"All" | MenuCategory>(
    "All"
  );
  const [query, setQuery] = useState("");
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    for (const cat of MENU_CATEGORIES) {
      if (cat !== "All") counts[cat] = 0;
    }
    for (const item of siteConfig.menu) {
      const ok =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);
      if (ok) {
        counts.All += 1;
        counts[item.category] = (counts[item.category] ?? 0) + 1;
      }
    }
    return counts;
  }, [normalizedQuery]);

  const visibleSections = useMemo(() => {
    const categories: MenuCategory[] =
      activeCategory === "All"
        ? (MENU_CATEGORIES.filter((c) => c !== "All") as MenuCategory[])
        : [activeCategory];

    return categories
      .map((cat) => ({
        category: cat,
        meta: CATEGORY_META[cat],
        items: siteConfig.menu.filter((item) => {
          if (item.category !== cat) return false;
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.category.toLowerCase().includes(normalizedQuery)
          );
        }),
      }))
      .filter((s) => s.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  const totalVisible = visibleSections.reduce(
    (sum, s) => sum + s.items.length,
    0
  );

  const hoveredPreview = hoveredItem ? getPreviewImage(hoveredItem) : null;

  return (
    <section
      aria-label="7ven Heaven Price Board"
      onMouseMove={(e) => {
        if (hoveredItem) {
          setPointer({ x: e.clientX, y: e.clientY });
        }
      }}
      className="relative bg-[var(--buttercream)] text-[var(--night)] pb-24 md:pb-32"
    >
      {/* Floating Cursor Preview Card (Desktop Fine Pointer) */}
      {hoveredItem && hoveredPreview && !prefersReduced && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointer.x + 26}px, ${pointer.y - 110}px, 0)`,
          }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:flex h-52 w-52 items-center justify-center transition-opacity duration-150"
        >
          {hoveredPreview.isCutout ? (
            <img
              src={hoveredPreview.src}
              alt=""
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="h-44 w-44 overflow-hidden rounded-xl border border-[var(--night)]/20 bg-[var(--night)] shadow-2xl">
              <img
                src={hoveredPreview.src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* Sticky Bakery Price-Board Filter Rail (extends cleanly behind transparent fixed Navbar so rows never bleed through) */}
      <div className="sticky top-0 z-30 bg-[var(--buttercream)] border-b border-[var(--line-light)] pt-[66px] sm:pt-[74px] pb-4 shadow-[0_6px_18px_-10px_rgba(21,13,24,0.16)]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--night)]/50"
                strokeWidth={2}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cakes, brownies, pizzas, shakes..."
                aria-label="Search menu items"
                className="w-full rounded-full border border-[var(--line-light)] bg-[#FFFBF4] pl-10 pr-9 py-2.5 text-sm font-medium text-[var(--night)] placeholder:text-[var(--night)]/45 focus:border-[var(--night)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[var(--night)]/60 hover:text-[var(--night)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Eggless Legend + Count */}
            <div className="flex items-center justify-center md:justify-end gap-4 font-led text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-[var(--muted-on-light)]">
                <img
                  src="/assets/svgs/icon-eggless-veg.svg"
                  alt="100% Eggless"
                  className="w-3.5 h-3.5"
                />
                100% EGGLESS · INR
              </span>
              <span className="rounded-md bg-[var(--night)] px-2.5 py-1 text-[var(--halo)]">
                {totalVisible} {totalVisible === 1 ? "ITEM" : "ITEMS"}
              </span>
            </div>
          </div>

          {/* Category Rail Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    playPop();
                    setActiveCategory(category);
                  }}
                  className={`relative shrink-0 rounded-md border px-3.5 py-2 font-led text-[11px] tracking-[0.1em] cursor-pointer transition-colors ${
                    isActive
                      ? "border-[var(--night)] text-[var(--buttercream)]"
                      : "border-[var(--line-light)] bg-[#FFFBF4] text-[var(--night)]/80 hover:border-[var(--night)] hover:text-[var(--night)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="counterBoardTab"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 440, damping: 34 }
                      }
                      className="absolute inset-0 z-0 rounded-[5px] bg-[var(--night)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 uppercase">
                    {category}
                    <span
                      className={
                        isActive
                          ? "text-[var(--halo)]"
                          : "text-[var(--night)]/45"
                      }
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editorial Price Board Sections */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 pt-12 md:pt-16 space-y-16">
        {visibleSections.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-10 text-center space-y-4">
            <p className="font-shout text-3xl text-[var(--night)]">
              NO MATCHES FOR “{query}”
            </p>
            <p className="text-sm text-[var(--muted-on-light)]">
              Try searching for chocolate, paan, brownie, pizza, or shake, or
              reset to browse the full counter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="rounded-full bg-[var(--night)] px-5 py-2.5 font-led text-xs text-[var(--buttercream)] hover:bg-[var(--cherry)] transition-colors cursor-pointer"
            >
              SHOW ALL 30 ITEMS
            </button>
          </div>
        ) : (
          visibleSections.map(({ category, meta, items }) => (
            <div key={category} className="space-y-6">
              {/* Category Header */}
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-end sm:text-left justify-between gap-3 border-b-2 border-[var(--night)] pb-4">
                <div className="space-y-1">
                  <span className="font-led text-[11px] tracking-[0.18em] text-[var(--cherry)]">
                    BOARD {meta.code}
                  </span>
                  <h2 className="font-shout text-4xl sm:text-5xl text-[var(--night)]">
                    {category}
                  </h2>
                  <p className="text-sm text-[var(--muted-on-light)]">
                    {meta.subtitle}
                  </p>
                </div>
                {meta.note && (
                  <span className="self-center sm:self-auto rounded-md border border-[var(--night)]/20 bg-[#FFFBF4] px-3 py-1 font-led text-[10px] tracking-[0.14em] text-[var(--night)]">
                    {meta.note}
                  </span>
                )}
              </div>

              {/* Editorial Price-List Rows */}
              <div className="divide-y divide-[var(--line-light)]">
                {items.map((item) => {
                  const preview = getPreviewImage(item);
                  const waUrl = siteConfig.contact.whatsappPrefill(
                    `Hi 7ven Heaven Cafe! I'd like to order:\n• Item: ${item.name} (${formatInrPrice(item)}${item.weightOrSize ? ` · ${item.weightOrSize}` : ""})\n• Pickup / Delivery from Civil Lines counter.`
                  );
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={(e) => {
                        setHoveredItem(item);
                        setPointer({ x: e.clientX, y: e.clientY });
                      }}
                      onMouseLeave={() => setHoveredItem(null)}
                      className="group flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left justify-between gap-3.5 sm:gap-5 py-5 transition-colors hover:bg-[var(--night)]/[0.03] -mx-3 px-3 rounded-lg"
                    >
                      <div className="flex flex-col items-center sm:flex-row sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                        {/* Small crisp thumbnail visible on mobile/tablet */}
                        <div className="lg:hidden h-16 w-16 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-lg border border-[var(--line-light)] bg-[#FFFBF4] p-1">
                          <img
                            src={preview.src}
                            alt={item.name}
                            loading="lazy"
                            className={`h-full w-full ${
                              preview.isCutout
                                ? "object-contain"
                                : "object-cover rounded"
                            }`}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-x-3 gap-y-1">
                            <h3 className="font-shout text-xl sm:text-2xl text-[var(--night)] group-hover:text-[var(--cherry)] transition-colors">
                              {item.name}
                            </h3>
                            {item.weightOrSize && (
                              <span className="font-led text-[10px] tracking-[0.12em] text-[var(--night)]/55">
                                [{item.weightOrSize}]
                              </span>
                            )}
                            {item.badge && (
                              <span className="font-scribble text-lg text-[var(--cherry)]">
                                ★ {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-sm text-[var(--muted-on-light)] max-w-2xl mx-auto sm:mx-0">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Dotted Leader (Desktop) */}
                      <div
                        aria-hidden="true"
                        className="hidden xl:block flex-1 max-w-[160px] border-b border-dotted border-[var(--night)]/30"
                      />

                      {/* Price + 1-Click WhatsApp */}
                      <div className="flex items-center justify-center sm:justify-end gap-4 shrink-0">
                        <span className="font-led text-base sm:text-lg text-[var(--night)]">
                          {formatInrPrice(item)}
                        </span>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playPop()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--night)]/25 bg-[#FFFBF4] px-3.5 py-1.5 font-led text-[10px] tracking-[0.12em] text-[var(--night)] hover:border-[var(--cherry)] hover:bg-[var(--cherry)] hover:text-[var(--buttercream)] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          ORDER
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
