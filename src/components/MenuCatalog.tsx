"use client";

import React, { useMemo, useRef, useState } from "react";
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
  const stageTiltRef = useRef<HTMLDivElement>(null);

  const handlePreviewMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageTiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 16).toFixed(2);
    const ry = (px * 18).toFixed(2);
    stageTiltRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(18px) scale(1.06)`;
  };

  const handlePreviewMouseLeave = () => {
    if (!stageTiltRef.current) return;
    stageTiltRef.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
  };

  const buildOrderUrl = (item: MenuItem) =>
    siteConfig.contact.whatsappPrefill(
      `Hi 7ven Heaven Cafe! I'd like to order:\n• Item: ${item.name} (${formatInrPrice(item)}${item.weightOrSize ? ` · ${item.weightOrSize}` : ""})\n• Pickup / Delivery from Civil Lines counter.`
    );

  return (
    <section
      aria-label="7ven Heaven Price Board"
      className="relative bg-[var(--buttercream)] text-night pb-20 md:pb-28"
    >
      <div className="sticky top-[64px] md:top-[72px] z-30 bg-[var(--buttercream)]/95 backdrop-blur-md border-y border-dashed border-night/22">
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
                    className={`relative shrink-0 px-2.5 py-2 font-data text-lg leading-none tracking-[0.06em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-night"
                        : "text-night/60 hover:text-night"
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
                      className="text-night/30 select-none text-xs"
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
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-night/50"
              strokeWidth={2}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter flavours or bites..."
              aria-label="Filter flavours or bites"
              className="w-full border-b border-night/30 bg-transparent pl-6 pr-7 py-1.5 font-body text-sm font-semibold text-night placeholder:text-night/45 focus:border-[var(--cherry)] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-night/55 hover:text-night cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-10 md:pt-14">
        {visibleSections.length === 0 ? (
          <div className="mx-auto max-w-md border border-night/20 bg-[#FFFBF4] rounded-xl p-10 text-center space-y-4">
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
            <div className="lg:col-span-7 space-y-12">
              {visibleSections.map(({ category, note, items }) => (
                <div key={category} className="space-y-2">
                  <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-between gap-1 pb-3 border-b border-night/25 text-center sm:text-left">
                    <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-night">
                      {category}
                    </h2>
                    <span className="font-data text-lg leading-none tracking-[0.08em] text-night/60">
                      {note}
                    </span>
                  </div>

                  <div>
                    {items.map((item) => {
                      const isSelected = activeItem.id === item.id;
                      const isMobileExpanded = expandedMobileId === item.id;
                      const cake = isCakeItem(item);
                      const rowPreview = getPreviewAsset(item);

                      return (
                        <div
                          key={item.id}
                          data-selected={isSelected ? "true" : "false"}
                          data-cake={cake ? "true" : "false"}
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          className="menu-row-link group"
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
                              className="flex flex-1 min-w-0 items-baseline text-left gap-2.5 cursor-pointer"
                            >
                              <img
                                src="/assets/svgs/icon-eggless-veg.svg"
                                alt="100% Eggless"
                                className="w-3.5 h-3.5 shrink-0 self-center"
                              />
                              <span
                                className={`menu-row-title text-base sm:text-lg leading-[1.28] ${
                                  isSelected
                                    ? "text-[var(--cherry)]"
                                    : "text-night"
                                }`}
                              >
                                {item.name}
                              </span>
                              {item.weightOrSize && (
                                <span className="hidden sm:inline font-data text-base leading-none tracking-[0.05em] text-night/55 shrink-0">
                                  {item.weightOrSize}
                                </span>
                              )}

                              <span
                                aria-hidden="true"
                                className="hidden sm:block flex-1 border-b border-dotted border-night/38 mx-2 mb-1"
                              />
                            </button>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className="menu-row-price-wrap font-data text-[1.6rem] leading-none text-night tabular-nums">
                                {cake ? (
                                  <span className="menu-row-price-flip">
                                    <span className="menu-row-price-face">
                                      {formatInrPrice(item)}
                                    </span>
                                    <span
                                      aria-hidden="true"
                                      className="menu-row-price-face menu-row-price-back text-[1.25rem]"
                                    >
                                      ~8 slices
                                    </span>
                                  </span>
                                ) : (
                                  <span className="whitespace-nowrap">
                                    {formatInrPrice(item)}
                                  </span>
                                )}
                              </span>

                              <a
                                href={buildOrderUrl(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playPop()}
                                className="hidden lg:inline-flex items-center gap-1 link-icing link-icing-light text-sm text-[var(--cherry)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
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
                                className="lg:hidden p-1 text-night/60"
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
                                          : "object-cover rounded-xl border border-night/15"
                                      }`}
                                    />
                                  </div>
                                  <p className="text-sm text-[var(--muted-on-light)] max-w-sm leading-relaxed">
                                    {item.description}
                                  </p>
                                  <div className="flex items-center gap-3">
                                    {item.weightOrSize && (
                                      <span className="font-data text-base leading-none tracking-[0.06em] text-night/65">
                                        {item.weightOrSize.toUpperCase()}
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

            <aside
              aria-label="Selected dish preview"
              className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[144px]"
            >
              <div
                data-cursor="taste →"
                className="group overflow-hidden border border-night/18 bg-[#FAF0DE] transition-colors duration-500 hover:border-[var(--halo)] shadow-[0_24px_56px_-30px_rgba(21,13,24,0.32)]"
              >
                <div className="flex items-center justify-between border-b border-night/14 px-5 py-3 font-data text-base leading-none tracking-[0.08em] text-night/70">
                  <span>{activeItem.category.toUpperCase()}</span>
                  <span>
                    {(activeItem.weightOrSize || "PREPARED FRESH").toUpperCase()}
                  </span>
                </div>

                <div
                  onMouseMove={handlePreviewMouseMove}
                  onMouseLeave={handlePreviewMouseLeave}
                  className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center [perspective:950px]"
                  style={{
                    background: activePreview.isCutout
                      ? "radial-gradient(circle at 50% 54%, #FFFBF2 0%, #EFE0C6 70%, #E6D3B3 100%)"
                      : "#150D18",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                    style={{ background: previewTheme.hoverGradient }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-90"
                    style={{ background: previewTheme.spotGlow }}
                  />

                  <img
                    src={previewTheme.garnishes[0]}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute top-4 left-5 z-20 w-14 h-14 object-contain opacity-0 scale-50 -rotate-12 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-6 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
                  />
                  <img
                    src={previewTheme.garnishes[1]}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute top-5 right-5 z-20 w-12 h-12 object-contain opacity-0 scale-50 rotate-12 transition-all duration-500 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
                  />
                  <img
                    src={previewTheme.garnishes[2]}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute bottom-4 right-6 z-20 w-14 h-14 object-contain opacity-0 scale-50 rotate-6 transition-all duration-500 delay-100 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:rotate-12 drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
                  />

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
                      className="relative z-10 h-full w-full flex items-center justify-center"
                    >
                      <div
                        ref={stageTiltRef}
                        className="relative h-full w-full flex items-center justify-center transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d]"
                      >
                        {activePreview.isCutout ? (
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-8 w-56 rounded-full transition-transform duration-300 group-hover:scale-110"
                              style={{
                                background:
                                  "radial-gradient(ellipse, rgba(21,13,24,0.34) 0%, transparent 72%)",
                              }}
                            />
                            <img
                              src={activePreview.src}
                              alt={activeItem.name}
                              draggable={false}
                              className="relative z-10 h-[84%] w-[84%] object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.32)]"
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
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="border-t border-night/14 p-6 space-y-4">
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

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-night/18">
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
