"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Moon, Sun, Volume2, VolumeX, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { setScrollLock } from "@/lib/motion/MotionProvider";
import {
  showToast,
  toggleMidnightMode,
  useMidnightMode,
} from "@/lib/motion/floorStore";
import { playLiftDing, playPop, toggleSound, useSoundEnabled } from "@/lib/motion/sound";

interface FloorMenuProps {
  open: boolean;
  onClose: () => void;
}

const FLOORS = [
  { code: "G", label: "The Descent", sub: "Home & Story", href: "/" },
  { code: "C1", label: "The Counter", sub: "30+ Eggless Cakes & Bites", href: "/menu" },
  { code: "B1", label: "Build a Cake", sub: "Custom Orders → WhatsApp", href: "/#order-cake" },
  { code: "E2", label: "Big Days", sub: "Catering & Dessert Tables", href: "/catering" },
  { code: "M1", label: "Find Heaven", sub: "Civil Lines Map & Hours", href: "/visit" },
  { code: "L0", label: "Fine Print", sub: "Allergens, Weight & Privacy", href: "/legal" },
] as const;

export function FloorMenu({ open, onClose }: FloorMenuProps) {
  const pathname = usePathname();
  const soundOn = useSoundEnabled();
  const { isMidnight } = useMidnightMode();

  useEffect(() => {
    setScrollLock("floor-menu", open);
    return () => setScrollLock("floor-menu", false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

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
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="7ven Heaven Lift Directory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[var(--night-deep)]/98 text-[var(--buttercream)] backdrop-blur-xl overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 py-5 border-b border-[var(--line-dark)]">
            <div className="flex items-center gap-3">
              <span className="font-led text-xs tracking-[0.18em] text-[var(--halo)]">
                LIFT DIRECTORY · 7VEN HEAVEN
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playPop();
                onClose();
              }}
              aria-label="Close floor directory"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--line-dark)] bg-[var(--night-elevated)] px-3.5 py-2 font-led text-xs tracking-[0.14em] text-[var(--buttercream)] hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Floor Button Panel */}
          <div className="mx-auto flex flex-1 w-full max-w-7xl flex-col justify-between gap-10 px-5 sm:px-8 py-10 md:py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {FLOORS.map((floor, idx) => {
                const isCurrent =
                  floor.href === pathname ||
                  (floor.href === "/" && pathname === "/");
                return (
                  <motion.div
                    key={floor.code}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 + idx * 0.045,
                      duration: 0.36,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={floor.href}
                      onClick={() => {
                        playLiftDing();
                        onClose();
                      }}
                      className={`group flex items-center justify-between gap-4 rounded-xl border p-5 sm:p-6 transition-all ${
                        isCurrent
                          ? "border-[var(--halo)] bg-[var(--night-elevated)]"
                          : "border-[var(--line-dark)] bg-transparent hover:border-[var(--halo)]/70 hover:bg-[var(--night-elevated)]/70"
                      }`}
                    >
                      <div className="flex items-center gap-5">
                        {/* Illuminated Elevator Floor Button */}
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-led text-sm transition-all ${
                            isCurrent
                              ? "border-[var(--halo)] bg-[var(--halo)] text-[var(--night)] shadow-[0_0_24px_rgba(255,194,61,0.45)]"
                              : "border-[var(--line-dark)] text-[var(--halo)] group-hover:border-[var(--halo)] group-hover:shadow-[0_0_18px_rgba(255,194,61,0.3)]"
                          }`}
                        >
                          {floor.code}
                        </span>
                        <div>
                          <p className="font-shout text-2xl sm:text-3xl text-[var(--buttercream)] group-hover:text-[var(--halo)] transition-colors">
                            {floor.label}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[var(--muted-on-dark)]">
                            {floor.sub}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-5 h-5 text-[var(--buttercream)]/40 group-hover:text-[var(--halo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Utility Row: Controls + Address + Phone Copy */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-[var(--line-dark)] pt-7 text-center lg:text-left">
              <div className="space-y-1.5">
                <p className="font-scribble text-xl text-[var(--halo)]">
                  Yes, it&apos;s a semi-basement. Take the stairs down.
                </p>
                <p className="text-xs sm:text-sm text-[var(--muted-on-dark)]">
                  {siteConfig.address.full} · Open daily {siteConfig.hours.fullRange}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--night-elevated)] px-4 py-2 font-led text-xs text-[var(--buttercream)] hover:border-[var(--halo)] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[var(--halo)]" />
                  {siteConfig.contact.phoneInternational}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    toggleMidnightMode();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--night-elevated)] px-4 py-2 font-led text-xs text-[var(--buttercream)] hover:border-[var(--halo)] transition-colors cursor-pointer"
                >
                  {isMidnight ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-[var(--halo)]" />
                      MIDNIGHT ON
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-[var(--halo)]" />
                      MIDNIGHT OFF
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = toggleSound();
                    showToast(next ? "Sound ON · Lift chimes active" : "Sound muted");
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--night-elevated)] px-4 py-2 font-led text-xs text-[var(--buttercream)] hover:border-[var(--halo)] transition-colors cursor-pointer"
                >
                  {soundOn ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[var(--halo)]" />
                      SOUND ON
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-[var(--muted-on-dark)]" />
                      SOUND OFF
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
