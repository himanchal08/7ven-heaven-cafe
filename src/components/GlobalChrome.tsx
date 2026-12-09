"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LiftDoors } from "@/components/preloader/LiftDoors";
import { PointerTrail } from "@/components/chrome/PointerTrail";
import { ToastStack } from "@/components/chrome/ToastStack";
import { showToast } from "@/lib/motion/floorStore";
import { playLiftDing } from "@/lib/motion/sound";

const AWAY_TITLE = "Come back, your cake is lonely 🍰";
const RETURN_TITLE = "Knew you'd come back.";

export function GlobalChrome() {
  const pathname = usePathname();
  const sprinkleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const savedTitleRef = useRef<string>("");

  useEffect(() => {
    let restoreTimer: number | null = null;

    const onVisibilityChange = () => {
      if (restoreTimer) {
        window.clearTimeout(restoreTimer);
        restoreTimer = null;
      }
      if (document.hidden) {
        const current = document.title;
        if (current !== AWAY_TITLE && current !== RETURN_TITLE) {
          savedTitleRef.current = current;
        }
        document.title = AWAY_TITLE;
      } else {
        document.title = RETURN_TITLE;
        restoreTimer = window.setTimeout(() => {
          if (savedTitleRef.current) {
            document.title = savedTitleRef.current;
          }
        }, 2500);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (restoreTimer) window.clearTimeout(restoreTimer);
      if (
        (document.title === AWAY_TITLE || document.title === RETURN_TITLE) &&
        savedTitleRef.current
      ) {
        document.title = savedTitleRef.current;
      }
    };
  }, [pathname]);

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

      const colors = ["#FFC23D", "#E1213A", "#F6EAD7", "#F4C9D2"];
      const particles = Array.from({ length: 110 }, () => ({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 280,
        vx: (Math.random() - 0.5) * 3.4,
        vy: 3.4 + Math.random() * 5.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        w: 6 + Math.random() * 8,
        h: 3 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      const start = performance.now();
      const duration = 3000;

      const step = (now: number) => {
        const elapsed = now - start;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const fade =
          elapsed > duration - 500
            ? Math.max(0, (duration - elapsed) / 500)
            : 1;
        ctx.globalAlpha = fade;

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.055;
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

    const onKeyDown = (e: KeyboardEvent) => {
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isBioLinks = pathname === "/links";

  return (
    <>
      {!isBioLinks && <LiftDoors />}
      {!isBioLinks && <PointerTrail />}
      <ToastStack />
      <canvas
        ref={sprinkleCanvasRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-0 z-[120] h-full w-full"
      />
    </>
  );
}
