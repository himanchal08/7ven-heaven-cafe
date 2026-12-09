"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, TreePine, Volume2, VolumeX, X } from "lucide-react";
import { setScrollLock } from "@/lib/motion/MotionProvider";
import {
  setSitePalette,
  showToast,
  useSitePalette,
} from "@/lib/motion/floorStore";
import type { SitePaletteId } from "@/config/themes";
import {
  playLiftDing,
  playPop,
  toggleSound,
  useSoundEnabled,
} from "@/lib/motion/sound";

export interface LiftMenuOverlayProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FLOORS = [
  { code: "G", label: "HERO", href: "/" },
  { code: "04", label: "THE COUNTER", href: "/menu" },
  { code: "03", label: "THE LOOKBOOK", href: "/cakes" },
  { code: "02", label: "BIG DAYS", href: "/catering" },
  { code: "B1", label: "FIND HEAVEN", href: "/visit" },
] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function LiftMenuOverlay({
  open,
  onClose,
  returnFocusRef,
}: LiftMenuOverlayProps) {
  const pathname = usePathname();
  const soundOn = useSoundEnabled();
  const paletteId = useSitePalette();
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    setScrollLock("lift-menu-overlay", open);
    return () => setScrollLock("lift-menu-overlay", false);
  }, [open]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        const container = dialogRef.current;
        if (!container) return;
        const activeLink = container.querySelector<HTMLElement>(
          '[aria-current="page"]'
        );
        const firstFocusable =
          activeLink ??
          container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
        firstFocusable?.focus();
      }, 30);
      prevOpenRef.current = true;
      return () => window.clearTimeout(timer);
    }

    if (prevOpenRef.current) {
      prevOpenRef.current = false;
      returnFocusRef?.current?.focus();
    }
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="lift-menu-overlay"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="7ven Heaven Lift Floor Directory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-night/92 px-4 py-20 backdrop-blur-xl overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => {
              playPop();
              onClose();
            }}
            aria-label="Close lift floor directory"
            className="fixed top-4 right-4 sm:top-5 sm:right-8 inline-flex items-center gap-2 rounded-md border border-[var(--line-dark)] bg-night/90 px-3.5 py-1.5 font-data text-lg leading-none tracking-[0.08em] text-[var(--buttercream)]/85 hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
          >
            <span>ESC</span>
            <X className="w-3.5 h-3.5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[640px] border border-[var(--line-dark)] bg-night/80 p-2.5 sm:p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-[1px] -left-[1px] h-3.5 w-3.5 border-r border-b border-[var(--line-dark)]" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-[1px] -right-[1px] h-3.5 w-3.5 border-l border-b border-[var(--line-dark)]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3.5 w-3.5 border-r border-t border-[var(--line-dark)]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-l border-t border-[var(--line-dark)]" />

            <div className="relative border border-[var(--line-dark)] px-6 sm:px-14 pt-12 pb-16 sm:pt-14 sm:pb-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-10 sm:h-12 w-px bg-[var(--line-dark)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-10 sm:h-12 w-px bg-[var(--line-dark)]"
              />

              <nav aria-label="Floor directory" className="mx-auto max-w-[400px]">
                <ul className="divide-y divide-[var(--line-dark)]">
                  {FLOORS.map((floor, idx) => {
                    const isActive =
                      floor.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(floor.href);

                    return (
                      <motion.li
                        key={floor.code}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.04 + idx * 0.04,
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="py-1"
                      >
                        <Link
                          href={floor.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => {
                            playLiftDing();
                            onClose();
                          }}
                          className={`group relative flex items-center justify-center gap-4 px-5 py-4 font-data text-2xl sm:text-3xl leading-none tracking-[0.08em] text-[var(--halo)] transition-all ${
                            isActive
                              ? "border border-[var(--line-dark)] bg-white/[0.03] [text-shadow:0_0_16px_rgba(255,194,61,0.4)]"
                              : "border border-transparent hover:bg-white/[0.025] hover:[text-shadow:0_0_14px_rgba(255,194,61,0.35)]"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-4 sm:left-5 h-2.5 w-2.5 rounded-full bg-[var(--cherry)] shadow-[0_0_10px_rgba(225,33,58,0.8)]"
                            />
                          )}

                          <span className="min-w-[2ch] text-right">
                            {floor.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-block h-[1.5px] w-3.5 sm:w-4 bg-[var(--halo)]/80 transition-transform duration-200 group-hover:scale-x-125"
                          />
                          <span>{floor.label}</span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-5 bottom-4 sm:right-10 sm:bottom-5 flex items-center gap-1.5 text-[var(--halo)]"
              >
                <svg
                  width="26"
                  height="20"
                  viewBox="0 0 26 20"
                  fill="none"
                  className="-mt-2"
                >
                  <path
                    d="M23 16 C15 16, 10 12, 6 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2.5 7.5 L6 3.5 L10 6.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-scribble text-xl sm:text-2xl -rotate-3 text-[var(--halo)]/90">
                  press any floor
                </span>
              </div>
            </div>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:hidden">
            <div
              role="group"
              aria-label="Theme mode"
              className="inline-flex items-center rounded-full border border-[var(--line-dark)] bg-night/90 p-1"
            >
              {(
                [
                  { id: "light", label: "LIGHT", toast: "Light Mode · Espresso & Pistachio", Icon: Sun },
                  { id: "dark", label: "DARK", toast: "Dark Mode · Whipped Butter & Blueberry", Icon: Moon },
                  { id: "christmas", label: "XMAS", toast: "Christmas Mode · Earl Grey & Fig", Icon: TreePine },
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
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-data text-base leading-none tracking-[0.06em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--halo)] text-night"
                        : "text-[var(--buttercream)]/75 hover:text-[var(--buttercream)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = toggleSound();
                showToast(next ? "Sound ON · Lift chimes active" : "Sound muted");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-night/90 px-4 py-2 font-data text-lg leading-none tracking-[0.08em] text-[var(--buttercream)] hover:border-[var(--halo)] cursor-pointer"
            >
              {soundOn ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[var(--halo)]" />
                  <span>AUDIO ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[var(--buttercream)]/60" />
                  <span>AUDIO OFF</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
