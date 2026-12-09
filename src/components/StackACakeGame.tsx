"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { playCandleWhoosh, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";

interface LayerBlock {
  x: number;
  width: number;
  color: string;
  icing: string;
  squash: number;
}

interface FallingTrim {
  x: number;
  y: number;
  width: number;
  vy: number;
  color: string;
  alpha: number;
}

interface ConfettiSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  color: string;
  alpha: number;
}

const PALETTE = [
  { color: "#4A251B", icing: "#F6EAD7" },
  { color: "#8F1D2C", icing: "#FFF8EE" },
  { color: "#5A2F22", icing: "#F6EAD7" },
  { color: "#B86E2E", icing: "#FFC23D" },
  { color: "#3A1F19", icing: "#F4C9D2" },
  { color: "#7B1E32", icing: "#F6EAD7" },
  { color: "#4E271D", icing: "#FFC23D" },
] as const;

const CONFETTI_COLORS = ["#FFC23D", "#E1213A", "#F6EAD7", "#F4C9D2"] as const;

const CANVAS_H = 360;
const LAYER_H = 30;
const BASE_Y = 330;
const START_WIDTH = 132;
const MIN_SURVIVAL_WIDTH = 34;
const PERFECT_TOLERANCE = 2.2;
const SHOT_CLOCK_MS = 2450;

export function StackACakeGame() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [failReason, setFailReason] = useState("");
  const [unlockedCode, setUnlockedCode] = useState(false);
  const [perfectFlash, setPerfectFlash] = useState(false);

  const stateRef = useRef({
    width: 520,
    inView: false,
    focused: false,
    status: "idle" as "idle" | "playing" | "gameover",
    stack: [] as LayerBlock[],
    trims: [] as FallingTrim[],
    confetti: [] as ConfettiSpark[],
    activeX: 60,
    activeW: START_WIDTH,
    baseSpeed: 5.4,
    dir: 1 as 1 | -1,
    phase: 0,
    score: 0,
    streak: 0,
    candleDropped: false,
    candleY: -40,
    tierStartedAt: 0,
    lastFrameAt: 0,
  });

  const drawFrameRef = useRef<() => void>(() => {});
  const startLoopRef = useRef<() => void>(() => {});
  const bestRef = useRef(0);
  const perfectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("7h_stack_best") || "0");
      if (saved > 0) {
        bestRef.current = saved;
        setBest(saved);
      }
    } catch {
    }
    return () => {
      if (perfectTimerRef.current !== null) {
        window.clearTimeout(perfectTimerRef.current);
      }
    };
  }, []);

  const triggerGameOver = useCallback((reason: string) => {
    const s = stateRef.current;
    s.status = "gameover";
    setFailReason(reason);
    setStatus("gameover");
  }, []);

  const spawnConfettiBurst = (cx: number, cy: number) => {
    const s = stateRef.current;
    for (let i = 0; i < 42; i++) {
      const angle = -Math.PI + Math.random() * Math.PI;
      const speed = 2.2 + Math.random() * 4.5;
      s.confetti.push({
        x: cx + (Math.random() - 0.5) * 28,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        alpha: 1,
      });
    }
  };

  const startGame = useCallback(() => {
    playPop();
    const s = stateRef.current;
    const baseW = Math.min(START_WIDTH, Math.floor(s.width * 0.28));
    const baseX = (s.width - baseW) / 2;

    s.stack = [
      {
        x: baseX,
        width: baseW,
        color: PALETTE[0].color,
        icing: PALETTE[0].icing,
        squash: 0,
      },
    ];
    s.trims = [];
    s.confetti = [];
    s.activeW = baseW;
    s.activeX = 16;
    s.baseSpeed = 5.4;
    s.dir = 1;
    s.phase = 0;
    s.score = 0;
    s.streak = 0;
    s.candleDropped = false;
    s.candleY = -40;
    s.tierStartedAt = performance.now();
    s.lastFrameAt = performance.now();
    s.status = "playing";

    setScore(0);
    setUnlockedCode(false);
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
    const left = Math.max(prev.x, s.activeX);
    const right = Math.min(prev.x + prev.width, s.activeX + s.activeW);
    const overlap = right - left;

    if (overlap <= 0) {
      s.trims.push({
        x: s.activeX,
        y: BASE_Y - s.stack.length * LAYER_H,
        width: s.activeW,
        vy: 1.5,
        color: PALETTE[s.stack.length % PALETTE.length].color,
        alpha: 1,
      });
      triggerGameOver("MISSED THE STACK");
      return;
    }

    let placedX = left;
    let placedW = overlap;

    if (Math.abs(s.activeX - prev.x) <= PERFECT_TOLERANCE) {
      placedX = prev.x;
      placedW = Math.min(
        START_WIDTH,
        prev.width + (s.streak >= 2 ? 3 : 0)
      );
      s.streak += 1;
      setPerfectFlash(true);
      if (perfectTimerRef.current !== null) {
        window.clearTimeout(perfectTimerRef.current);
      }
      perfectTimerRef.current = window.setTimeout(() => {
        setPerfectFlash(false);
        perfectTimerRef.current = null;
      }, 520);
      playPop();
    } else {
      s.streak = 0;
      const trimWidth = s.activeW - overlap;
      if (trimWidth > 2) {
        const trimX = s.activeX < prev.x ? s.activeX : right;
        s.trims.push({
          x: trimX,
          y: BASE_Y - s.stack.length * LAYER_H,
          width: trimWidth,
          vy: 1.2,
          color: PALETTE[s.stack.length % PALETTE.length].color,
          alpha: 1,
        });
      }

      if (placedW < MIN_SURVIVAL_WIDTH) {
        triggerGameOver("TOO NARROW TO BALANCE");
        return;
      }
      playPop();
    }

    const pal = PALETTE[s.stack.length % PALETTE.length];
    s.stack.push({
      x: placedX,
      width: placedW,
      color: pal.color,
      icing: pal.icing,
      squash: 1,
    });

    const nextScore = s.score + 1;
    s.score = nextScore;
    setScore(nextScore);

    if (nextScore > bestRef.current) {
      bestRef.current = nextScore;
      setBest(nextScore);
      try {
        window.localStorage.setItem("7h_stack_best", String(nextScore));
      } catch {
      }
    }

    if (nextScore === 7 && !s.candleDropped) {
      s.candleDropped = true;
      s.candleY = 20;
      setUnlockedCode(true);
      playCandleWhoosh();
      spawnConfettiBurst(placedX + placedW / 2, Math.max(60, BASE_Y - 7 * LAYER_H));
      showToast("7 TIERS! Secret code STACK7 unlocked 🕯️");
    }

    s.activeW = placedW;
    s.dir = nextScore % 2 === 0 ? 1 : -1;
    s.activeX = s.dir === 1 ? 14 : s.width - placedW - 14;
    s.baseSpeed = Math.min(13.8, 5.4 + nextScore * 1.15);
    s.tierStartedAt = performance.now();
  }, [startGame, triggerGameOver]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        stateRef.current.inView = visible;
        if (visible && stateRef.current.status === "playing") {
          stateRef.current.lastFrameAt = performance.now();
          startLoopRef.current();
        }
      },
      { threshold: 0.1 }
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const cssW = Math.max(260, Math.round(rect.width));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(CANVAS_H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const s = stateRef.current;
      const oldW = s.width;
      s.width = cssW;
      if (s.stack.length > 0 && oldW > 0 && Math.abs(oldW - cssW) > 2) {
        const dx = (cssW - oldW) / 2;
        s.stack.forEach((b) => {
          b.x += dx;
        });
      }
      drawFrame();
    };

    const drawRoundRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();
    };

    const drawCandle7 = (cx: number, baseY: number, timeSec: number) => {
      ctx.save();
      ctx.translate(cx, baseY);

      const flicker = Math.sin(timeSec * 14) * 1.4;
      const glow = ctx.createRadialGradient(0, -34, 2, 0, -34, 28);
      glow.addColorStop(0, "rgba(255, 194, 61, 0.55)");
      glow.addColorStop(1, "rgba(255, 194, 61, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -34, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFC23D";
      ctx.beginPath();
      ctx.moveTo(0, -44 + flicker * 0.4);
      ctx.quadraticCurveTo(6, -34, 0, -28);
      ctx.quadraticCurveTo(-6, -34, 0, -44 + flicker * 0.4);
      ctx.fill();

      ctx.fillStyle = "#E1213A";
      ctx.beginPath();
      ctx.arc(0, -33, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFC23D";
      ctx.strokeStyle = "#150D18";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-9, -24);
      ctx.lineTo(9, -24);
      ctx.lineTo(9, -19);
      ctx.lineTo(0, 0);
      ctx.lineTo(-6, 0);
      ctx.lineTo(3, -19);
      ctx.lineTo(-9, -19);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const drawFrame = () => {
      const s = stateRef.current;
      const W = s.width;
      const now = performance.now();
      const dt = Math.min(2.2, Math.max(0.4, (now - s.lastFrameAt) / 16.67));
      s.lastFrameAt = now;

      ctx.clearRect(0, 0, W, CANVAS_H);
      ctx.fillStyle = "#100913";
      ctx.fillRect(0, 0, W, CANVAS_H);

      ctx.strokeStyle = "rgba(246, 234, 215, 0.09)";
      ctx.setLineDash([4, 5]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W * 0.22, 0);
      ctx.lineTo(W * 0.22, CANVAS_H);
      ctx.moveTo(W * 0.78, 0);
      ctx.lineTo(W * 0.78, CANVAS_H);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(246, 234, 215, 0.16)";
      drawRoundRect(W / 2 - 106, BASE_Y + 2, 212, 7, 3.5);

      const visibleStack = s.stack.slice(-8);
      const stackOffset = Math.max(0, s.stack.length - 8);

      visibleStack.forEach((layer, idx) => {
        if (layer.squash > 0.01) {
          layer.squash *= Math.pow(0.8, dt);
        } else {
          layer.squash = 0;
        }
        const scaleX = 1 + layer.squash * 0.12;
        const scaleY = 1 - layer.squash * 0.2;
        const drawW = layer.width * scaleX;
        const drawH = (LAYER_H - 3) * scaleY;
        const drawX = layer.x - (drawW - layer.width) / 2;
        const drawY = BASE_Y - (idx + 1) * LAYER_H + (LAYER_H - 3 - drawH);

        ctx.fillStyle = layer.color;
        drawRoundRect(drawX, drawY, drawW, drawH, 6);

        ctx.fillStyle = layer.icing;
        drawRoundRect(drawX, drawY, drawW, 6, 3.5);
      });

      if (s.candleDropped && visibleStack.length > 0) {
        const top = visibleStack[visibleStack.length - 1];
        const targetY = BASE_Y - visibleStack.length * LAYER_H;
        s.candleY += (targetY - s.candleY) * Math.min(1, 0.18 * dt);
        drawCandle7(top.x + top.width / 2, s.candleY, now / 1000);
      }

      if (s.status === "playing") {
        const allowedMs = Math.max(1450, SHOT_CLOCK_MS - s.score * 135);
        const elapsedMs = now - s.tierStartedAt;
        const remainingRatio = Math.max(0, 1 - elapsedMs / allowedMs);

        ctx.fillStyle = "rgba(246, 234, 215, 0.09)";
        ctx.fillRect(14, 10, W - 28, 3);
        ctx.fillStyle = remainingRatio < 0.3 ? "#E1213A" : "#FFC23D";
        ctx.fillRect(14, 10, (W - 28) * remainingRatio, 3);

        if (elapsedMs >= allowedMs) {
          triggerGameOver("TIME UP! DROP FASTER");
        } else {
          s.phase += 0.115 * dt;
          const surge =
            s.score >= 1
              ? 1 + Math.sin(s.phase) * Math.min(0.45, 0.24 + s.score * 0.04)
              : 1;
          s.activeX += s.baseSpeed * surge * s.dir * dt;
          const minX = 10;
          const maxX = Math.max(minX + 4, W - s.activeW - 10);
          if (s.activeX >= maxX) {
            s.activeX = maxX;
            s.dir = -1;
          } else if (s.activeX <= minX) {
            s.activeX = minX;
            s.dir = 1;
          }

          const activeIdx = s.stack.length - stackOffset;
          const y = Math.max(28, BASE_Y - (activeIdx + 1) * LAYER_H - 12);
          const nextPal = PALETTE[s.stack.length % PALETTE.length];

          ctx.fillStyle = nextPal.color;
          drawRoundRect(s.activeX, y, s.activeW, LAYER_H - 3, 6);
          ctx.fillStyle = nextPal.icing;
          drawRoundRect(s.activeX, y, s.activeW, 6, 3.5);
        }
      }

      for (let i = s.trims.length - 1; i >= 0; i--) {
        const tr = s.trims[i];
        tr.y += tr.vy * dt;
        tr.vy += 0.45 * dt;
        tr.alpha -= 0.04 * dt;
        if (tr.alpha <= 0) {
          s.trims.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, tr.alpha);
        ctx.fillStyle = tr.color;
        drawRoundRect(tr.x, tr.y, tr.width, LAYER_H - 4, 4);
        ctx.restore();
      }

      for (let i = s.confetti.length - 1; i >= 0; i--) {
        const c = s.confetti[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vy += 0.14 * dt;
        c.rot += c.vrot * dt;
        c.alpha -= 0.015 * dt;
        if (c.alpha <= 0) {
          s.confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, c.alpha);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-3.5, -1.5, 7, 3);
        ctx.restore();
      }
    };

    const tick = () => {
      const s = stateRef.current;
      drawFrame();
      const needsAnim =
        s.inView &&
        (s.status === "playing" ||
          s.trims.length > 0 ||
          s.confetti.length > 0 ||
          s.candleDropped);

      if (needsAnim) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        stateRef.current.lastFrameAt = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrameRef.current = drawFrame;
    startLoopRef.current = startLoop;

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerGameOver]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const s = stateRef.current;
      if (s.focused || (s.inView && s.status === "playing")) {
        e.preventDefault();
        dropLayer();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dropLayer]);

  const copyCode = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText("STACK7");
      showToast("Code STACK7 copied! Show at Civil Lines counter 🍰");
    } catch {
      showToast("Show code STACK7 at Civil Lines counter");
    }
  };

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onFocus={() => {
        stateRef.current.focused = true;
      }}
      onBlur={() => {
        stateRef.current.focused = false;
      }}
      aria-label="Stack-a-Cake mini-game. Press Space or click to drop layers."
      className="rounded-xl border border-[var(--line-dark)] bg-[#100913]/95 overflow-hidden focus-visible:outline-1 focus-visible:outline-[var(--halo)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] px-4 sm:px-5 py-3">
        <span className="font-data text-xl leading-none tracking-[0.08em] text-[var(--buttercream)]">
          STACK-A-CAKE
        </span>
        <div className="flex items-center gap-4 font-data text-lg leading-none tracking-[0.08em] text-[var(--buttercream)]/80">
          <span>
            SCORE:{" "}
            <strong className="font-normal text-[var(--halo)]">
              {String(score).padStart(2, "0")}
            </strong>
          </span>
          <span>
            HIGH SCORE:{" "}
            <strong className="font-normal text-[var(--buttercream)]">
              {String(best).padStart(2, "0")}
            </strong>
          </span>
        </div>
      </div>

      <div
        ref={stageRef}
        onClick={dropLayer}
        role="button"
        tabIndex={-1}
        aria-label="Drop cake layer"
        className="relative w-full h-[360px] overflow-hidden cursor-pointer select-none"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />

        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex items-center gap-2 absolute right-4 top-6 z-10 text-[var(--halo)] -rotate-3"
        >
          <div className="text-right font-scribble text-xl leading-[1.25]">
            <p className="font-scribble text-xl leading-[1.25]">SCORE 7+ →</p>
            <p className="font-scribble text-xl leading-[1.25] underline decoration-[var(--halo)]/70 underline-offset-4">
              {unlockedCode ? "CODE: STACK7" : "SECRET CODE"}
            </p>
          </div>
          <svg width="20" height="34" viewBox="0 0 20 34" fill="none">
            <path
              d="M10 2 C13 6, 13 10, 10 12 C7 10, 7 6, 10 2 Z"
              fill="#FFC23D"
            />
            <path
              d="M5 15 H15 V18 L9 32 H6 L11 18 H5 V15 Z"
              stroke="#FFC23D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {perfectFlash && (
          <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[var(--halo)] px-3.5 py-1 font-data text-lg leading-none tracking-[0.08em] text-[#150D18]">
            PERFECT SNAP!
          </div>
        )}

        {status !== "playing" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3.5 bg-[#100913]/72 backdrop-blur-[2px] p-4 text-center">
            {status === "gameover" ? (
              <>
                <p className="font-display text-2xl sm:text-3xl leading-[1.15] text-[var(--buttercream)]">
                  {score >= 7
                    ? `7+ MASTER! ${score} TIERS`
                    : `${failReason || "CAKE TOPPLED"} · ${score} TIERS`}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="btn-cherry-icing px-5 py-2 text-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Play again</span>
                </button>
              </>
            ) : (
              <>
                <p className="font-scribble text-2xl sm:text-[1.7rem] leading-[1.25] text-[var(--halo)]">
                  Stack 7 tiers to light the golden candle
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="btn-cherry-icing px-5 py-2 text-sm"
                >
                  <span>Drop layer [Space] ↓</span>
                </button>
              </>
            )}
          </div>
        )}

        {status === "playing" && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded border border-[var(--line-dark)] bg-[#150D18]/85 px-3 py-1 font-data text-base leading-none tracking-[0.08em] text-[var(--buttercream)]/85">
            DROP LAYER [SPACE] ↓
          </div>
        )}
      </div>

      {unlockedCode && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--halo)]/30 bg-[#18101C] px-4 sm:px-5 py-3 text-center sm:text-left">
          <p className="text-caption text-[var(--buttercream)]/88">
            Show at Civil Lines counter for a sweet surprise
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--halo)] px-3.5 py-1 font-data text-lg leading-none tracking-[0.08em] text-[#150D18] hover:bg-[var(--buttercream)] transition-colors cursor-pointer"
            >
              <span>STACK7</span>
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line-dark)] px-3 py-1 font-data text-base leading-none tracking-[0.06em] text-[var(--buttercream)]/80 hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Play again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
