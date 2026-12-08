"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { assets } from "@/config/assets";
import { LiftDisplay } from "./chrome/LiftDisplay";
import { FloorMenu } from "./chrome/FloorMenu";
import {
  showToast,
  toggleMidnightMode,
  useMidnightMode,
} from "@/lib/motion/floorStore";
import { playPop, toggleSound, useSoundEnabled } from "@/lib/motion/sound";

/**
 * Minimal Svarn-inspired floating After Hours top bar:
 * Brand Wordmark SVG (left) · Lift Floor Display (center) · Ambient toggles + MENU (right).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const soundOn = useSoundEnabled();
  const { isMidnight } = useMidnightMode();

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-7 md:px-10 py-3 sm:py-4">
          {/* Left: Uploaded Custom 7ven Heaven Brand Mark & Wordmark */}
          <Link
            href="/"
            onClick={() => playPop()}
            aria-label="7ven Heaven Cafe Home"
            className="pointer-events-auto group inline-flex items-center gap-2 rounded-md bg-[var(--night-deep)]/95 border border-[var(--line-dark)] px-2.5 sm:px-3 py-1.5 transition-colors hover:border-[var(--halo)]/60"
          >
            <img
              src={assets.brand.markSvg}
              alt="7ven Heaven"
              className="h-7 w-7 sm:hidden"
            />
            <img
              src={assets.brand.wordmarkSvg}
              alt="7ven Heaven Cafe"
              className="hidden sm:block h-7 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Lift Floor Readout */}
          <div className="pointer-events-auto">
            <LiftDisplay onClick={() => setMenuOpen(true)} />
          </div>

          {/* Right: Midnight Mode + Sound + Crisp MENU Button */}
          <div className="pointer-events-auto flex items-center gap-2">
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
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line-dark)] bg-[var(--night-deep)]/95 text-[var(--halo)] transition-colors hover:border-[var(--halo)] cursor-pointer"
            >
              {isMidnight ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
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
              title={soundOn ? "Sound ON" : "Sound OFF"}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line-dark)] bg-[var(--night-deep)]/95 text-[var(--buttercream)]/80 transition-colors hover:border-[var(--halo)] hover:text-[var(--halo)] cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-[var(--halo)]" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playPop();
                setMenuOpen(true);
              }}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="inline-flex h-9 items-center justify-center rounded-md border border-[var(--night)]/25 bg-[var(--buttercream)] px-3 sm:px-4 font-led text-xs tracking-[0.16em] text-[var(--night)] shadow-sm transition-all hover:bg-[var(--halo)] hover:border-[var(--halo)] active:scale-95 cursor-pointer"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      <FloorMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
