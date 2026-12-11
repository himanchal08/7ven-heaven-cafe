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
  { code: "G", label: "HERO", sub: "Entrance", href: "/" },
  { code: "03", label: "THE COUNTER", sub: "Full Menu", href: "/menu" },
  { code: "02", label: "THE LOOKBOOK", sub: "Custom Cakes", href: "/cakes" },
  { code: "01", label: "BIG DAYS", sub: "Events & Bulk", href: "/catering" },
  { code: "B1", label: "FIND HEAVEN", sub: "Directions & Clock", href: "/visit" },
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
          className="fixed inset-0 z-[90] flex flex-col items-center justify-start sm:justify-center bg-night/92 px-4 pt-16 pb-10 sm:py-20 backdrop-blur-xl overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => {
              playPop();
              onClose();
            }}
            aria-label="Close lift floor directory"
            className="fixed top-4 right-4 sm:top-5 sm:right-8 z-30 inline-flex items-center gap-2 rounded-md border border-[var(--line-dark)] bg-night/95 px-3.5 py-2 font-data text-lg leading-none tracking-[0.08em] text-[var(--buttercream)] hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">ESC</span>
            <span className="sm:hidden">CLOSE</span>
            <X className="w-4 h-4" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-auto w-full max-w-[560px] rounded-2xl border border-[var(--line-dark)] bg-night/95 p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.68)]"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--line-dark)]">
              <span className="font-data text-base leading-none tracking-[0.1em] text-[var(--muted-on-dark)]">
                FLOOR DIRECTORY · CIVIL LINES
              </span>
              <span className="font-scribble text-xl text-[var(--halo)]">
                press any floor
              </span>
            </div>

            <nav aria-label="Floor directory">
              <ul className="space-y-2">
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
                    >
                      <Link
                        href={floor.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => {
                          playLiftDing();
                          onClose();
                        }}
                        className={`group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 font-data leading-none transition-all ${
                          isActive
                            ? "border border-[var(--halo)]/40 bg-[var(--halo)]/10 text-[var(--halo)]"
                            : "border border-transparent bg-white/[0.02] text-[var(--buttercream)] hover:border-[var(--line-dark)] hover:bg-white/[0.05] hover:text-[var(--halo)]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 rounded-full transition-opacity ${
                              isActive
                                ? "bg-[var(--cherry)] opacity-100 shadow-[0_0_10px_rgba(225,33,58,0.8)]"
                                : "opacity-0"
                            }`}
                          />
                          <span className="min-w-[2ch] text-2xl sm:text-3xl text-[var(--halo)]">
                            {floor.code}
                          </span>
                          <span className="text-2xl sm:text-3xl tracking-[0.06em]">
                            {floor.label}
                          </span>
                        </div>

                        <span className="font-body text-xs sm:text-sm font-semibold text-[var(--muted-on-dark)] group-hover:text-[var(--buttercream)] transition-colors">
                          {floor.sub}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 pt-4 border-t border-[var(--line-dark)] flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Theme mode"
                className="inline-flex items-center rounded-full border border-[var(--line-dark)] bg-night-deep/80 p-1"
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
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-night-deep/80 px-3.5 py-2 font-data text-base leading-none tracking-[0.08em] text-[var(--buttercream)] hover:border-[var(--halo)] cursor-pointer"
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
