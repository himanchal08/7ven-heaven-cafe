"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUp, Copy } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { PipedFooterWordmark } from "@/components/PipedFooterWordmark";
import { IcingButton } from "@/components/ui/IcingButton";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playLiftDing, playPop } from "@/lib/motion/sound";
import { setCurrentFloor, showToast } from "@/lib/motion/floorStore";

const StackACakeGame = dynamic(
  () => import("@/components/StackACakeGame").then((m) => m.StackACakeGame),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-[430px] rounded-2xl border border-[var(--line-dark)] bg-[var(--night-deep)]/80"
      />
    ),
  }
);

interface FooterProps {
  topScallopColor?: string;
  showPreFooterCta?: boolean;
  showGame?: boolean;
  ctaHeading?: string;
  ctaBody?: string;
  ctaButtonLabel?: string;
  ctaButtonHref?: string;
}

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "THE 7 WONDERS", href: "/#seven-wonders" },
  { label: "MENU", href: "/menu" },
  { label: "CAKES", href: "/cakes" },
  { label: "CATERING", href: "/catering" },
  { label: "VISIT", href: "/visit" },
  { label: "POLICIES", href: "/policies" },
] as const;

const ASCEND_SEQUENCE = [
  { code: "B1", label: "BASEMENT ONE" },
  { code: "01", label: "BIG DAYS" },
  { code: "02", label: "THE LOOKBOOK" },
  { code: "03", label: "THE COUNTER" },
  { code: "G", label: "HERO" },
] as const;

export function Footer({ showGame = true }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const ascendTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = ascendTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleBackToTop = () => {
    ascendTimersRef.current.forEach((id) => window.clearTimeout(id));
    ascendTimersRef.current = [];
    playLiftDing();
    scrollToTarget(0, 0);

    ASCEND_SEQUENCE.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setCurrentFloor(step.code, step.label);
      }, idx * 140);
      ascendTimersRef.current.push(id);
    });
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
      ref={footerRef}
      data-floor="B1"
      data-floor-label="BASEMENT ONE"
      className="relative w-full bg-[var(--night)] text-[var(--buttercream)] border-t border-[var(--line-dark)] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line-dark)]">
          <div className="lg:col-span-5 flex flex-col justify-center gap-7 px-5 sm:px-8 lg:px-10 xl:px-12 py-10 lg:py-12 text-center lg:text-left items-center lg:items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
                <h2
                  className="font-display candle-glow-text text-[var(--buttercream)] leading-[1.04]"
                  style={{ fontSize: "clamp(2.5rem, 4.9vw, 4.75rem)" }}
                >
                  YOU HAVE
                  <br />
                  ARRIVED.
                </h2>

                <div className="inline-flex flex-col items-center justify-center rounded-lg border border-[var(--halo)]/35 bg-night-deep px-5 py-3 shadow-[inset_0_2px_8px_rgba(0,0,0,0.85),0_0_24px_rgba(255,194,61,0.2)]">
                  <span className="font-data text-sm leading-none tracking-[0.12em] text-[var(--buttercream)]/65">
                    FLOOR
                  </span>
                  <span className="font-data text-4xl sm:text-[2.6rem] leading-none text-[var(--halo)] [text-shadow:0_0_14px_rgba(255,194,61,0.5)]">
                    B1
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-center lg:justify-start gap-2.5 pt-1 text-[var(--halo)]">
                <svg
                  width="26"
                  height="22"
                  viewBox="0 0 26 22"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 mt-1 hidden sm:block"
                >
                  <path
                    d="M23 18 C14 17, 9 13, 6 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2.5 8 L6 3.5 L10 6.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="font-scribble text-xl sm:text-2xl leading-[1.3] -rotate-1 text-[var(--halo)]/95">
                  You&apos;ve reached the bottom.
                  <br className="hidden sm:inline" /> Welcome to heaven.
                </p>
              </div>
            </div>

            <IcingButton
              type="button"
              onClick={handleBackToTop}
              variant="cherry"
              className="px-6 py-3 text-sm"
            >
              <span>Take the lift to G</span>
              <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
            </IcingButton>
          </div>

          <div className="lg:col-span-7 px-5 sm:px-6 lg:px-7 py-6 lg:py-8 flex flex-col justify-center">
            {showGame ? (
              <StackACakeGame />
            ) : (
              <div className="rounded-xl border border-[var(--line-dark)] bg-[#100913]/90 p-6 sm:p-8 space-y-4 text-center lg:text-left">
                <span className="font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
                  OPEN DAILY · 10:00 AM - 12:00 AM
                </span>
                <h3 className="text-[var(--buttercream)]">
                  100% eggless bakes, glowing till midnight.
                </h3>
                <p className="text-prose-dark">
                  Drop by Civil Lines opposite Pramod Petrol Pump, or play
                  Stack-a-Cake on the home page to unlock a secret counter code.
                </p>
                <div className="pt-1">
                  <Link
                    href="/#order-cake"
                    className="link-icing text-base text-[var(--buttercream)]"
                  >
                    Build a custom cake →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-[var(--line-dark)]">
          <img
            src={assets.illustrations.jhansiSkyline}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-0 inset-x-0 mx-auto w-full max-w-5xl opacity-[0.06] invert"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-dark)] text-center md:text-left">
            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-3">
              <p className="font-data text-base leading-none tracking-[0.12em] text-[var(--buttercream)]/55">
                THE CAFÉ
              </p>
              <address className="not-italic font-body text-[15px] font-semibold leading-[1.65] text-[var(--buttercream)]/88 space-y-0.5">
                <p className="text-[15px] leading-[1.6]">1081, Semi Basement</p>
                <p className="text-[15px] leading-[1.6]">Opposite Pramod Petrol Pump</p>
                <p className="text-[15px] leading-[1.6]">Civil Lines, Jhansi, UP 284001</p>
              </address>
            </div>

            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-3">
              <p className="font-data text-base leading-none tracking-[0.12em] text-[var(--buttercream)]/55">
                GET IN TOUCH
              </p>
              <div className="flex flex-col items-center md:items-start gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="link-copy text-[var(--buttercream)]"
                >
                  <span>{siteConfig.contact.phoneInternational}</span>
                  <Copy className="link-copy-icon w-4 h-4 text-[var(--halo)]" />
                </button>
                <a
                  href={siteConfig.contact.whatsappPrefill(
                    "Hi 7ven Heaven Cafe! I'd like to inquire about cakes or café orders."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-footer"
                >
                  <span>WhatsApp Counter</span>
                  <span aria-hidden="true" className="link-footer-ext">
                    ↗
                  </span>
                </a>
                <a
                  href={siteConfig.contact.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-footer"
                >
                  <span>Order on Swiggy</span>
                  <span aria-hidden="true" className="link-footer-ext">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-3">
              <p className="font-data text-base leading-none tracking-[0.12em] text-[var(--buttercream)]/55">
                NAVIGATION
              </p>
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-2"
              >
                {NAV_LINKS.map((item, idx) => (
                  <React.Fragment key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => playPop()}
                      className="link-footer"
                    >
                      {item.label}
                    </Link>
                    {idx < NAV_LINKS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[var(--buttercream)]/30 select-none"
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="w-full px-3 sm:px-6 pt-6 pb-4 sm:pt-8 sm:pb-6 flex items-center justify-center select-none overflow-x-clip">
          <Link
            href="/"
            aria-label="7ven Heaven Cafe"
            className="block w-[96vw] max-w-[1380px]"
          >
            <PipedFooterWordmark
              showSprinkles
              showCherryDot
              enableCursorDodge
              className="w-full"
            />
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--line-dark)] px-5 sm:px-8 lg:px-12 py-4">
        <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left font-data text-base sm:text-lg leading-snug tracking-[0.08em] text-[var(--buttercream)]/60">
          <p>
            EST. 2018 · 100% EGGLESS · OPEN DAILY 10 AM - 12 AM · CIVIL LINES, JHANSI · ALL RIGHTS RESERVED
          </p>
          <p className="inline-flex flex-wrap items-center justify-center gap-x-1.5 shrink-0">
            <span>Made with</span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-4 h-4 shrink-0 text-[var(--accent-dark)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="sr-only">love</span>
            <span>by</span>
            <a
              href="https://www.himanchalkhattri.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--buttercream)]/85 underline decoration-[var(--halo)]/55 underline-offset-4 transition-colors hover:text-[var(--halo)] hover:decoration-[var(--halo)] focus-visible:text-[var(--halo)]"
            >
              Himanchal Khattri
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
