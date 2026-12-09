"use client";

import React, { useEffect, useRef } from "react";
import { assets } from "@/config/assets";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

export function HeroSliceStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const cherryTopRef = useRef<HTMLImageElement>(null);
  const cherryLowRef = useRef<HTMLImageElement>(null);
  const sprinklesRef = useRef<HTMLImageElement>(null);

  const slot = assets.three.heroSlice;

  useEffect(() => {
    const stage = stageRef.current;
    const card = tiltRef.current;
    if (!stage || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let rx = 0;
    let ry = 0;
    let px = 0;
    let py = 0;
    let touchPressed = false;
    let cachedRect: DOMRect | null = stage.getBoundingClientRect();

    const refreshRect = () => {
      cachedRect = stage.getBoundingClientRect();
    };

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

    const applyTiltAt = (clientX: number, clientY: number) => {
      const rect = cachedRect ?? stage.getBoundingClientRect();
      cachedRect = rect;
      if (!rect.width || !rect.height) return;
      px = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
      py = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
      ry = px * 18;
      rx = -py * 14;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      refreshRect();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        touchPressed = true;
        refreshRect();
        applyTiltAt(e.clientX, e.clientY);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && !touchPressed) return;
      applyTiltAt(e.clientX, e.clientY);
    };

    const onLeave = () => {
      touchPressed = false;
      rx = 0;
      ry = 0;
      px = 0;
      py = 0;
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    stage.addEventListener("pointerenter", onPointerEnter, { passive: true });
    stage.addEventListener("pointerdown", onPointerDown, { passive: true });
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerup", onLeave, { passive: true });
    stage.addEventListener("pointercancel", onLeave, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("resize", refreshRect, { passive: true });
    window.addEventListener("scroll", refreshRect, { passive: true });

    return () => {
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onLeave);
      stage.removeEventListener("pointercancel", onLeave);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", refreshRect);
      window.removeEventListener("scroll", refreshRect);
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
          playPop();
          scrollToTarget("#order-cake");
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
        <img
          src={slot.fallbackImage}
          alt={slot.alt}
          fetchPriority="high"
          draggable={false}
          className="h-full w-full object-contain"
        />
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
    </div>
  );
}
