"use client";

import React, { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  glow: boolean;
}

const PALETTE = [
  { color: "#FFC23D", glow: true },
  { color: "#FFD166", glow: true },
  { color: "#F6EAD7", glow: false },
  { color: "#F4C9D2", glow: false },
  { color: "#E1213A", glow: true },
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
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let lastX = -999;
    let lastY = -999;
    let canvasActive = false;
    let rafId = 0;
    const embers: Ember[] = [];

    const render = () => {
      if (embers.length > 0) {
        if (!canvasActive) {
          canvas.style.display = "block";
          canvasActive = true;
        }
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = embers.length - 1; i >= 0; i--) {
          const p = embers[i];
          p.life += 1;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy -= 0.015;

          const progress = p.life / p.maxLife;
          if (progress >= 1) {
            embers.splice(i, 1);
            continue;
          }

          const alpha = (1 - progress) * (1 - progress) * 0.85;
          const radius = Math.max(0.6, p.size * (1 - progress * 0.45));

          ctx.save();
          ctx.globalAlpha = alpha;
          if (p.glow) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius * 2.8, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = alpha * 0.22;
            ctx.fill();
            ctx.globalAlpha = alpha;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();
        }
      } else if (canvasActive) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        canvas.style.display = "none";
        canvasActive = false;
      }

      // Stop RAF automatically once all embers fade (0% idle CPU)
      if (embers.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const pick =
        Math.random() < 0.72
          ? PALETTE[Math.floor(Math.random() * 2)]
          : PALETTE[2 + Math.floor(Math.random() * 3)];

      embers.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: dx * 0.06 + (Math.random() - 0.5) * 0.8,
        vy: dy * 0.06 - 0.25 - Math.random() * 0.55,
        size: 1.4 + Math.random() * 1.9,
        life: 0,
        maxLife: 24 + Math.random() * 18,
        color: pick.color,
        glow: pick.glow,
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

      if (distSq > 64 && embers.length < 48) {
        spawn(x, y, dx, dy);
        if (distSq > 900 && embers.length < 48) {
          spawn(x - dx * 0.45, y - dy * 0.45, dx * 0.5, dy * 0.5);
        }
        if (!rafId) rafId = window.requestAnimationFrame(render);
        lastX = x;
        lastY = y;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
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
