"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type FloorState,
  getSavedPalette,
  getSavedThemePreference,
  setCurrentFloor,
  setMidnightState,
  setSitePalette,
  useFloorState,
} from "./floorStore";
import { useIstClock } from "./useIstClock";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
const lockReasons = new Set<string>();

export function setScrollLock(reason: string, locked: boolean) {
  if (locked) lockReasons.add(reason);
  else lockReasons.delete(reason);

  const isLocked = lockReasons.size > 0;
  if (typeof document !== "undefined") {
    document.body.classList.toggle("no-scroll", isLocked);
  }
  if (lenisInstance) {
    if (isLocked) lenisInstance.stop();
    else lenisInstance.start();
  }
}

export function scrollToTarget(
  target: string | HTMLElement | number,
  offset = -72
) {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, { offset, duration: 0.9 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    return;
  }
  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: reduced ? "auto" : "smooth",
  });
}

const ROUTE_FLOORS: Record<string, { code: string; label: string }> = {
  "/": { code: "G", label: "HERO" },
  "/menu": { code: "04", label: "THE COUNTER" },
  "/cakes": { code: "03", label: "THE LOOKBOOK" },
  "/catering": { code: "02", label: "BIG DAYS" },
  "/visit": { code: "B1", label: "FIND HEAVEN" },
  "/links": { code: "B1", label: "BIO LINKS" },
  "/policies": { code: "P", label: "POLICIES & CARE" },
  "/legal": { code: "P", label: "POLICIES & CARE" },
};

interface LiftFloorContextValue {
  floor: FloorState;
  setFloor: (code: string, label: string) => void;
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
}

const LiftFloorContext = createContext<LiftFloorContextValue | null>(null);

export function useLiftFloor(): LiftFloorContextValue {
  const ctx = useContext(LiftFloorContext);
  const fallbackFloor = useFloorState();
  if (ctx) return ctx;
  return {
    floor: fallbackFloor,
    setFloor: setCurrentFloor,
    menuOpen: false,
    openMenu: () => {},
    closeMenu: () => {},
    toggleMenu: () => {},
  };
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const clock = useIstClock();
  const floor = useFloorState();
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  useEffect(() => {
    if (pathname === "/links") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [pathname]);

  useEffect(() => {
    setSitePalette(getSavedPalette(), false);
  }, []);

  useEffect(() => {
    if (!clock.mounted) return;
    const saved = getSavedThemePreference();
    if (saved === "auto") {
      setMidnightState(clock.isMidnightAuto, "auto");
    } else {
      setMidnightState(saved === "midnight", saved);
    }
  }, [clock.mounted, clock.isMidnightAuto]);

  useEffect(() => {
    setMenuOpen(false);
    const base = ROUTE_FLOORS[pathname] ?? {
      code: "B7?!",
      label: "WRONG FLOOR",
    };
    setCurrentFloor(base.code, base.label);

    const triggers: ScrollTrigger[] = [];
    const timer = window.setTimeout(() => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-floor]");
      nodes.forEach((node) => {
        const code = node.dataset.floor ?? base.code;
        const label = node.dataset.floorLabel ?? base.label;
        const st = ScrollTrigger.create({
          trigger: node,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setCurrentFloor(code, label),
          onEnterBack: () => setCurrentFloor(code, label),
        });
        triggers.push(st);
      });
      ScrollTrigger.refresh();
    }, 120);

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 220);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  const contextValue = useMemo<LiftFloorContextValue>(
    () => ({
      floor,
      setFloor: setCurrentFloor,
      menuOpen,
      openMenu,
      closeMenu,
      toggleMenu,
    }),
    [floor, menuOpen, openMenu, closeMenu, toggleMenu]
  );

  return (
    <LiftFloorContext.Provider value={contextValue}>
      {children}
    </LiftFloorContext.Provider>
  );
}
