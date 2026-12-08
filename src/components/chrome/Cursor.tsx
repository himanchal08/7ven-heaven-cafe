"use client";

import React, { useEffect, useRef } from "react";

interface Sprinkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
  color: string;
}

const SPRINKLE_COLORS = ["#FFC23D", "#E1213A", "#F6EAD7", "#F4C9D2"];

/**
 * Demand-Driven Custom After Hours Pointer:
 * - Zero idle CPU/GPU cost: RAF automatically stops when cursor settles and no sprinkles exist.
 * - Uses GPU-only transforms; canvas is hidden when empty.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = dotRef.current;
    const label = labelRef.current;
    const canvas = canvasRef.current;
    if (!dot || !label || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("has-custom-cursor");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let lastX = -100;
    let lastY = -100;
    let visible = false;
    let canvasDirty = false;
    let rafId = 0;
    let mode: "default" | "interactive" | "taste" = "default";
    const sprinkles: Sprinkle[] = [];

    const setMode = (next: typeof mode) => {
      if (mode === next) return;
      mode = next;
      if (next === "taste") {
        dot.style.width = "82px";
        dot.style.height = "32px";
        dot.style.backgroundColor = "#F6EAD7";
        dot.style.borderColor = "#150D18";
        dot.style.borderWidth = "1.5px";
        label.style.opacity = "1";
      } else if (next === "interactive") {
        dot.style.width = "28px";
        dot.style.height = "28px";
        dot.style.backgroundColor = "rgba(255, 194, 61, 0.14)";
        dot.style.borderColor = "#FFC23D";
        dot.style.borderWidth = "1.5px";
        label.style.opacity = "0";
      } else {
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.backgroundColor = "#E1213A";
        dot.style.borderColor = "transparent";
        dot.style.borderWidth = "0px";
        label.style.opacity = "0";
      }
    };

    const render = () => {
      cx += (mx - cx) * 0.26;
      cy += (my - cy) * 0.26;
      dot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (sprinkles.length > 0) {
        if (!canvasDirty) {
          canvas.style.display = "block";
          canvasDirty = true;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = sprinkles.length - 1; i >= 0; i--) {
          const s = sprinkles[i];
          s.life += 1;
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.06;
          s.rot += s.vrot;
          const alpha = Math.max(0, 1 - s.life / s.maxLife);
          if (alpha <= 0) {
            sprinkles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot);
          ctx.fillStyle = s.color;
          ctx.fillRect(-4, -1.5, 8, 3);
          ctx.restore();
        }
      } else if (canvasDirty) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = "none";
        canvasDirty = false;
      }

      // Stop RAF automatically once settled & sprinkle-free (0% idle CPU)
      if (
        Math.abs(mx - cx) > 0.35 ||
        Math.abs(my - cy) > 0.35 ||
        sprinkles.length > 0
      ) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        cx = mx;
        cy = my;
        lastX = mx;
        lastY = my;
        visible = true;
        dot.style.opacity = "1";
      }

      const dx = mx - lastX;
      const dy = my - lastY;
      if (dx * dx + dy * dy > 900 && sprinkles.length < 24) {
        sprinkles.push({
          x: mx,
          y: my,
          vx: dx * 0.04 + (Math.random() - 0.5) * 1.2,
          vy: dy * 0.04 + (Math.random() - 0.5) * 1.2 + 0.5,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.16,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          color:
            SPRINKLE_COLORS[
              Math.floor(Math.random() * SPRINKLE_COLORS.length)
            ],
        });
      }
      lastX = mx;
      lastY = my;

      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-cursor='taste']")) {
        setMode("taste");
      } else if (
        target?.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setMode("interactive");
      } else {
        setMode("default");
      }

      ensureLoop();
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-0 z-[94] h-full w-full"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          width: 10,
          height: 10,
          backgroundColor: "#E1213A",
          opacity: 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-150 ease-out will-change-transform"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0 }}
          className="font-led text-[10px] tracking-[0.12em] text-[#150D18] whitespace-nowrap transition-opacity duration-150"
        >
          TASTE →
        </span>
      </div>
    </>
  );
}
