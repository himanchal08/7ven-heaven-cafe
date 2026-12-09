"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Copy } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { StackACakeGame } from "@/components/StackACakeGame";
import { IcingButton } from "@/components/ui/IcingButton";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playLiftDing, playPop } from "@/lib/motion/sound";
import { setCurrentFloor, showToast } from "@/lib/motion/floorStore";

gsap.registerPlugin(ScrollTrigger);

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

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "THE 7 WONDERS", href: "/#seven-wonders" },
  { label: "MENU", href: "/menu" },
  { label: "CATERING", href: "/catering" },
  { label: "VISIT", href: "/visit" },
  { label: "POLICIES", href: "/legal" },
] as const;

const ASCEND_SEQUENCE = [
  { code: "B1", label: "BASEMENT ONE" },
  { code: "01", label: "FIND HEAVEN" },
  { code: "04", label: "THE COUNTER" },
  { code: "07", label: "THE STAIRS" },
  { code: "G", label: "HERO" },
] as const;

export function Footer({ showGame = true }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ascendTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmarkWrap = wordmarkWrapRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: footer,
        start: "top 65%",
        onEnter: () => setCurrentFloor("B1", "BASEMENT ONE"),
        onEnterBack: () => setCurrentFloor("B1", "BASEMENT ONE"),
      });

      if (
        wordmarkWrap &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const chars = charRefs.current.filter(Boolean) as HTMLSpanElement[];
        gsap.from(chars, {
          yPercent: 115,
          opacity: 0,
          duration: 0.85,
          stagger: 0.04,
          ease: "expo.out",
          clearProps: "opacity",
          scrollTrigger: {
            trigger: wordmarkWrap,
            start: "top 92%",
            once: true,
          },
        });
      }
    }, footer);

    return () => {
      ctx.revert();
      ascendTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    if (!wrap) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dodged = new Set<number>();

    const onMouseMove = (e: MouseEvent) => {
      const mx = e.clientX;
      const my = e.clientY;

      charRefs.current.forEach((el, idx) => {
        if (!el || WORDMARK_CHARS[idx] === " ") return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const dist = Math.hypot(dx, dy);

        if (dist < 90) {
          dodged.add(idx);
          const rot = dx >= 0 ? -4 : 4;
          gsap.to(el, {
            y: -14,
            rotate: rot,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else if (dodged.has(idx)) {
          dodged.delete(idx);
          gsap.to(el, {
            y: 0,
            rotate: 0,
            duration: 0.72,
            ease: "elastic.out(1, 0.45)",
            overwrite: "auto",
          });
        }
      });
    };

    const onMouseLeave = () => {
      dodged.clear();
      charRefs.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          y: 0,
          rotate: 0,
          duration: 0.65,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      });
    };

    wrap.addEventListener("mousemove", onMouseMove, { passive: true });
    wrap.addEventListener("mouseleave", onMouseLeave);
    return () => {
      wrap.removeEventListener("mousemove", onMouseMove);
      wrap.removeEventListener("mouseleave", onMouseLeave);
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
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line-dark)]">
          <div className="flex flex-col justify-between gap-8 px-5 sm:px-8 lg:px-12 py-12 lg:py-14 text-center lg:text-left items-center lg:items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
                <h2
                  className="font-shout candle-glow-text text-[var(--buttercream)] leading-[1.02]"
                  style={{ fontSize: "clamp(3rem, 5.6vw, 5.2rem)" }}
                >
                  YOU HAVE
                  <br />
                  ARRIVED.
                </h2>

                <div className="inline-flex flex-col items-center justify-center rounded-lg border border-[var(--halo)]/35 bg-[#0B060D] px-4 py-2.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.85),0_0_24px_rgba(255,194,61,0.2)]">
                  <span className="font-data text-[9px] tracking-[0.2em] text-[var(--buttercream)]/60">
                    FLOOR
                  </span>
                  <span className="font-data text-2xl sm:text-3xl leading-none text-[var(--halo)] [text-shadow:0_0_14px_rgba(255,194,61,0.5)]">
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
                  className="shrink-0 mt-0.5 hidden sm:block"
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
                <p className="font-scribble text-lg sm:text-xl leading-snug -rotate-1 text-[var(--halo)]/95">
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

          <div className="px-5 sm:px-8 lg:px-10 py-10 lg:py-12 flex flex-col justify-center">
            {showGame ? (
              <StackACakeGame />
            ) : (
              <div className="rounded-xl border border-[var(--line-dark)] bg-[#100913]/90 p-6 sm:p-8 space-y-4 text-center lg:text-left">
                <span className="font-data text-[11px] tracking-[0.18em] text-[var(--halo)]">
                  OPEN DAILY · 10:00 AM - 12:00 AM
                </span>
                <p className="font-whisper text-3xl text-[var(--buttercream)]">
                  100% eggless bakes, glowing till midnight.
                </p>
                <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                  Drop by Civil Lines opposite Pramod Petrol Pump, or play
                  Stack-a-Cake on the home page to unlock a secret counter code.
                </p>
                <div className="pt-1">
                  <Link
                    href="/#order-cake"
                    className="inline-flex items-center gap-2 font-data text-xs tracking-[0.14em] text-[var(--halo)] hover:underline underline-offset-4"
                  >
                    BUILD A CUSTOM CAKE →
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
            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-2.5">
              <p className="font-data text-[10px] tracking-[0.2em] text-[var(--buttercream)]/50">
                THE CAFÉ
              </p>
              <address className="not-italic font-data text-xs leading-relaxed tracking-[0.08em] text-[var(--buttercream)]/90 space-y-0.5">
                <p>1081, SEMI BASEMENT</p>
                <p>OPPOSITE PRAMOD PETROL PUMP</p>
                <p>CIVIL LINES, JHANSI, UP 284001</p>
              </address>
            </div>

            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-2.5">
              <p className="font-data text-[10px] tracking-[0.2em] text-[var(--buttercream)]/50">
                GET IN TOUCH
              </p>
              <div className="flex flex-col items-center md:items-start gap-2 font-data text-xs tracking-[0.08em]">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 text-[var(--buttercream)] hover:text-[var(--halo)] transition-colors cursor-pointer"
                >
                  <span>{siteConfig.contact.phoneInternational}</span>
                  <Copy className="w-3.5 h-3.5 text-[var(--halo)]" />
                </button>
                <a
                  href={siteConfig.contact.whatsappPrefill(
                    "Hi 7ven Heaven Cafe! I'd like to inquire about cakes or café orders."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--buttercream)]/75 hover:text-[var(--halo)] transition-colors"
                >
                  WhatsApp Counter →
                </a>
                <a
                  href={siteConfig.contact.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--buttercream)]/75 hover:text-[var(--halo)] transition-colors"
                >
                  Order on Swiggy →
                </a>
              </div>
            </div>

            <div className="px-5 sm:px-8 lg:px-12 py-8 space-y-2.5">
              <p className="font-data text-[10px] tracking-[0.2em] text-[var(--buttercream)]/50">
                NAVIGATION
              </p>
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-2 font-data text-xs tracking-[0.12em]"
              >
                {NAV_LINKS.map((item, idx) => (
                  <React.Fragment key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => playPop()}
                      className="relative py-0.5 text-[var(--buttercream)]/85 hover:text-[var(--halo)] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[var(--halo)] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {item.label}
                    </Link>
                    {idx < NAV_LINKS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[var(--buttercream)]/30"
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

        <div
          ref={wordmarkWrapRef}
          className="w-full px-3 sm:px-6 pt-8 pb-6 sm:pt-10 sm:pb-8 flex items-center justify-center select-none overflow-x-clip"
        >
          <Link
            href="/"
            aria-label="7ven Heaven Cafe"
            className="inline-flex w-[96vw] max-w-[1380px] items-center justify-center font-shout candle-glow-text text-[var(--buttercream)] leading-[0.84] tracking-[-0.02em]"
            style={{ fontSize: "clamp(3.2rem, 15.2vw, 13.5rem)" }}
          >
            {WORDMARK_CHARS.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className="inline-block overflow-hidden pt-4 pb-1 -mt-4 -mb-1"
              >
                <span
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              </span>
            ))}
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--line-dark)] px-5 py-4 text-center">
        <p className="font-data text-[10px] sm:text-[11px] tracking-[0.16em] text-[var(--buttercream)]/55">
          EST. 2018 · 100% EGGLESS · OPEN DAILY 10 AM - 12 AM · CIVIL LINES, JHANSI · ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
