"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Copy } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { StackACake } from "@/components/game/StackACake";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playLiftDing, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";

interface FooterProps {
  topScallopColor?: string;
  showPreFooterCta?: boolean;
  showGame?: boolean;
  ctaHeading?: string;
  ctaBody?: string;
  ctaButtonLabel?: string;
  ctaButtonHref?: string;
}

const WORDMARK_CHARS = "7VEN HEAVEN".split("");

/**
 * Floor B1: "You've arrived."
 * Features the interactive Stack-a-Cake game, cursor-dodging giant wordmark,
 * Jhansi Fort skyline accent, copyable phone, and "Take the lift to G ↑".
 */
export function Footer({
  showGame = true,
}: FooterProps) {
  const handleBackToTop = () => {
    playLiftDing();
    scrollToTarget(0);
  };

  const handleCopyPhone = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneInternational);
      showToast("Copied. Call before midnight 😉");
    } catch {
      showToast(siteConfig.contact.phoneInternational);
    }
  };

  return (
    <footer
      data-floor="B1"
      data-floor-label="BASEMENT ONE"
      className="relative w-full bg-[var(--night-deep)] text-[var(--buttercream)] border-t border-[var(--line-dark)] overflow-hidden"
    >
      {/* Subtle Jhansi Fort Skyline Silhouette behind lower footer */}
      <img
        src={assets.illustrations.jhansiSkyline}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-16 inset-x-0 mx-auto w-full max-w-6xl opacity-[0.06] invert"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 pt-16 md:pt-24 pb-10 space-y-14">
        {/* Top B1 Arrival Strip + Take the Lift Back Up */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 border-b border-[var(--line-dark)] pb-8 text-center sm:text-left">
          <div className="space-y-2">
            <span className="font-led text-[11px] tracking-[0.2em] text-[var(--halo)]">
              FLOOR B1 · YOU&apos;VE ARRIVED
            </span>
            <p className="font-whisper text-3xl sm:text-4xl text-[var(--buttercream)]">
              100% eggless bakes, glowing till midnight.
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--halo)]/45 bg-[var(--night-elevated)] px-5 py-2.5 font-led text-xs tracking-[0.14em] text-[var(--halo)] hover:bg-[var(--halo)] hover:text-[var(--night)] transition-colors cursor-pointer"
          >
            <span>TAKE THE LIFT TO G</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Interactive Stack-a-Cake Footer Mini-Game */}
        {showGame && <StackACake />}

        {/* 4 Editorial Columns (Centered on mobile, left-aligned on sm+) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">
          <div className="space-y-3">
            <p className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              VISIT B1
            </p>
            <p className="text-sm leading-relaxed text-[var(--muted-on-dark)]">
              {siteConfig.address.short}
            </p>
            <p className="inline-flex items-center gap-2 font-led text-[11px] text-[var(--buttercream)]">
              <span className="status-dot-live" aria-hidden="true" />
              DAILY · {siteConfig.hours.compact}
            </p>
            <div>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--buttercream)] underline decoration-[var(--halo)] decoration-1 underline-offset-4 hover:text-[var(--halo)]"
              >
                Get directions →
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              FLOORS
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#seven-wonders"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  The 7 Wonders
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  The Counter (Menu)
                </Link>
              </li>
              <li>
                <Link
                  href="/catering"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  Big Days (Catering)
                </Link>
              </li>
              <li>
                <Link
                  href="/visit"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  Find Heaven (Visit)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              SAY HELLO
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 text-[var(--buttercream)] hover:text-[var(--halo)] transition-colors font-semibold cursor-pointer"
                >
                  <span>{siteConfig.contact.phoneInternational}</span>
                  <Copy className="w-3.5 h-3.5 text-[var(--halo)]" />
                </button>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappPrefill(
                    "Hi 7ven Heaven Cafe! I'd like to inquire about cakes or café orders."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  WhatsApp Counter →
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  Order on Swiggy →
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-led text-[11px] tracking-[0.18em] text-[var(--halo)]">
              FINE PRINT
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/legal#privacy"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/legal#terms"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  Exact Weight &amp; Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/legal#allergens"
                  className="text-[var(--muted-on-dark)] hover:text-[var(--halo)] transition-colors"
                >
                  100% Eggless &amp; Allergens
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Playful Cursor-Reactive Wordmark */}
        <div className="w-full pt-4 border-t border-[var(--line-dark)] text-center select-none overflow-hidden">
          <Link
            href="/"
            aria-label="7ven Heaven Cafe"
            className="inline-flex flex-wrap items-center justify-center font-shout candle-glow-text text-[var(--halo)] leading-[0.86]"
            style={{ fontSize: "clamp(3.3rem, 12.6vw, 11.5rem)" }}
          >
            {WORDMARK_CHARS.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-4 hover:rotate-3 hover:text-[var(--buttercream)]"
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </Link>
        </div>

        {/* Bottom Legal Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--buttercream)]/55 text-center sm:text-left">
          <p>
            7ven Heaven Cafe · Civil Lines, Jhansi · Est. 2018 · FSSAI Lic. No.{" "}
            {siteConfig.fssaiPlaceholder}
          </p>
          <p className="font-led">© 2026 7VEN HEAVEN CAFE</p>
        </div>
      </div>
    </footer>
  );
}
