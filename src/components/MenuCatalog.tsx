"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Search, X } from "lucide-react";
import {
  formatInrPrice,
  MENU_CATEGORIES,
  siteConfig,
  type MenuCategory,
  type MenuItem,
} from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { getDishHoverTheme } from "@/lib/dishHoverTheme";
import { playPop } from "@/lib/motion/sound";

const TAB_LABELS: Record<"All" | MenuCategory, string> = {
  All: "ALL",
  "Classic Cakes": "CLASSIC CAKES",
  "Exotic Cakes": "EXOTIC CAKES",
  "Pastries & Brownies": "BROWNIES & PASTRIES",
  "Ice Cream": "ICE CREAM",
  "Café Savouries": "CAFÉ SAVOURIES",
  "Shakes & Coffee": "SHAKES & COFFEE",
};

const CATEGORY_NOTES: Record<MenuCategory, string> = {
  "Classic Cakes": "500G · ~8 SLICES · 1 KG ON ORDER",
  "Exotic Cakes": "500G · ~8 SLICES · SIGNATURE",
  "Pastries & Brownies": "WARMED ON CUE",
  "Ice Cream": "SCOOPS & SUNDAES",
  "Café Savouries": "HOT FROM THE OVEN",
  "Shakes & Coffee": "BLENDED FRESH",
};

function getPreviewAsset(item: MenuItem): { src: string; isCutout: boolean } {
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
  if (
    item.image.includes("/wonders/") ||
    item.image.includes("/hero/") ||
    item.image.includes("/garnish/")
  ) {
    return { src: item.image, isCutout: true };
  }
  return {
    src: item.image || assets.three.heroSlice.fallbackImage,
    isCutout: false,
  };
}

function isCakeItem(item: MenuItem): boolean {
  return (
    item.category === "Classic Cakes" || item.category === "Exotic Cakes"
  );
}

function formatWeightLabel(item: MenuItem): string | null {
  if (isCakeItem(item)) {
    return item.weightOrSize ? `${item.weightOrSize} · ~8 slices` : "~8 slices";
  }
  return item.weightOrSize ?? null;
}

export function MenuCatalog() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<"All" | MenuCategory>(
    "All"
  );
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>(
    siteConfig.menu.find((m) => m.id === "triple-chocolate")?.id ??
      siteConfig.menu[0].id
  );
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | MenuCategory, number> = {
      All: siteConfig.menu.length,
      "Classic Cakes": 0,
      "Exotic Cakes": 0,
      "Pastries & Brownies": 0,
      "Ice Cream": 0,
      "Café Savouries": 0,
      "Shakes & Coffee": 0,
    };
    for (const item of siteConfig.menu) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    const categories: MenuCategory[] =
      activeCategory === "All"
        ? (MENU_CATEGORIES.filter((c) => c !== "All") as MenuCategory[])
        : [activeCategory];

    return categories
      .map((cat) => ({
        category: cat,
        note: CATEGORY_NOTES[cat],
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

  const flatVisible = useMemo(
    () => visibleSections.flatMap((s) => s.items),
    [visibleSections]
  );

  const activeItem =
    flatVisible.find((i) => i.id === activeId) ??
    flatVisible[0] ??
    siteConfig.menu[0];

  const activePreview = getPreviewAsset(activeItem);
  const previewTheme = getDishHoverTheme(
    `${activeItem.id} ${activeItem.name} ${activeItem.category} ${activeItem.description}`
  );

  const handleSearchChange = (value: string) => {
    setQuery(value);
    if (value.trim() && activeCategory !== "All") {
      setActiveCategory("All");
    }
  };

  const buildOrderUrl = (item: MenuItem) =>
    siteConfig.contact.whatsappPrefill(
      `Hi 7ven Heaven Cafe! I'd like to order:\n• Item: ${item.name} (${formatInrPrice(item)}${item.weightOrSize ? ` · ${item.weightOrSize}` : ""})\n• Pickup / Delivery from Civil Lines counter.`
    );

  const activeMetaLabel = formatWeightLabel(activeItem) ?? "PREPARED FRESH";

  return (
    <section
      aria-label="7ven Heaven Price Board"
      className="relative bg-[var(--buttercream)] text-night pb-16 md:pb-24"
    >
      {/* Mobile-only non-sticky search so the sticky bar stays slim while scrolling */}
      <div className="lg:hidden mx-auto max-w-[1440px] px-5 sm:px-8 pb-3">
        <div className="relative w-full rounded-full bg-night/[0.05] px-4 transition-shadow focus-within:ring-2 focus-within:ring-[var(--cherry)]/30">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-night/55"
            strokeWidth={2}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search flavours, brownies, pizzas, shakes..."
            aria-label="Search flavours or bites"
            className="w-full bg-transparent pl-7 pr-7 py-2.5 font-body text-sm font-semibold text-night placeholder:text-night/45 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-night/60 hover:text-night cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Slim sticky category rail (inline search added on desktop lg+) */}
      <div className="sticky top-[64px] md:top-[72px] z-30 bg-[var(--buttercream)]/92 backdrop-blur-md shadow-[0_12px_28px_-22px_rgba(21,13,24,0.22)]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-2.5 lg:py-3 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="no-scrollbar flex items-center gap-1.5 sm:gap-2 overflow-x-auto w-full lg:w-auto"
          >
            {MENU_CATEGORIES.map((category, idx) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category];
              return (
                <React.Fragment key={category}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      playPop();
                      setActiveCategory(category);
                    }}
                    className={`relative shrink-0 px-2.5 py-2 font-data text-lg leading-none tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "text-night"
                        : "text-night/60 hover:text-night"
                    }`}
                  >
                    <span>{TAB_LABELS[category]}</span>
                    <span className="ml-1 text-sm text-night/45">({count})</span>
                    {isActive && (
                      <motion.span
                        layoutId="menuCategoryUnderline"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 460, damping: 36 }
                        }
                        className="absolute inset-x-1 bottom-0 flex items-center justify-center"
                      >
                        <span className="block h-[2px] w-full bg-[var(--cherry)]" />
                        <span className="absolute h-2 w-2 rounded-full bg-[var(--cherry)]" />
                      </motion.span>
                    )}
                  </button>
                  {idx < MENU_CATEGORIES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-night/30 select-none text-xs"
                    >
                      ·
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="hidden lg:block relative w-64 xl:w-72 shrink-0 rounded-full bg-night/[0.05] px-3.5 transition-shadow focus-within:ring-2 focus-within:ring-[var(--cherry)]/30">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-night/50"
              strokeWidth={2}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Filter flavours or bites..."
              aria-label="Filter flavours or bites"
              className="w-full bg-transparent pl-6 pr-6 py-2 font-body text-sm font-semibold text-night placeholder:text-night/45 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-night/55 hover:text-night cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-8 md:pt-12">
        {visibleSections.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl bg-night/[0.04] p-8 sm:p-10 text-center space-y-4">
            <p className="font-display text-2xl sm:text-3xl leading-[1.15] text-night">
              NO MATCHES FOR “{query}”
            </p>
            <p className="text-sm text-prose-light">
              Try searching for chocolate, paan, brownie, pizza, or shake.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="btn-cherry-icing px-5 py-2.5 text-sm"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            <div className="lg:col-span-7 space-y-10 sm:space-y-12">
              {visibleSections.map(({ category, note, items }) => (
                <div key={category} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-2 pb-2 text-center sm:text-left">
                    <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-night">
                      {category}
                    </h2>
                    <span className="rounded-full bg-night/[0.055] px-3.5 py-1 font-data text-sm sm:text-base leading-none tracking-[0.08em] text-night/70">
                      {note}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {items.map((item) => {
                      const isSelected = activeItem.id === item.id;
                      const isMobileExpanded = expandedMobileId === item.id;
                      const rowPreview = getPreviewAsset(item);
                      const weightLabel = formatWeightLabel(item);

                      return (
                        <div
                          key={item.id}
                          data-selected={isSelected ? "true" : "false"}
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          className={`menu-row-link group px-3 sm:px-4 transition-colors ${
                            isSelected
                              ? "bg-[var(--cherry)]/[0.065]"
                              : "hover:bg-night/[0.035]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 sm:gap-3 py-3 sm:py-3.5">
                            <button
                              type="button"
                              onClick={() => {
                                playPop();
                                setActiveId(item.id);
                                setExpandedMobileId((prev) =>
                                  prev === item.id ? null : item.id
                                );
                              }}
                              aria-expanded={isMobileExpanded}
                              className="flex flex-1 min-w-0 items-center justify-between text-left gap-3 cursor-pointer"
                            >
                              <span className="flex items-center min-w-0 gap-2.5">
                                <img
                                  src="/assets/svgs/icon-eggless-veg.svg"
                                  alt="100% Eggless"
                                  className="w-3.5 h-3.5 shrink-0"
                                />
                                <span className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                  <span
                                    className={`menu-row-title text-base sm:text-lg leading-[1.28] ${
                                      isSelected
                                        ? "text-[var(--cherry)]"
                                        : "text-night"
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                  {weightLabel && (
                                    <span className="hidden sm:inline font-data text-sm leading-none tracking-[0.05em] text-night/55 shrink-0">
                                      {weightLabel.toUpperCase()}
                                    </span>
                                  )}
                                </span>
                              </span>

                              <span className="flex items-center gap-1.5 shrink-0">
                                <span className="font-data text-2xl sm:text-[1.6rem] leading-none text-night tabular-nums">
                                  {formatInrPrice(item)}
                                </span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`lg:hidden w-4 h-4 shrink-0 text-night/55 transition-transform duration-200 ${
                                    isMobileExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </span>
                            </button>

                            <a
                              href={buildOrderUrl(item)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => playPop()}
                              className="hidden lg:inline-flex shrink-0 items-center gap-1 link-icing link-icing-light text-sm text-[var(--cherry)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity ml-2"
                            >
                              WhatsApp →
                            </a>
                          </div>

                          <AnimatePresence initial={false}>
                            {isMobileExpanded && (
                              <motion.div
                                initial={
                                  prefersReduced
                                    ? false
                                    : { height: 0, opacity: 0 }
                                }
                                animate={{ height: "auto", opacity: 1 }}
                                exit={
                                  prefersReduced
                                    ? undefined
                                    : { height: 0, opacity: 0 }
                                }
                                transition={{
                                  duration: 0.24,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="lg:hidden overflow-hidden"
                              >
                                <div className="pb-5 pt-1 flex flex-col items-center text-center gap-3.5">
                                  <div className="h-32 w-32 flex items-center justify-center overflow-hidden rounded-xl">
                                    <img
                                      src={rowPreview.src}
                                      alt={item.name}
                                      loading="lazy"
                                      className={`h-full w-full ${
                                        rowPreview.isCutout
                                          ? "object-contain"
                                          : "object-cover rounded-xl border border-night/15"
                                      }`}
                                    />
                                  </div>
                                  <p className="text-sm text-[var(--muted-on-light)] max-w-sm leading-relaxed">
                                    {item.description}
                                  </p>
                                  <div className="flex flex-wrap items-center justify-center gap-3">
                                    {weightLabel && (
                                      <span className="font-data text-base leading-none tracking-[0.06em] text-night/65">
                                        {weightLabel.toUpperCase()}
                                      </span>
                                    )}
                                    <a
                                      href={buildOrderUrl(item)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => playPop()}
                                      className="btn-cherry-icing px-4 py-1.5 text-xs"
                                    >
                                      <span>Order on WhatsApp</span>
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Clean sticky preview card */}
            <aside
              aria-label="Selected dish preview"
              className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[136px]"
            >
              <div
                data-cursor="taste →"
                className="overflow-hidden rounded-3xl bg-night/[0.04] shadow-[0_24px_56px_-28px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between px-6 py-3.5 font-data text-base leading-none tracking-[0.08em] text-night/70">
                  <span>{activeItem.category.toUpperCase()}</span>
                  <span>{activeMetaLabel.toUpperCase()}</span>
                </div>

                <div
                  className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center"
                  style={{
                    background: activePreview.isCutout
                      ? previewTheme.hoverGradient
                      : "var(--night)",
                  }}
                >
                  {activePreview.isCutout && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-85"
                      style={{ background: previewTheme.spotGlow }}
                    />
                  )}

                  {activePreview.isCutout && (
                    <>
                      <div
                        aria-hidden="true"
                        style={{ animationDuration: "4.4s", animationDelay: "0s" }}
                        className="pointer-events-none absolute top-4 left-5 z-20 animate-float-slow"
                      >
                        <img
                          src={previewTheme.garnishes[0]}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="w-12 h-12 object-contain opacity-90 -rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        style={{ animationDuration: "5.2s", animationDelay: "1.1s" }}
                        className="pointer-events-none absolute bottom-4 right-5 z-20 animate-float-slow"
                      >
                        <img
                          src={previewTheme.garnishes[1]}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="w-12 h-12 object-contain opacity-90 rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
                        />
                      </div>
                    </>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.id}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.96 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 h-full w-full flex items-center justify-center"
                    >
                      {activePreview.isCutout ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-8 w-52 rounded-full"
                            style={{
                              background:
                                "radial-gradient(ellipse, rgba(0,0,0,0.38) 0%, transparent 72%)",
                            }}
                          />
                          <img
                            src={activePreview.src}
                            alt={activeItem.name}
                            draggable={false}
                            className="relative z-10 h-[82%] w-[82%] object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.32)]"
                          />
                        </>
                      ) : (
                        <img
                          src={activePreview.src}
                          alt={activeItem.name}
                          draggable={false}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl leading-[1.18] text-night">
                      {activeItem.name}
                    </h3>
                    <span className="font-data text-[1.75rem] leading-none text-night shrink-0 tabular-nums">
                      {formatInrPrice(activeItem)}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-prose-light leading-[1.72]">
                    {activeItem.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <span className="inline-flex items-center gap-1.5 font-data text-base leading-none tracking-[0.08em] text-night/65">
                      <img
                        src="/assets/svgs/icon-eggless-veg.svg"
                        alt="100% Eggless"
                        className="w-3.5 h-3.5"
                      />
                      100% EGGLESS
                    </span>

                    <a
                      href={buildOrderUrl(activeItem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playPop()}
                      className="btn-cherry-icing px-5 py-2 text-xs sm:text-sm"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
