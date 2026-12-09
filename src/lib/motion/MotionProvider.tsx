"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";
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

interface LenisLike {
  scrollTo: (
    target: string | HTMLElement | number,
    options?: { offset?: number; duration?: number }
  ) => void;
  stop: () => void;
  start: () => void;
  on: (event: "scroll", cb: () => void) => void;
  off?: (event: "scroll", cb: () => void) => void;
  raf: (timeMs: number) => void;
  destroy: () => void;
}

let lenisInstance: LenisLike | null = null;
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
  "/menu": { code: "03", label: "THE COUNTER" },
  "/cakes": { code: "02", label: "THE LOOKBOOK" },
  "/catering": { code: "01", label: "BIG DAYS" },
  "/visit": { code: "B1", label: "FIND HEAVEN" },
  "/links": { code: "B1", label: "BIO LINKS" },
  "/policies": { code: "P", label: "POLICIES & CARE" },
  "/legal": { code: "P", label: "POLICIES & CARE" },
};

interface LiftMenuContextValue {
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
}

const LiftMenuContext = createContext<LiftMenuContextValue | null>(null);

export interface LiftFloorContextValue extends LiftMenuContextValue {
  floor: FloorState;
  setFloor: (code: string, label: string) => void;
}

export function useLiftFloor(): LiftFloorContextValue {
  const ctx = useContext(LiftMenuContext);
  const floor = useFloorState();
  return {
    floor,
    setFloor: setCurrentFloor,
    menuOpen: ctx?.menuOpen ?? false,
    openMenu: ctx?.openMenu ?? (() => {}),
    closeMenu: ctx?.closeMenu ?? (() => {}),
    toggleMenu: ctx?.toggleMenu ?? (() => {}),
  };
}

function MidnightThemeSync() {
  const clock = useIstClock();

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

  return null;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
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

    let cancelled = false;
    let tick: ((time: number) => void) | null = null;
    let activeLenis: LenisLike | null = null;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        lerp: 0.14,
        wheelMultiplier: 1.05,
        smoothWheel: true,
        syncTouch: false,
      }) as LenisLike;
      activeLenis = lenis;
      lenisInstance = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(500, 33);
    });

    return () => {
      cancelled = true;
      if (tick) gsap.ticker.remove(tick);
      if (activeLenis) {
        activeLenis.off?.("scroll", ScrollTrigger.update);
        activeLenis.destroy();
      }
      if (lenisInstance === activeLenis) {
        lenisInstance = null;
      }
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    const base = ROUTE_FLOORS[pathname] ?? {
      code: "B7?!",
      label: "WRONG FLOOR",
    };
    setCurrentFloor(base.code, base.label);

    if (pathname === "/links") return;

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

  const contextValue = useMemo<LiftMenuContextValue>(
    () => ({
      menuOpen,
      openMenu,
      closeMenu,
      toggleMenu,
    }),
    [menuOpen, openMenu, closeMenu, toggleMenu]
  );

  return (
    <LiftMenuContext.Provider value={contextValue}>
      <MidnightThemeSync />
      {children}
    </LiftMenuContext.Provider>
  );
}
