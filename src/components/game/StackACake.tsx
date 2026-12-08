"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { playCandleWhoosh, playLiftDing, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";

interface LayerBlock {
  x: number;
  width: number;
  color: string;
  icing: string;
}

interface FallingTrim {
  x: number;
  y: number;
  width: number;
  vy: number;
  color: string;
  alpha: number;
}

const PALETTE = [
  { color: "#3A1F19", icing: "#F6EAD7" },
  { color: "#8F1D2C", icing: "#FFF8EE" },
  { color: "#89B06C", icing: "#F4C9D2" },
  { color: "#D18132", icing: "#FFC23D" },
  { color: "#4E271D", icing: "#E1213A" },
  { color: "#F2D7A8", icing: "#FFC23D" },
  { color: "#6E1F35", icing: "#F6EAD7" },
] as const;

const CANVAS_H = 290;
const LAYER_H = 28;
const BASE_Y = 258;
const START_WIDTH = 132;
const MIN_SURVIVAL_WIDTH = 22;
const PERFECT_TOLERANCE = 3.5;
const SHOT_CLOCK_MS = 3200; // 3.2s per drop!

/**
 * Playable Canvas 2D Footer Arcade: "Stack-a-Cake" (Hard Mode).
 * - Crisp 1:1 responsive canvas width (zero horizontal stretch!).
 * - Narrower 132px base tier, steep escalating speed + sine surge after Tier 3,
 *   tight 3.5px Perfect snap, minimum 22px balance threshold, and a 3.2s drop shot-clock!
 * - Demand-driven RAF (0% CPU when idle or off-screen).
 */
export function StackACake() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [failReason, setFailReason] = useState<string>("");
  const [unlockedCode, setUnlockedCode] = useState(false);
  const [perfectFlash, setPerfectFlash] = useState(false);
  const [streak, setStreak] = useState(0);

  const stateRef = useRef({
    width: 640,
    inView: false,
    status: "idle" as "idle" | "playing" | "gameover",
    stack: [] as LayerBlock[],
    trims: [] as FallingTrim[],
    activeX: 120,
    activeW: START_WIDTH,
    baseSpeed: 4.5,
    dir: 1 as 1 | -1,
    phase: 0,
    score: 0,
    streak: 0,
    tierStartedAt: 0,
    lastFrameAt: 0,
  });

  const drawFrameRef = useRef<() => void>(() => {});
  const startLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("7h_stack_best") || "0");
      if (saved > 0) setBest(saved);
      if (saved >= 7) setUnlockedCode(true);
    } catch {
      // ignore
    }
  }, []);

  const triggerGameOver = useCallback((reason: string) => {
    const s = stateRef.current;
    s.status = "gameover";
    setFailReason(reason);
    setStatus("gameover");
    setStreak(0);
  }, []);

  const startGame = useCallback(() => {
    playPop();
    const s = stateRef.current;
    const baseW = Math.min(START_WIDTH, Math.floor(s.width * 0.34));
    const baseX = (s.width - baseW) / 2;

    s.stack = [
      {
        x: baseX,
        width: baseW,
        color: PALETTE[0].color,
        icing: PALETTE[0].icing,
      },
    ];
    s.trims = [];
    s.activeW = baseW;
    s.activeX = 18;
    s.baseSpeed = 4.6;
    s.dir = 1;
    s.phase = 0;
    s.score = 0;
    s.streak = 0;
    s.tierStartedAt = performance.now();
    s.lastFrameAt = performance.now();
    s.status = "playing";

    setScore(0);
    setStreak(0);
    setFailReason("");
    setStatus("playing");
    startLoopRef.current();
  }, []);

  const dropLayer = useCallback(() => {
    const s = stateRef.current;
    if (s.status !== "playing") {
      startGame();
      return;
    }

    const prev = s.stack[s.stack.length - 1];
    const diff = s.activeX - prev.x;
    const absDiff = Math.abs(diff);

    // Missed completely
    if (absDiff >= s.activeW - 2) {
      triggerGameOver("Missed the stack completely!");
      return;
    }

    let nextX = s.activeX;
    let nextW = s.activeW;

    if (absDiff <= PERFECT_TOLERANCE) {
      // Razor-sharp PERFECT landing!
      nextX = prev.x;
      // Micro +4px recovery reward on a 2+ perfect streak (capped at base width)
      const bonus = s.streak >= 1 ? 4 : 0;
      nextW = Math.min(START_WIDTH, prev.width + bonus);
      nextX = prev.x - (nextW - prev.width) / 2;
      s.streak += 1;
      setStreak(s.streak);
      setPerfectFlash(true);
      window.setTimeout(() => setPerfectFlash(false), 480);
      playPop();
    } else {
      // Strict trim of any overhang
      const overlapStart = Math.max(prev.x, s.activeX);
      const overlapEnd = Math.min(prev.x + prev.width, s.activeX + s.activeW);
      nextX = overlapStart;
      nextW = overlapEnd - overlapStart;
      s.streak = 0;
      setStreak(0);

      // Too narrow to balance -> Cake collapses!
      if (nextW < MIN_SURVIVAL_WIDTH) {
        triggerGameOver("Too thin to balance! The cake toppled.");
        return;
      }

      const trimW = s.activeW - nextW;
      const trimX = diff < 0 ? s.activeX : overlapEnd;
      const layerY = BASE_Y - Math.min(s.stack.length, 6) * LAYER_H;
      const pal = PALETTE[s.stack.length % PALETTE.length];
      s.trims.push({
        x: trimX,
        y: layerY,
        width: trimW,
        vy: 1.8,
        color: pal.color,
        alpha: 1,
      });
      playPop();
    }

    const pal = PALETTE[s.stack.length % PALETTE.length];
    s.stack.push({
      x: nextX,
      width: nextW,
      color: pal.color,
      icing: pal.icing,
    });

    s.score += 1;
    setScore(s.score);

    setBest((prevBest) => {
      const nextBest = Math.max(prevBest, s.score);
      try {
        window.localStorage.setItem("7h_stack_best", String(nextBest));
      } catch {
        // ignore
      }
      return nextBest;
    });

    if (s.score === 7) {
      setUnlockedCode(true);
      playLiftDing();
      showToast("7 TIERS STACKED! Counter code STACK7 unlocked 🍰");
    }

    // Prepare next harder tier
    s.activeW = nextW;
    const fromLeft = s.score % 2 === 1;
    s.activeX = fromLeft ? 16 : Math.max(16, s.width - nextW - 16);
    s.dir = fromLeft ? 1 : -1;
    // Steep arcade acceleration (4.6 -> 10.6 px/frame)
    s.baseSpeed = Math.min(10.8, 4.6 + s.score * 0.72);
    s.phase = Math.random() * Math.PI * 2;
    s.tierStartedAt = performance.now();
  }, [startGame, triggerGameOver]);

  // Pause rendering when scrolled off-screen; resume only if actively playing
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        stateRef.current.inView = visible;
        if (visible) {
          drawFrameRef.current();
          if (stateRef.current.status === "playing") {
            stateRef.current.lastFrameAt = performance.now();
            startLoopRef.current();
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // Responsive 1:1 Canvas sizing (no stretch) + demand-driven RAF loop
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resizeCanvas = () => {
      const cssW = Math.max(300, Math.floor(stage.clientWidth));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stateRef.current.width = cssW;
      canvas.width = cssW * dpr;
      canvas.height = CANVAS_H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawOnce();
    };

    const drawLayer = (
      x: number,
      y: number,
      w: number,
      color: string,
      icing: string
    ) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, LAYER_H - 2, 5);
      ctx.fill();

      ctx.fillStyle = icing;
      ctx.beginPath();
      ctx.roundRect(x, y, w, 5, [5, 5, 1, 1]);
      ctx.fill();
    };

    const drawOnce = () => {
      const s = stateRef.current;
      const W = s.width;
      const now = performance.now();
      const dtScale = s.lastFrameAt
        ? Math.min(2, (now - s.lastFrameAt) / 16.67)
        : 1;
      s.lastFrameAt = now;

      ctx.clearRect(0, 0, W, CANVAS_H);

      // Center pedestal plate
      const plateW = Math.min(280, W * 0.62);
      ctx.fillStyle = "rgba(246, 234, 215, 0.16)";
      ctx.beginPath();
      ctx.roundRect((W - plateW) / 2, BASE_Y + 2, plateW, 7, 4);
      ctx.fill();

      // Subtle center guide line
      ctx.strokeStyle = "rgba(255, 194, 61, 0.09)";
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(W / 2, 24);
      ctx.lineTo(W / 2, BASE_Y);
      ctx.stroke();
      ctx.setLineDash([]);

      const visibleCount = 6;
      const shiftLayers = Math.max(0, s.stack.length - visibleCount);

      s.stack.forEach((b, i) => {
        const y = BASE_Y - (i + 1 - shiftLayers) * LAYER_H;
        if (y > CANVAS_H + 20) return;
        drawLayer(b.x, y, b.width, b.color, b.icing);
      });

      if (s.status === "playing") {
        // Shot-clock countdown per tier (tightens slightly as tiers climb)
        const limit = Math.max(1900, SHOT_CLOCK_MS - s.score * 140);
        const elapsed = now - s.tierStartedAt;
        const pct = Math.max(0, 1 - elapsed / limit);

        // Draw top shot-clock bar inside canvas
        ctx.fillStyle = "rgba(246, 234, 215, 0.1)";
        ctx.fillRect(16, 12, W - 32, 4);
        ctx.fillStyle = pct < 0.32 ? "#E1213A" : "#FFC23D";
        ctx.fillRect(16, 12, (W - 32) * pct, 4);

        if (pct <= 0) {
          triggerGameOver("Time ran out! Drop faster before the sponge cools.");
          return;
        }

        // Deceptive speed surge after Tier 2 (sine wave modulation!)
        s.phase += 0.08 * dtScale;
        const surge =
          s.score >= 2 ? 1 + Math.sin(s.phase) * Math.min(0.42, s.score * 0.08) : 1;
        const stepPx = s.baseSpeed * surge * dtScale;

        s.activeX += s.dir * stepPx;
        if (s.activeX <= 14) {
          s.activeX = 14;
          s.dir = 1;
        } else if (s.activeX + s.activeW >= W - 14) {
          s.activeX = W - 14 - s.activeW;
          s.dir = -1;
        }

        const activeY =
          BASE_Y - (s.stack.length + 1 - shiftLayers) * LAYER_H;
        const pal = PALETTE[s.stack.length % PALETTE.length];
        drawLayer(s.activeX, activeY, s.activeW, pal.color, pal.icing);
      } else if (s.status === "idle") {
        const w1 = Math.min(START_WIDTH, Math.floor(W * 0.34));
        const w2 = Math.floor(w1 * 0.84);
        drawLayer(
          (W - w1) / 2,
          BASE_Y - LAYER_H,
          w1,
          PALETTE[0].color,
          PALETTE[0].icing
        );
        drawLayer(
          (W - w2) / 2,
          BASE_Y - LAYER_H * 2,
          w2,
          PALETTE[1].color,
          PALETTE[1].icing
        );
      }

      for (let i = s.trims.length - 1; i >= 0; i--) {
        const t = s.trims[i];
        t.y += t.vy * dtScale;
        t.vy += 0.38 * dtScale;
        t.alpha -= 0.032 * dtScale;
        if (t.alpha <= 0) {
          s.trims.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = t.alpha;
        ctx.fillStyle = t.color;
        ctx.beginPath();
        ctx.roundRect(t.x, t.y, t.width, LAYER_H - 4, 4);
        ctx.fill();
        ctx.restore();
      }
    };

    const tick = () => {
      const s = stateRef.current;
      drawOnce();
      if (s.inView && (s.status === "playing" || s.trims.length > 0)) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      stateRef.current.lastFrameAt = performance.now();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    drawFrameRef.current = drawOnce;
    startLoopRef.current = ensureLoop;
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerGameOver]);

  const handleCopyCode = async () => {
    playCandleWhoosh();
    try {
      await navigator.clipboard.writeText("STACK7");
      showToast("STACK7 copied · Show at Civil Lines counter for a sweet perk!");
    } catch {
      showToast("Code: STACK7. Show at the Civil Lines counter!");
    }
  };

  return (
    <div
      ref={wrapRef}
      className="rounded-2xl border border-[var(--halo)]/30 bg-[var(--night-elevated)]/90 p-5 sm:p-7 space-y-4"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-3 text-center sm:text-left">
        <div>
          <span className="font-led text-[10px] tracking-[0.18em] text-[var(--halo)]">
            B1 ARCADE · STACK-A-CAKE · HARD MODE
          </span>
          <h3 className="font-shout text-2xl sm:text-3xl text-[var(--buttercream)] mt-0.5">
            STACK 7 TIERS, UNLOCK A SECRET CODE.
          </h3>
        </div>

        <div className="flex items-center gap-2.5 font-led text-xs">
          {streak >= 2 && status === "playing" && (
            <span className="rounded-md bg-[var(--cherry)] px-2.5 py-1.5 text-[var(--buttercream)]">
              {streak}x PERFECT
            </span>
          )}
          <span className="rounded-md border border-[var(--line-dark)] bg-[var(--night)] px-3 py-1.5 text-[var(--buttercream)]">
            TIERS <strong className="text-[var(--halo)]">{score}</strong>/7
          </span>
          <span className="rounded-md border border-[var(--line-dark)] bg-[var(--night)] px-3 py-1.5 text-[var(--buttercream)]/75">
            BEST {best}
          </span>
        </div>
      </div>

      {/* Playable 1:1 Aspect Canvas Stage */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-label="Stack-a-Cake game canvas. Click or press Space to drop a sponge layer before the timer expires."
        onClick={dropLayer}
        onKeyDown={(e) => {
          if (e.code === "Space" || e.key === "Enter") {
            e.preventDefault();
            dropLayer();
          }
        }}
        className="relative overflow-hidden rounded-xl border border-[var(--line-dark)] bg-[var(--night-deep)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[var(--halo)]"
      >
        <canvas
          ref={canvasRef}
          style={{ height: `${CANVAS_H}px` }}
          className="block w-full"
        />

        {/* Perfect Landing Flash */}
        {perfectFlash && (
          <span className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 rounded-full bg-[var(--halo)] px-3 py-0.5 font-led text-[11px] text-[var(--night)]">
            PERFECT!
          </span>
        )}

        {/* Idle / Game Over Overlay */}
        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--night-deep)]/75 text-center p-4 gap-3">
            <p className="font-scribble text-2xl sm:text-3xl text-[var(--halo)]">
              {status === "gameover"
                ? failReason || `Crumbs! You stacked ${score} ${score === 1 ? "tier" : "tiers"}.`
                : "Beat the timer & speed surges. Drop 7 tight sponge tiers."}
            </p>
            {status === "gameover" && (
              <p className="font-led text-xs text-[var(--buttercream)]/70">
                STACKED {score} OF 7 TIERS
              </p>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cherry)] px-5 py-2.5 font-led text-xs tracking-[0.14em] text-[var(--buttercream)] hover:bg-[var(--buttercream)] hover:text-[var(--night)] transition-colors cursor-pointer"
            >
              {status === "gameover" ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  TRY AGAIN
                </>
              ) : (
                "START STACKING →"
              )}
            </button>
          </div>
        )}
      </div>

      {/* Reward Unlock Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {unlockedCode ? (
          <div className="flex flex-wrap items-center gap-3 w-full justify-between rounded-xl border border-[var(--halo)]/50 bg-[var(--halo)]/10 px-4 py-2.5">
            <p className="font-led text-xs text-[var(--halo)]">
              UNLOCKED · SHOW CODE{" "}
              <strong className="text-[var(--buttercream)] underline">
                STACK7
              </strong>{" "}
              AT OUR CIVIL LINES COUNTER
            </p>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--halo)] px-3.5 py-1 font-led text-[11px] text-[var(--night)] hover:bg-[var(--buttercream)] transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              COPY STACK7
            </button>
          </div>
        ) : (
          <p className="font-led text-[11px] text-[var(--muted-on-dark)] text-center sm:text-left w-full">
            TAP OR SPACE TO DROP · 3.2S SHOT-CLOCK PER TIER · REACH 7 FOR SECRET CODE
          </p>
        )}
      </div>
    </div>
  );
}
