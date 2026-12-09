"use client";

import React, { useEffect, useRef } from "react";

interface Sprinkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  len: number;
  thick: number;
  life: number;
  maxLife: number;
  color: string;
  isDark: boolean;
  kind: "capsule" | "pearl";
}

const DEFAULT_LIGHT_SPRINKLES = [
  "#FFC23D",
  "#E1213A",
  "#F6EAD7",
  "#F4C9D2",
  "#A6D47D",
];

const DEFAULT_DARK_CONFETTI = [
  "#231712",
  "#180F0C",
  "#8A2E1B",
  "#C84B31",
  "#3B5932",
];

export function PointerTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let lastX = -999;
    let lastY = -999;
    let canvasActive = false;
    let rafId = 0;
    const sprinkles: Sprinkle[] = [];

    const drawCapsule = (w: number, h: number, isDark: boolean) => {
      const r = h / 2;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, r);
      ctx.fill();

      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.42)";
      ctx.beginPath();
      ctx.roundRect(-w * 0.32, -h * 0.3, w * 0.64, Math.max(1, h * 0.28), r / 2);
      ctx.fill();
    };

    const render = () => {
      if (sprinkles.length > 0) {
        if (!canvasActive) {
          canvas.style.display = "block";
          canvasActive = true;
        }
        ctx.clearRect(0, 0, viewW, viewH);

        for (let i = sprinkles.length - 1; i >= 0; i--) {
          const s = sprinkles[i];
          s.life += 1;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.985;
          s.vy += 0.085;
          s.rot += s.vrot;

          const progress = s.life / s.maxLife;
          if (progress >= 1) {
            sprinkles.splice(i, 1);
            continue;
          }

          const alpha = (1 - progress * progress) * 0.92;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(s.x, s.y);
          ctx.fillStyle = s.color;
          if (s.kind === "capsule") {
            ctx.rotate(s.rot);
            drawCapsule(s.len, s.thick, s.isDark);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s.thick * 0.72, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = s.isDark ? "rgba(255, 255, 255, 0.26)" : "rgba(255, 255, 255, 0.52)";
            ctx.beginPath();
            ctx.arc(-s.thick * 0.2, -s.thick * 0.2, s.thick * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      } else if (canvasActive) {
        ctx.clearRect(0, 0, viewW, viewH);
        canvas.style.display = "none";
        canvasActive = false;
      }

      if (sprinkles.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    let lightSprinklePalette = [...DEFAULT_LIGHT_SPRINKLES];
    let darkConfettiPalette = [...DEFAULT_DARK_CONFETTI];
    const refreshPalette = () => {
      const root = document.documentElement;
      const paletteId = root.getAttribute("data-palette") || "light";
      const cs = window.getComputedStyle(root);
      const night = cs.getPropertyValue("--night").trim() || "#231712";
      const nightDeep = cs.getPropertyValue("--night-deep").trim() || "#180F0C";
      const cherryDeep = cs.getPropertyValue("--cherry-deep").trim() || "#8A2E1B";
      const cherry = cs.getPropertyValue("--cherry").trim() || "#C84B31";
      const accentLight = cs.getPropertyValue("--accent-light").trim() || cherryDeep;
      const deepBotanical =
        paletteId === "dark"
          ? "#253A70"
          : paletteId === "christmas"
            ? "#1E4631"
            : "#3B5932";

      lightSprinklePalette = [
        cs.getPropertyValue("--halo").trim() || "#FFC23D",
        cherry,
        cs.getPropertyValue("--buttercream").trim() || "#F6EAD7",
        cs.getPropertyValue("--sugar").trim() || "#F4C9D2",
        "#A6D47D",
      ];
      darkConfettiPalette = [
        night,
        nightDeep,
        cherryDeep,
        accentLight,
        deepBotanical,
      ];
    };
    refreshPalette();
    const themeObserver = new MutationObserver(refreshPalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-palette", "data-theme"],
    });

    const spawn = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      overLightSurface: boolean
    ) => {
      const palette = overLightSurface
        ? darkConfettiPalette
        : lightSprinklePalette;
      sprinkles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: dx * 0.05 + (Math.random() - 0.5) * 2.2,
        vy: dy * 0.045 - 0.7 - Math.random() * 1.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        len: 7.5 + Math.random() * 4.5,
        thick: 2.8 + Math.random() * 1.1,
        life: 0,
        maxLife: 32 + Math.random() * 18,
        color: palette[Math.floor(Math.random() * palette.length)],
        isDark: overLightSurface,
        kind: Math.random() > 0.3 ? "capsule" : "pearl",
      });
    };

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastX < -500) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const distSq = dx * dx + dy * dy;

      if (distSq > 160 && sprinkles.length < 64) {
        const target = e.target instanceof Element ? e.target : null;
        const overLightSurface = Boolean(target?.closest(".surface-light"));

        spawn(x, y, dx, dy, overLightSurface);
        spawn(
          x - dx * 0.35,
          y - dy * 0.35,
          dx * 0.65,
          dy * 0.65,
          overLightSurface
        );
        if (distSq > 1100 && sprinkles.length < 64) {
          spawn(
            x - dx * 0.68,
            y - dy * 0.68,
            dx * 0.4,
            dy * 0.4,
            overLightSurface
          );
        }
        if (!rafId) rafId = window.requestAnimationFrame(render);
        lastX = x;
        lastY = y;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[94] h-full w-full"
    />
  );
}
