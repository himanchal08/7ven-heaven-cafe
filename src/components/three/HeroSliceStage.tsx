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

export function HeroSliceStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const cherryTopRef = useRef<HTMLImageElement>(null);
  const cherryLowRef = useRef<HTMLImageElement>(null);
  const sprinklesRef = useRef<HTMLImageElement>(null);
  const [viewMode, setViewMode] = useState<"studio" | "3d">("studio");
  const [canLoad3d, setCanLoad3d] = useState(false);

  const slot = assets.three.heroSlice;

  useEffect(() => {
    if (!slot.glb) return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setCanLoad3d(true), 600);
    return () => window.clearTimeout(id);
  }, [slot.glb]);

  useEffect(() => {
    const stage = stageRef.current;
    const card = tiltRef.current;
    if (!stage || !card) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let rx = 0;
    let ry = 0;
    let px = 0;
    let py = 0;

    const update = () => {
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (cherryTopRef.current) {
        cherryTopRef.current.style.transform = `translate3d(${(px * 18).toFixed(1)}px, ${(py * 14).toFixed(1)}px, 0) rotate(12deg)`;
      }
      if (cherryLowRef.current) {
        cherryLowRef.current.style.transform = `translate3d(${(-px * 14).toFixed(1)}px, ${(-py * 12).toFixed(1)}px, 0) rotate(-14deg)`;
      }
      if (sprinklesRef.current) {
        sprinklesRef.current.style.transform = `translate3d(${(px * 8).toFixed(1)}px, ${(py * 8).toFixed(1)}px, 0) rotate(6deg)`;
      }
      rafId = 0;
    };

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
      ry = px * 18;
      rx = -py * 14;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onLeave = () => {
      rx = 0;
      ry = 0;
      px = 0;
      py = 0;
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
      className="relative mx-auto flex aspect-square w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[360px] xl:max-w-[440px] items-center justify-center select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(255,194,61,0.28) 0%, rgba(225,33,58,0.12) 40%, transparent 68%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 h-9 w-52 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.68) 0%, transparent 72%)",
        }}
      />

      <div
        ref={tiltRef}
        data-cursor="taste →"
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
        {viewMode === "3d" && slot.glb && canLoad3d ? (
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

      <img
        ref={cherryTopRef}
        src={assets.garnish.cherry}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute top-2 right-0 sm:right-2 z-20 w-11 sm:w-14 xl:w-16 h-auto object-contain rotate-12 transition-transform duration-200 ease-out will-change-transform"
      />
      <img
        ref={cherryLowRef}
        src={assets.garnish.chocoCurl}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-12 left-0 sm:-left-4 z-20 w-12 sm:w-14 xl:w-16 h-auto object-contain -rotate-12 transition-transform duration-200 ease-out will-change-transform"
      />
      <img
        ref={sprinklesRef}
        src={assets.garnish.sprinkles}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-6 right-0 sm:-right-3 z-0 w-16 sm:w-24 xl:w-28 h-auto object-contain opacity-85 rotate-6 transition-transform duration-200 ease-out will-change-transform"
      />

      {slot.glb && canLoad3d && (
        <div className="absolute -bottom-1 right-2 z-30 inline-flex items-center rounded-full border border-[var(--line-dark)] bg-[var(--night-deep)]/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playPop();
              setViewMode("studio");
            }}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-data text-base leading-none tracking-[0.06em] transition-colors cursor-pointer ${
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
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-data text-base leading-none tracking-[0.06em] transition-colors cursor-pointer ${
              viewMode === "3d"
                ? "bg-[var(--halo)] text-[var(--night)]"
                : "text-[var(--buttercream)]/70 hover:text-[var(--buttercream)]"
            }`}
          >
            <Box className="w-3 h-3" />
            3D
          </button>
        </div>
      )}
    </div>
  );
}
