"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { assets } from "@/config/assets";
import { LiftDisplay } from "./chrome/LiftDisplay";
import { LiftMenuOverlay } from "./LiftMenuOverlay";
import { IcingButton } from "./ui/IcingButton";
import {
  scrollToTarget,
  useLiftFloor,
} from "@/lib/motion/MotionProvider";
import {
  showToast,
  toggleMidnightMode,
  useMidnightMode,
} from "@/lib/motion/floorStore";
import { useIstClock } from "@/lib/motion/useIstClock";
import { playPop, toggleSound, useSoundEnabled } from "@/lib/motion/sound";

const NAV_LINKS = [
  { label: "MENU", href: "/menu" },
  { label: "CATERING", href: "/catering" },
  { label: "VISIT", href: "/visit" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu, closeMenu } = useLiftFloor();
  const soundOn = useSoundEnabled();
  const { isMidnight } = useMidnightMode();
  const clock = useIstClock();
  const [scrolled, setScrolled] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setOverLight(pathname === "/menu" || (pathname === "/legal" && y > 260));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isLightMode = overLight && !menuOpen;

  const headerSurface = !scrolled
    ? isLightMode
      ? "bg-transparent border-b border-[var(--line-light)] text-[#150D18]"
      : "bg-transparent border-b border-transparent text-[var(--buttercream)]"
    : isLightMode
      ? "backdrop-blur-md bg-[#F6EAD7]/92 border-b border-[var(--line-light)] text-[#150D18]"
      : "backdrop-blur-md bg-[#150D18]/85 border-b border-[var(--line-dark)] text-[var(--buttercream)]";

  const iconBtnTone = isLightMode
    ? "text-[#150D18]/80 hover:text-[#150D18] hover:bg-[#150D18]/8 border-transparent"
    : "text-[var(--buttercream)]/80 hover:text-[var(--halo)] hover:bg-white/[0.06] border-transparent";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[64px] md:h-[72px] transition-[background-color,border-color,color] duration-300 ${headerSurface}`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            onClick={() => playPop()}
            aria-label="7ven Heaven Cafe Home"
            className="group inline-flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
          >
            <img
              src={assets.brand.markSvg}
              alt="7ven Heaven"
              className="h-8 w-8 sm:hidden"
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

          <div className="flex items-center gap-5 lg:gap-7">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 lg:gap-7"
            >
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => playPop()}
                    aria-current={active ? "page" : undefined}
                    className={`relative font-data text-[11px] lg:text-xs tracking-[0.18em] transition-colors ${
                      active
                        ? isLightMode
                          ? "text-[var(--cherry)]"
                          : "text-[var(--halo)]"
                        : isLightMode
                          ? "text-[#150D18]/80 hover:text-[#150D18]"
                          : "text-[var(--buttercream)]/85 hover:text-[var(--halo)]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[var(--cherry)]"
                      />
                    )}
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
            <button
              type="button"
              onClick={() => {
                playPop();
                toggleMidnightMode();
              }}
              aria-label={
                isMidnight
                  ? "Switch to After Hours lighting"
                  : "Switch to Midnight Mode"
              }
              title={isMidnight ? "Midnight Mode ON" : "Toggle Midnight Mode"}
              className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${iconBtnTone}`}
            >
              {isMidnight ? (
                <Sun className="w-[17px] h-[17px] text-[var(--halo)]" />
              ) : (
                <Moon className="w-[17px] h-[17px]" />
              )}
            </button>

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
              className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${iconBtnTone}`}
            >
              {soundOn ? (
                <Volume2 className="w-[17px] h-[17px] text-[var(--halo)]" />
              ) : (
                <VolumeX className="w-[17px] h-[17px]" />
              )}
            </button>

            <div
              className={`hidden xl:inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 font-data text-[11px] tracking-[0.1em] transition-colors ${
                isLightMode
                  ? "border-[var(--line-light)] bg-[#150D18]/[0.04] text-[#150D18]/85"
                  : "border-[var(--line-dark)] bg-white/[0.03] text-[var(--buttercream)]/85"
              }`}
            >
              {clock.isLastCall && (
                <span
                  aria-hidden="true"
                  className="candle-flicker inline-block text-xs leading-none"
                >
                  🕯️
                </span>
              )}
              <span className={clock.isLastCall ? "text-[var(--halo)]" : ""}>
                {clock.countdownText}
              </span>
            </div>

            {pathname === "/" ? (
              <IcingButton
                type="button"
                onClick={() => scrollToTarget("#order-cake", -72)}
                variant="cherry"
                className="px-3.5 sm:px-5 py-2 text-xs sm:text-[13px] whitespace-nowrap"
              >
                <span>Order a cake</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </IcingButton>
            ) : (
              <IcingButton
                href="/#order-cake"
                variant="cherry"
                className="px-3.5 sm:px-5 py-2 text-xs sm:text-[13px] whitespace-nowrap"
              >
                <span>Order a cake</span>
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
              className={`inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                isLightMode
                  ? "border-[var(--line-light)] text-[#150D18]"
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
