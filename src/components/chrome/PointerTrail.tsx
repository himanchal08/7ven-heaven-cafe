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
}

const SPRINKLE_COLORS = ["#FFC23D", "#E1213A", "#F6EAD7", "#F4C9D2"] as const;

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
    const sprinkles: Sprinkle[] = [];

    const drawPill = (w: number, h: number) => {
      const r = h / 2;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, r);
      ctx.fill();
    };

    const render = () => {
      if (sprinkles.length > 0) {
        if (!canvasActive) {
          canvas.style.display = "block";
          canvasActive = true;
        }
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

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
          ctx.rotate(s.rot);
          ctx.fillStyle = s.color;
          drawPill(s.len, s.thick);
          ctx.restore();
        }
      } else if (canvasActive) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        canvas.style.display = "none";
        canvasActive = false;
      }

      // Stop RAF automatically once all sprinkles fade (0% idle CPU)
      if (sprinkles.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      sprinkles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: dx * 0.055 + (Math.random() - 0.5) * 1.9,
        vy: dy * 0.045 - 0.6 - Math.random() * 1.1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        len: 7 + Math.random() * 4,
        thick: 2.6 + Math.random() * 1,
        life: 0,
        maxLife: 28 + Math.random() * 16,
        color:
          SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)],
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

      if (distSq > 260 && sprinkles.length < 44) {
        spawn(x, y, dx, dy);
        if (distSq > 1600 && sprinkles.length < 44) {
          spawn(x - dx * 0.4, y - dy * 0.4, dx * 0.5, dy * 0.5);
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
