"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, TreePine, Volume2, VolumeX } from "lucide-react";
import { assets } from "@/config/assets";
import { LiftDisplay } from "./chrome/LiftDisplay";
import { IcingButton } from "./ui/IcingButton";
import {
  scrollToTarget,
  useLiftFloor,
} from "@/lib/motion/MotionProvider";
import {
  setSitePalette,
  showToast,
  useSitePalette,
} from "@/lib/motion/floorStore";
import { getPaletteSpec, type SitePaletteId } from "@/config/themes";
import { useIstClock } from "@/lib/motion/useIstClock";
import { playPop, toggleSound, useSoundEnabled } from "@/lib/motion/sound";

const LiftMenuOverlay = dynamic(
  () => import("./LiftMenuOverlay").then((m) => m.LiftMenuOverlay),
  { ssr: false }
);

const NAV_LINKS = [
  { label: "MENU", href: "/menu" },
  { label: "CAKES", href: "/cakes" },
  { label: "CATERING", href: "/catering" },
  { label: "VISIT", href: "/visit" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu, closeMenu } = useLiftFloor();
  const soundOn = useSoundEnabled();
  const clock = useIstClock();
  const [scrolled, setScrolled] = useState(false);
  const [overLightSection, setOverLightSection] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const paletteId = useSitePalette();
  const isLightHero = getPaletteSpec(paletteId).isLightHero;

  const isLightRoute =
    pathname === "/menu" ||
    pathname === "/policies" ||
    pathname === "/legal" ||
    (isLightHero && pathname === "/");

  useEffect(() => {
    let rafId = 0;

    const syncSurface = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 60;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const lightSections = document.querySelectorAll<HTMLElement>(
        "main .surface-light"
      );
      let hit = false;
      for (const sec of lightSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 38 && rect.bottom > 38) {
          hit = true;
          break;
        }
      }
      setOverLightSection((prev) => (prev === hit ? prev : hit));
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncSurface);
    };

    syncSurface();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [pathname, paletteId]);

  const isLightMode = (overLightSection || (!scrolled && isLightRoute)) && !menuOpen;

  const headerSurface = !scrolled
    ? isLightMode
      ? "bg-transparent border-b border-[var(--line-light)] text-night"
      : "bg-transparent border-b border-transparent text-[var(--buttercream)]"
    : isLightMode
      ? "backdrop-blur-md bg-buttercream/92 border-b border-[var(--line-light)] text-night"
      : "backdrop-blur-md bg-night/85 border-b border-[var(--line-dark)] text-[var(--buttercream)]";

  const iconBtnTone = isLightMode
    ? "text-night/80 hover:text-night hover:bg-night/8 border-transparent"
    : "text-[var(--buttercream)]/80 hover:text-[var(--halo)] hover:bg-white/[0.06] border-transparent";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[64px] md:h-[72px] transition-[background-color,border-color,color] duration-300 ${
          isLightMode ? "surface-light " : ""
        }${headerSurface}`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-1.5 sm:gap-4 px-3 sm:px-6 lg:px-10">
          <Link
            href="/"
            onClick={() => playPop()}
            aria-label="7ven Heaven Cafe Home"
            className="group inline-flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
          >
            <img
              src={assets.brand.markSvg}
              alt="7ven Heaven"
              className="h-7 w-7 sm:hidden"
            />
            <img
              src={
                isLightMode
                  ? assets.brand.wordmarkDarkSvg
                  : assets.brand.wordmarkSvg
              }
              alt="7ven Heaven Cafe"
              className="hidden sm:block h-7 lg:h-8 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <div className="flex items-center gap-4 lg:gap-7">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-5 lg:gap-7"
            >
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => playPop()}
                    aria-current={active ? "page" : undefined}
                    className={`link-nav ${
                      active
                        ? isLightMode
                          ? "text-[var(--accent-light)]"
                          : "text-[var(--halo)]"
                        : isLightMode
                          ? "text-night/85 hover:text-night"
                          : "text-[var(--buttercream)]/88 hover:text-[var(--halo)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <LiftDisplay
              ref={triggerRef}
              onClick={toggleMenu}
              expanded={menuOpen}
              controlsId="lift-menu-overlay"
            />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3">
            <div
              role="group"
              aria-label="Theme mode"
              className={`inline-flex items-center rounded-md border p-0.5 transition-colors ${
                isLightMode
                  ? "border-[var(--line-light)] bg-night/[0.04]"
                  : "border-[var(--line-dark)] bg-white/[0.03]"
              }`}
            >
              {(
                [
                  { id: "light", label: "Light mode", toast: "Light Mode · Espresso & Pistachio", Icon: Sun },
                  { id: "dark", label: "Dark mode", toast: "Dark Mode · Whipped Butter & Blueberry", Icon: Moon },
                  { id: "christmas", label: "Christmas mode", toast: "Christmas Mode · Earl Grey & Fig", Icon: TreePine },
                ] as const
              ).map(({ id, label, toast, Icon }) => {
                const active = paletteId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      playPop();
                      setSitePalette(id as SitePaletteId, true);
                      showToast(toast);
                    }}
                    aria-label={label}
                    aria-pressed={active}
                    title={label}
                    className={`inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded transition-colors cursor-pointer ${
                      active
                        ? isLightMode
                          ? "bg-night text-[var(--buttercream)]"
                          : "bg-[var(--halo)] text-night"
                        : isLightMode
                          ? "text-night/70 hover:text-night"
                          : "text-[var(--buttercream)]/75 hover:text-[var(--halo)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = toggleSound();
                showToast(
                  next ? "Sound ON · Lift chimes active" : "Sound muted"
                );
              }}
              aria-label={
                soundOn ? "Mute sound effects" : "Enable sound effects"
              }
              title={soundOn ? "Audio ON" : "Audio OFF"}
              className={`inline-flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${iconBtnTone}`}
            >
              {soundOn ? (
                <Volume2
                  className={`w-[17px] h-[17px] ${
                    isLightMode ? "text-[var(--accent-light)]" : "text-[var(--halo)]"
                  }`}
                />
              ) : (
                <VolumeX className="w-[17px] h-[17px]" />
              )}
            </button>

            <div
              className={`hidden xl:inline-flex items-center gap-2 rounded-[6px] border px-3 py-1.5 font-data text-[1.125rem] leading-none tracking-[0.06em] transition-colors ${
                isLightMode
                  ? "border-[var(--line-light)] bg-night/[0.04] text-night/88"
                  : "border-[var(--line-dark)] bg-white/[0.03] text-[var(--buttercream)]/90"
              }`}
            >
              {clock.isLastCall && (
                <span
                  aria-hidden="true"
                  className="candle-flicker inline-block text-sm leading-none"
                >
                  🕯️
                </span>
              )}
              <span
                className={`leading-none ${
                  clock.isLastCall ? "text-[var(--halo)]" : ""
                }`}
              >
                {clock.countdownText}
              </span>
            </div>

            {pathname === "/" ? (
              <IcingButton
                type="button"
                onClick={() => scrollToTarget("#order-cake", -72)}
                variant="cherry"
                className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm whitespace-nowrap"
              >
                <span>
                  Order <span className="hidden sm:inline">a cake</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </IcingButton>
            ) : (
              <IcingButton
                href="/#order-cake"
                variant="cherry"
                className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm whitespace-nowrap"
              >
                <span>
                  Order <span className="hidden sm:inline">a cake</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </IcingButton>
            )}

            <button
              type="button"
              onClick={() => {
                playPop();
                toggleMenu();
              }}
              aria-expanded={menuOpen}
              aria-controls="lift-menu-overlay"
              aria-label="Open lift menu"
              className={`inline-flex md:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                isLightMode
                  ? "border-[var(--line-light)] text-night"
                  : "border-[var(--line-dark)] text-[var(--buttercream)]"
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <LiftMenuOverlay
        open={menuOpen}
        onClose={closeMenu}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
