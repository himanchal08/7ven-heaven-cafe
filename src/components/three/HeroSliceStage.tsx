"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Box, Sparkles } from "lucide-react";
import { assets } from "@/config/assets";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

const GlbSliceCanvas = dynamic(() => import("./GlbSliceCanvas"), {
  ssr: false,
});

/**
 * Unboxed Floating Hero Centerpiece Stage:
 * - Default: photorealistic transparent cake slice cutout (`hero-slice-cutout.webp`)
 *   floating freely with zero frame, soft volumetric candle-halo backlight & 3D pointer tilt.
 * - Optional 1-click toggle to inspect the interactive React Three Fiber GLB (`cake-slice-hero.glb`).
 */
export function HeroSliceStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<"studio" | "3d">("studio");

  const slot = assets.three.heroSlice;

  // Smooth desktop 3D perspective tilt following cursor
  useEffect(() => {
    const stage = stageRef.current;
    const card = tiltRef.current;
    if (!stage || !card) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let rx = 0;
    let ry = 0;

    const update = () => {
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      rafId = 0;
    };

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      ry = nx * 18;
      rx = -ny * 14;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onLeave = () => {
      rx = 0;
      ry = 0;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    stage.addEventListener("mousemove", onMove);
    stage.addEventListener("mouseleave", onLeave);

    return () => {
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex aspect-square w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[390px] xl:max-w-[480px] items-center justify-center select-none"
    >
      {/* Warm radial candle-halo backlight (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(255,194,61,0.3) 0%, rgba(225,33,58,0.14) 38%, transparent 68%)",
        }}
      />

      {/* Soft ground shadow ellipse (zero CSS filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 h-10 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.65) 0%, transparent 72%)",
        }}
      />

      {/* Floating Unboxed Cutout or Live 3D GLB */}
      <div
        ref={tiltRef}
        data-cursor="taste"
        onClick={() => {
          if (viewMode === "studio") {
            playPop();
            scrollToTarget("#order-cake");
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Signature cake slice: jump to Build-a-Cake Studio"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            scrollToTarget("#order-cake");
          }
        }}
        className="relative z-10 h-[92%] w-[92%] flex items-center justify-center transition-transform duration-300 ease-out will-change-transform animate-float-slow cursor-pointer"
      >
        {viewMode === "3d" && slot.glb ? (
          <GlbSliceCanvas url={slot.glb} />
        ) : (
          <img
            src={slot.fallbackImage}
            alt={slot.alt}
            fetchPriority="high"
            draggable={false}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {/* Floating Real Garnish Cutouts (bounded cleanly on mobile so zero horizontal clip) */}
      <img
        src={assets.garnish.cherry}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute top-0 right-1 sm:right-3 z-20 w-12 sm:w-16 xl:w-20 h-auto object-contain rotate-12 animate-float-slow"
      />
      <img
        src={assets.garnish.chocoCurl}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute top-1/2 left-0 sm:-left-4 z-20 w-12 sm:w-16 xl:w-20 h-auto object-contain -rotate-12"
      />
      <img
        src={assets.garnish.sprinkles}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-10 right-0 sm:-right-2 z-0 w-16 sm:w-24 xl:w-28 h-auto object-contain opacity-85 rotate-6"
      />

      {/* Subtle handwritten note tag */}
      <div className="pointer-events-none absolute bottom-2 sm:bottom-8 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 xl:-left-4 z-20 -rotate-3 sm:-rotate-6 rounded-md border border-[var(--halo)]/35 bg-[var(--night-deep)]/95 px-3 py-1.5 sm:px-3.5 sm:py-2 whitespace-nowrap">
        <p className="font-scribble text-lg sm:text-xl leading-none text-[var(--halo)]">
          100% eggless · baked fresh
        </p>
        <p className="mt-1 font-led text-[10px] tracking-[0.14em] text-[var(--buttercream)]/70">
          CIVIL LINES · TILL 12 AM
        </p>
      </div>

      {/* Tiny 2D Studio / 3D GLB Switcher Pill */}
      {slot.glb && (
        <div className="absolute -bottom-1 right-2 z-30 inline-flex items-center rounded-full border border-[var(--line-dark)] bg-[var(--night-deep)]/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playPop();
              setViewMode("studio");
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-led text-[10px] tracking-wider transition-colors cursor-pointer ${
              viewMode === "studio"
                ? "bg-[var(--buttercream)] text-[var(--night)]"
                : "text-[var(--buttercream)]/70 hover:text-[var(--buttercream)]"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            SLICE
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playPop();
              setViewMode("3d");
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-led text-[10px] tracking-wider transition-colors cursor-pointer ${
              viewMode === "3d"
                ? "bg-[var(--halo)] text-[var(--night)]"
                : "text-[var(--buttercream)]/70 hover:text-[var(--buttercream)]"
            }`}
          >
            <Box className="w-3 h-3" />
            3D GLB
          </button>
        </div>
      )}
    </div>
  );
}
