"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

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

const SPRINKLE_COLORS = ["#FFC23D", "#F6EAD7"];

function formatCursorLabel(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.toLowerCase() === "taste") return "taste →";
  return trimmed;
}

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

    gsap.set(dot, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const moveX = gsap.quickTo(dot, "x", { duration: 0.22, ease: "power3.out" });
    const moveY = gsap.quickTo(dot, "y", { duration: 0.22, ease: "power3.out" });

    let lastX = -100;
    let lastY = -100;
    let visible = false;
    let canvasDirty = false;
    let rafId = 0;
    let activeMode = "default";
    const sprinkles: Sprinkle[] = [];

    const setMode = (nextMode: string, pillText = "") => {
      if (activeMode === nextMode && (!pillText || label.textContent === pillText)) {
        return;
      }
      activeMode = nextMode;

      if (nextMode === "pill") {
        label.textContent = pillText;
        dot.style.width = `${Math.max(68, pillText.length * 8 + 26)}px`;
        dot.style.height = "30px";
        dot.style.backgroundColor = "#F6EAD7";
        dot.style.borderColor = "#150D18";
        dot.style.borderWidth = "1.5px";
        label.style.opacity = "1";
      } else if (nextMode === "interactive") {
        dot.style.width = "26px";
        dot.style.height = "26px";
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

    const renderSprinkles = () => {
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
      if (sprinkles.length > 0) {
        rafId = window.requestAnimationFrame(renderSprinkles);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      const mx = e.clientX;
      const my = e.clientY;
      if (!visible) {
        gsap.set(dot, { x: mx, y: my });
        lastX = mx;
        lastY = my;
        visible = true;
        dot.style.opacity = "1";
      } else {
        moveX(mx);
        moveY(my);
      }

      const dx = mx - lastX;
      const dy = my - lastY;
      if (dx * dx + dy * dy > 780 && sprinkles.length < 24) {
        sprinkles.push({
          x: mx,
          y: my,
          vx: dx * 0.04 + (Math.random() - 0.5) * 1.2,
          vy: dy * 0.04 + (Math.random() - 0.5) * 1.2 + 0.45,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.16,
          life: 0,
          maxLife: 22 + Math.random() * 14,
          color:
            SPRINKLE_COLORS[
              Math.floor(Math.random() * SPRINKLE_COLORS.length)
            ],
        });
        if (!rafId) rafId = window.requestAnimationFrame(renderSprinkles);
      }
      lastX = mx;
      lastY = my;

      const target = e.target as HTMLElement | null;
      const customCursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const cursorVal = customCursorEl?.dataset.cursor;
      if (cursorVal) {
        setMode("pill", formatCursorLabel(cursorVal));
      } else if (
        target?.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setMode("interactive");
      } else {
        setMode("default");
      }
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
          className="font-data text-[10px] tracking-[0.12em] uppercase text-[#150D18] whitespace-nowrap transition-opacity duration-150"
        >
          taste →
        </span>
      </div>
    </>
  );
}
