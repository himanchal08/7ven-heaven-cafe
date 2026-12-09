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
  "Classic Cakes": "500G · 1 KG AVAILABLE",
  "Exotic Cakes": "500G · SIGNATURE LINEUP",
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
  if (item.image.includes("/wonders/") || item.image.includes("/hero/")) {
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
  const [flippedPriceId, setFlippedPriceId] = useState<string | null>(null);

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

  const buildOrderUrl = (item: MenuItem) =>
    siteConfig.contact.whatsappPrefill(
      `Hi 7ven Heaven Cafe! I'd like to order:\n• Item: ${item.name} (${formatInrPrice(item)}${item.weightOrSize ? ` · ${item.weightOrSize}` : ""})\n• Pickup / Delivery from Civil Lines counter.`
    );

  return (
    <section
      aria-label="7ven Heaven Price Board"
      className="relative bg-[var(--buttercream)] text-[#150D18] pb-20 md:pb-28"
    >
      <div className="sticky top-[64px] md:top-[72px] z-30 bg-[var(--buttercream)]/95 backdrop-blur-md border-y border-dashed border-[#150D18]/22">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="no-scrollbar flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {MENU_CATEGORIES.map((category, idx) => {
              const isActive = activeCategory === category;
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
                    className={`relative shrink-0 px-2 py-2 font-data text-[11px] tracking-[0.14em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#150D18] font-semibold"
                        : "text-[#150D18]/60 hover:text-[#150D18]"
                    }`}
                  >
                    {TAB_LABELS[category]}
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
                      className="text-[#150D18]/30 select-none text-xs"
                    >
                      ·
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 xl:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#150D18]/50"
              strokeWidth={2}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter flavours or bites..."
              aria-label="Filter flavours or bites"
              className="w-full border-b border-[#150D18]/30 bg-transparent pl-6 pr-7 py-1.5 font-data text-xs tracking-[0.04em] text-[#150D18] placeholder:text-[#150D18]/45 focus:border-[var(--cherry)] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#150D18]/55 hover:text-[#150D18] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-10 md:pt-14">
        {visibleSections.length === 0 ? (
          <div className="mx-auto max-w-md border border-[#150D18]/20 bg-[#FFFBF4] rounded-xl p-10 text-center space-y-4">
            <p className="font-shout text-3xl text-[#150D18]">
              NO MATCHES FOR “{query}”
            </p>
            <p className="text-sm text-[var(--muted-on-light)]">
              Try searching for chocolate, paan, brownie, pizza, or shake.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="rounded-full bg-[#150D18] px-5 py-2.5 font-data text-xs tracking-[0.12em] text-[var(--buttercream)] hover:bg-[var(--cherry)] transition-colors cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            <div className="lg:col-span-7 space-y-12">
              {visibleSections.map(({ category, note, items }) => (
                <div key={category} className="space-y-2">
                  <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-between gap-1 pb-3 border-b border-[#150D18]/25 text-center sm:text-left">
                    <h2 className="font-shout text-3xl sm:text-4xl text-[#150D18]">
                      {category}
                    </h2>
                    <span className="font-data text-[10px] tracking-[0.16em] text-[#150D18]/55">
                      {note}
                    </span>
                  </div>

                  <div>
                    {items.map((item) => {
                      const isSelected = activeItem.id === item.id;
                      const isMobileExpanded = expandedMobileId === item.id;
                      const cake = isCakeItem(item);
                      const isPriceFlipped = cake && flippedPriceId === item.id;
                      const rowPreview = getPreviewAsset(item);

                      return (
                        <div
                          key={item.id}
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          className={`group border-b transition-colors duration-200 ${
                            isSelected
                              ? "border-[var(--cherry)] border-b-2"
                              : "border-[#150D18]/22 hover:border-[var(--cherry)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 sm:gap-3 py-4">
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
                              className="flex flex-1 min-w-0 items-baseline text-left gap-2 cursor-pointer focus-visible:outline-none"
                            >
                              <img
                                src="/assets/svgs/icon-eggless-veg.svg"
                                alt="100% Eggless"
                                className="w-3.5 h-3.5 shrink-0 self-center"
                              />
                              <span
                                className={`font-body text-[15px] sm:text-lg font-semibold leading-snug transition-colors ${
                                  isSelected
                                    ? "text-[#150D18]"
                                    : "text-[#150D18]/90 group-hover:text-[#150D18]"
                                }`}
                              >
                                {item.name}
                              </span>
                              {item.weightOrSize && (
                                <span className="hidden sm:inline font-data text-[10px] tracking-[0.08em] text-[#150D18]/50 shrink-0">
                                  {item.weightOrSize}
                                </span>
                              )}

                              <span
                                aria-hidden="true"
                                className="hidden sm:block flex-1 border-b border-dotted border-[#150D18]/38 mx-2 mb-1"
                              />
                            </button>

                            <div className="flex items-center gap-3 shrink-0">
                              <span
                                onMouseEnter={() =>
                                  cake && setFlippedPriceId(item.id)
                                }
                                onMouseLeave={() => setFlippedPriceId(null)}
                                className="font-data text-sm sm:text-base font-semibold text-[#150D18] tabular-nums whitespace-nowrap"
                              >
                                {isPriceFlipped
                                  ? "~8 slices"
                                  : formatInrPrice(item)}
                              </span>

                              <a
                                href={buildOrderUrl(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playPop()}
                                className="hidden lg:inline-flex items-center gap-1 font-data text-[10px] tracking-[0.12em] text-[var(--cherry)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity hover:underline underline-offset-4"
                              >
                                WhatsApp →
                              </a>

                              <button
                                type="button"
                                aria-label={`Toggle details for ${item.name}`}
                                onClick={() => {
                                  playPop();
                                  setExpandedMobileId((prev) =>
                                    prev === item.id ? null : item.id
                                  );
                                }}
                                className="lg:hidden p-1 text-[#150D18]/60"
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform duration-200 ${
                                    isMobileExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            </div>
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
                                          : "object-cover rounded-xl border border-[#150D18]/15"
                                      }`}
                                    />
                                  </div>
                                  <p className="text-sm text-[var(--muted-on-light)] max-w-sm leading-relaxed">
                                    {item.description}
                                  </p>
                                  <div className="flex items-center gap-3">
                                    {item.weightOrSize && (
                                      <span className="font-data text-[10px] tracking-[0.12em] text-[#150D18]/60">
                                        {item.weightOrSize.toUpperCase()}
                                      </span>
                                    )}
                                    <a
                                      href={buildOrderUrl(item)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => playPop()}
                                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cherry)] px-4 py-1.5 font-data text-[11px] tracking-[0.12em] text-[var(--buttercream)]"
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

            <aside
              aria-label="Selected dish preview"
              className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[144px]"
            >
              <div
                data-cursor="taste →"
                className="overflow-hidden border border-[#150D18]/18 bg-[#FAF0DE] shadow-[0_24px_56px_-30px_rgba(21,13,24,0.32)]"
              >
                <div className="flex items-center justify-between border-b border-[#150D18]/14 px-5 py-3 font-data text-[10px] tracking-[0.16em] text-[#150D18]/65">
                  <span>{activeItem.category.toUpperCase()}</span>
                  <span>
                    {(activeItem.weightOrSize || "PREPARED FRESH").toUpperCase()}
                  </span>
                </div>

                <div
                  className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center"
                  style={{
                    background: activePreview.isCutout
                      ? "radial-gradient(circle at 50% 54%, #FFFBF2 0%, #EFE0C6 70%, #E6D3B3 100%)"
                      : "#150D18",
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.id}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 1.04 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.98 }
                      }
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="relative h-full w-full flex items-center justify-center"
                    >
                      {activePreview.isCutout ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-8 w-56 rounded-full"
                            style={{
                              background:
                                "radial-gradient(ellipse, rgba(21,13,24,0.24) 0%, transparent 72%)",
                            }}
                          />
                          <img
                            src={activePreview.src}
                            alt={activeItem.name}
                            draggable={false}
                            className="relative z-10 h-[84%] w-[84%] object-contain"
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

                <div className="border-t border-[#150D18]/14 p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-whisper text-3xl leading-[1.18] text-[#150D18]">
                      {activeItem.name}
                    </h3>
                    <span className="font-data text-lg font-semibold text-[#150D18] shrink-0 tabular-nums">
                      {formatInrPrice(activeItem)}
                    </span>
                  </div>

                  <p className="text-sm text-[#150D18]/72 leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-[#150D18]/18">
                    <span className="inline-flex items-center gap-1.5 font-data text-[10px] tracking-[0.14em] text-[#150D18]/60">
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
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--cherry)] px-5 py-2 font-data text-[11px] tracking-[0.12em] text-[var(--buttercream)] hover:bg-[#150D18] transition-colors"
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
