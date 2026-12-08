"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getSavedThemePreference,
  setCurrentFloor,
  setMidnightState,
  showToast,
} from "./floorStore";
import { useIstClock } from "./useIstClock";
import { playLiftDing } from "./sound";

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
  offset = -64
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
  "/": { code: "G", label: "STREET LEVEL" },
  "/menu": { code: "C1", label: "THE COUNTER" },
  "/catering": { code: "E2", label: "BIG DAYS" },
  "/visit": { code: "M1", label: "FIND HEAVEN" },
  "/legal": { code: "L0", label: "FINE PRINT" },
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const clock = useIstClock();
  const sprinkleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Snappy, low-latency Lenis smooth scroll synced cleanly with GSAP ticker
  useEffect(() => {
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
  }, []);

  // 2. Auto Midnight Mode (after 9 PM IST unless user manually chose otherwise)
  useEffect(() => {
    if (!clock.mounted) return;
    const saved = getSavedThemePreference();
    if (saved === "auto") {
      setMidnightState(clock.isMidnightAuto, "auto");
    } else {
      setMidnightState(saved === "midnight", saved);
    }
  }, [clock.mounted, clock.isMidnightAuto]);

  // 3. Route-level + section `[data-floor]` ScrollTrigger sync
  useEffect(() => {
    const base = ROUTE_FLOORS[pathname] ?? { code: "B7", label: "LOST FLOOR" };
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

    return () => {
      window.clearTimeout(timer);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  // 4. Visibility-aware tab title easter egg
  useEffect(() => {
    const originalTitle = document.title;
    let restoreTimer: number | null = null;

    const onVis = () => {
      if (restoreTimer) {
        window.clearTimeout(restoreTimer);
        restoreTimer = null;
      }
      if (document.hidden) {
        document.title = "Come back, your cake is lonely 🍰";
      } else {
        document.title = "Knew you'd come back. | 7ven Heaven";
        restoreTimer = window.setTimeout(() => {
          document.title = originalTitle;
        }, 2200);
      }
    };

    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (restoreTimer) window.clearTimeout(restoreTimer);
      document.title = originalTitle;
    };
  }, [pathname]);

  // 5. `777` Sprinkle Storm keyboard easter egg (zero-cost canvas hidden when idle)
  useEffect(() => {
    let buffer = "";
    let rafId = 0;

    const launchSprinkleStorm = () => {
      const canvas = sprinkleCanvasRef.current;
      if (!canvas) return;
      canvas.style.display = "block";
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ["#FFC23D", "#E1213A", "#F6EAD7", "#F4C9D2", "#B5D38E"];
      const particles = Array.from({ length: 90 }, () => ({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 240,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 3.5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        w: 6 + Math.random() * 8,
        h: 3 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      const start = performance.now();
      const duration = 2400;

      const step = (now: number) => {
        const elapsed = now - start;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const fade =
          elapsed > duration - 450
            ? Math.max(0, (duration - elapsed) / 450)
            : 1;
        ctx.globalAlpha = fade;

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.06;
          p.rot += p.vrot;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }

        if (elapsed < duration) {
          rafId = window.requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.style.display = "none";
          rafId = 0;
        }
      };

      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(step);
    };

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "7") {
        buffer = (buffer + "7").slice(-3);
        if (buffer === "777") {
          buffer = "";
          playLiftDing();
          showToast("777 JACKPOT · Midnight Sprinkle Storm 🍰");
          launchSprinkleStorm();
        }
      } else {
        buffer = "";
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {children}
      <canvas
        ref={sprinkleCanvasRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-0 z-[120] h-full w-full"
      />
    </>
  );
}
