"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Download, ExternalLink, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  useMidnightMode,
  useSitePalette,
  showToast,
} from "@/lib/motion/floorStore";
import { playCandleWhoosh, playPop } from "@/lib/motion/sound";
import {
  buildDailyStackCode,
  drawCakeTier,
  drawCandle7,
  drawStonewarePlate,
  exportStoryReceiptPng,
  playFailThud,
  playTierChime,
  playWinChord,
  readDomPaletteState,
  resolveCakeGameTheme,
  type CakeGameTheme,
  type CakeLayerColors,
} from "@/components/stackACakeHelpers";

type GamePhase = "idle" | "swinging" | "celebrating" | "won" | "gameover";

interface LandedLayer {
  x: number;
  width: number;
  colors: CakeLayerColors;
  seed: number;
  squash: number;
}

interface FallingTrim {
  x: number;
  y: number;
  width: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  colors: CakeLayerColors;
  seed: number;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  kind: "crumb" | "puff" | "confetti";
}

const CANVAS_H = 368;
const LAYER_H = 30;
const BASE_Y = 330;
const PERFECT_TOLERANCE_PX = 2.5;
const TIER_SPEEDS = [310, 385, 460, 540, 625, 710, 800] as const;
const TIER_LIMITS_MS = [2600, 2200, 1850, 1550, 1300, 1100, 950] as const;

function calcStartWidth(playfieldW: number): number {
  return Math.min(182, Math.max(92, Math.round(playfieldW * 0.28)));
}

function getSpeedForTier(tierNum1Based: number): number {
  if (tierNum1Based <= TIER_SPEEDS.length) {
    return TIER_SPEEDS[tierNum1Based - 1];
  }
  return 800 + (tierNum1Based - 7) * 42;
}

function getTimeLimitMsForTier(tierNum1Based: number, bonusMs: number): number {
  const base =
    tierNum1Based <= TIER_LIMITS_MS.length
      ? TIER_LIMITS_MS[tierNum1Based - 1]
      : Math.max(820, 950 - (tierNum1Based - 7) * 35);
  return base + bonusMs;
}

function computeFailHeadline(score: number, timedOut: boolean): string {
  if (score === 0) {
    return timedOut ? "TIME UP! DROP FASTER · 0 TIERS" : "MISSED THE PLATE COMPLETELY";
  }
  if (timedOut) {
    return "TIME UP! GANACHE SET";
  }
  if (score >= 5 && score <= 6) {
    return `SO CLOSE! TIER ${score + 1} SLIPPED`;
  }
  if (score >= 7) {
    return `GLORIOUS STACK · ${score} TIERS`;
  }
  return `TOWER TOPPLED · ${score} ${score === 1 ? "TIER" : "TIERS"}`;
}

export function StackACakeGame() {
  const paletteId = useSitePalette();
  const { isMidnight } = useMidnightMode();

  const [theme, setTheme] = useState<CakeGameTheme>(() =>
    resolveCakeGameTheme(paletteId, isMidnight)
  );
  const themeRef = useRef<CakeGameTheme>(theme);

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerFillRef = useRef<HTMLDivElement>(null);

  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [failReason, setFailReason] = useState("");
  const [unlockedCode, setUnlockedCode] = useState<string | null>(null);
  const [perfectFlash, setPerfectFlash] = useState<string | null>(null);

  const bestRef = useRef(0);
  const perfectTimerRef = useRef<number | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);

  const stateRef = useRef({
    width: 520,
    inView: false,
    focused: false,
    phase: "idle" as GamePhase,
    stack: [] as LandedLayer[],
    trims: [] as FallingTrim[],
    particles: [] as Particle[],
    startW: 218,
    activeX: 80,
    activeW: 218,
    dir: 1 as 1 | -1,
    surgePhase: 0,
    swayPhase: 0,
    swayOffset: 0,
    score: 0,
    streak: 0,
    bonusMs: 0,
    cameraY: 0,
    targetCameraY: 0,
    candleDropped: false,
    candleY: -45,
    tierStartedAt: 0,
    tierLimitMs: 3400,
    lastFrameAt: 0,
    unlockedCode: null as string | null,
  });

  const drawFrameRef = useRef<() => void>(() => {});
  const startLoopRef = useRef<() => void>(() => {});

  // Keep game theme synchronized immediately when palette or midnight changes without resetting state
  useEffect(() => {
    const syncTheme = () => {
      const dom = readDomPaletteState();
      const resolved = resolveCakeGameTheme(dom.paletteId, dom.isMidnight);
      themeRef.current = resolved;
      setTheme(resolved);
      drawFrameRef.current();
    };

    syncTheme();

    const observer = new MutationObserver(() => syncTheme());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-palette", "data-theme", "class", "style"],
    });

    return () => observer.disconnect();
  }, [paletteId, isMidnight]);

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
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
    };
  }, []);

  const spawnBurst = (
    cx: number,
    cy: number,
    kind: Particle["kind"],
    count: number
  ) => {
    const s = stateRef.current;
    const t = themeRef.current;
    for (let i = 0; i < count; i++) {
      const angle =
        kind === "puff"
          ? -Math.PI + Math.random() * Math.PI
          : Math.random() * Math.PI * 2;
      const speed =
        kind === "confetti"
          ? 70 + Math.random() * 190
          : 45 + Math.random() * 125;
      s.particles.push({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (kind === "confetti" ? 110 : 50),
        size: kind === "crumb" ? 2.5 + Math.random() * 2.5 : 3.5 + Math.random() * 3.5,
        color:
          kind === "puff"
            ? t.text
            : t.sprinkles[Math.floor(Math.random() * t.sprinkles.length)],
        alpha: 1,
        kind,
      });
    }
  };

  const triggerGameOver = useCallback((timedOut: boolean, explicitReason?: string) => {
    const s = stateRef.current;
    if (s.phase === "gameover") return;
    s.phase = "gameover";
    playFailThud();
    setFailReason(explicitReason ?? computeFailHeadline(s.score, timedOut));
    setPhase("gameover");
    if (timerFillRef.current) {
      timerFillRef.current.style.width = timedOut ? "0%" : timerFillRef.current.style.width;
    }
  }, []);

  const prepareNextTier = useCallback((tierNum1Based: number, widthPx: number) => {
    const s = stateRef.current;
    s.activeW = widthPx;
    const margin = 12;

    // Randomize spawn side from Tier 2+ to break muscle memory
    const randomSide =
      tierNum1Based >= 2 ? (Math.random() < 0.5 ? 1 : -1) : 1;
    s.dir = randomSide;
    s.activeX = s.dir === 1 ? margin : Math.max(margin, s.width - widthPx - margin);
    s.tierLimitMs = getTimeLimitMsForTier(tierNum1Based, s.bonusMs);
    s.bonusMs = 0;
    s.tierStartedAt = performance.now();
    s.surgePhase = Math.random() * Math.PI * 2;
  }, []);

  const startGame = useCallback(() => {
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
      celebrateTimerRef.current = null;
    }
    playPop();
    const s = stateRef.current;
    const startW = calcStartWidth(s.width);

    s.stack = [];
    s.trims = [];
    s.particles = [];
    s.startW = startW;
    s.score = 0;
    s.streak = 0;
    s.bonusMs = 0;
    s.cameraY = 0;
    s.targetCameraY = 0;
    s.swayPhase = 0;
    s.swayOffset = 0;
    s.candleDropped = false;
    s.candleY = -45;
    s.unlockedCode = null;
    s.lastFrameAt = performance.now();
    prepareNextTier(1, startW);
    s.phase = "swinging";

    setScore(0);
    setUnlockedCode(null);
    setFailReason("");
    setPerfectFlash(null);
    setPhase("swinging");
    wrapRef.current?.focus({ preventScroll: true });
    startLoopRef.current();
  }, [prepareNextTier]);

  const continueEndless = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== "won") return;
    playPop();
    s.lastFrameAt = performance.now();
    prepareNextTier(s.score + 1, s.activeW);
    s.phase = "swinging";
    setPhase("swinging");
    wrapRef.current?.focus({ preventScroll: true });
    startLoopRef.current();
  }, [prepareNextTier]);

  const handleDropAttempt = useCallback(
    (isTrustedInput: boolean) => {
      if (!isTrustedInput) return;
      const s = stateRef.current;
      if (s.phase !== "swinging") return;

      try {
        navigator.vibrate?.(15);
      } catch {
      }

      const activeSway = s.score >= 4 ? s.swayOffset : 0;
      const targetLayer =
        s.score === 0
          ? { x: Math.round((s.width - s.startW) / 2), width: s.startW }
          : {
              x: s.stack[s.stack.length - 1].x + activeSway,
              width: s.stack[s.stack.length - 1].width,
            };

      const left = Math.max(targetLayer.x, s.activeX);
      const right = Math.min(
        targetLayer.x + targetLayer.width,
        s.activeX + s.activeW
      );
      const overlap = right - left;
      const tierColors =
        themeRef.current.tiers[s.score % themeRef.current.tiers.length];

      if (overlap <= 0) {
        const dropY = BASE_Y - (s.score + 1) * LAYER_H + s.cameraY;
        s.trims.push({
          x: s.activeX,
          y: dropY,
          width: s.activeW,
          vx: s.dir * 35,
          vy: 90,
          rot: 0,
          vrot: s.dir * 2.6,
          colors: tierColors,
          seed: s.score + 1,
          alpha: 1,
        });
        spawnBurst(s.activeX + s.activeW / 2, dropY + LAYER_H / 2, "crumb", 14);
        triggerGameOver(false);
        return;
      }

      let placedScreenX = left;
      let placedW = overlap;
      const alignmentDelta = Math.abs(s.activeX - targetLayer.x);
      const isPerfect = alignmentDelta <= PERFECT_TOLERANCE_PX;

      if (isPerfect) {
        placedScreenX = targetLayer.x;
        placedW = targetLayer.width;
        s.streak += 1;
        s.bonusMs = 150;

        let flashLabel = "PERFECT!";
        if (s.streak > 0 && s.streak % 3 === 0) {
          const grownW = Math.min(s.startW, placedW + 8);
          placedScreenX -= (grownW - placedW) / 2;
          placedW = grownW;
          flashLabel = "3X STREAK · +8PX!";
        }

        setPerfectFlash(flashLabel);
        if (perfectTimerRef.current !== null) {
          window.clearTimeout(perfectTimerRef.current);
        }
        perfectTimerRef.current = window.setTimeout(() => {
          setPerfectFlash(null);
          perfectTimerRef.current = null;
        }, 620);

        const impactY = BASE_Y - (s.score + 1) * LAYER_H + s.cameraY;
        spawnBurst(placedScreenX + placedW / 2, impactY, "puff", 16);
      } else {
        s.streak = 0;
        s.bonusMs = 0;
        const trimW = s.activeW - overlap;
        if (trimW > 2) {
          const trimX = s.activeX < targetLayer.x ? s.activeX : right;
          const trimDir = s.activeX < targetLayer.x ? -1 : 1;
          const trimY = BASE_Y - (s.score + 1) * LAYER_H + s.cameraY;
          s.trims.push({
            x: trimX,
            y: trimY,
            width: trimW,
            vx: trimDir * 48,
            vy: 60,
            rot: 0,
            vrot: trimDir * 3.1,
            colors: tierColors,
            seed: s.score + 11,
            alpha: 1,
          });
          spawnBurst(trimX + trimW / 2, trimY + LAYER_H / 2, "crumb", 10);
        }

        if (placedW < s.startW * 0.36) {
          triggerGameOver(false);
          return;
        }
      }

      // Store landed x in un-swayed tower coordinates
      const canonicalX = placedScreenX - activeSway;
      s.stack.push({
        x: canonicalX,
        width: placedW,
        colors: tierColors,
        seed: s.score + 1,
        squash: 1,
      });

      const nextScore = s.score + 1;
      s.score = nextScore;
      setScore(nextScore);

      // Keep top of tower framed comfortably in endless runs
      s.targetCameraY = Math.max(0, (nextScore - 5) * LAYER_H);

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
        s.candleY = 18;
        s.phase = "celebrating";
        const code = buildDailyStackCode();
        s.unlockedCode = code;
        setUnlockedCode(code);
        setPhase("celebrating");

        playCandleWhoosh();
        playWinChord();

        const crownCenterX = placedScreenX + placedW / 2;
        const crownY = BASE_Y - 7 * LAYER_H + s.cameraY;
        spawnBurst(crownCenterX, crownY - 12, "confetti", 48);
        showToast(`7 TIERS! Secret code ${code} unlocked 🕯️`);

        celebrateTimerRef.current = window.setTimeout(() => {
          celebrateTimerRef.current = null;
          if (stateRef.current.phase === "celebrating") {
            stateRef.current.phase = "won";
            setPhase("won");
          }
        }, 720);
        return;
      }

      if (nextScore === 10) {
        showToast("10 TIERS · MASTER BAKER! Receipt PNG unlocked 🏆");
      }

      playTierChime(nextScore, isPerfect);
      prepareNextTier(nextScore + 1, placedW);
    },
    [prepareNextTier, triggerGameOver]
  );

  // Main Canvas animation & DPR renderer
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
      if (oldW > 0 && Math.abs(oldW - cssW) > 2) {
        const dx = (cssW - oldW) / 2;
        s.stack.forEach((b) => {
          b.x += dx;
        });
        s.activeX += dx;
        s.startW = calcStartWidth(cssW);
      }
      drawFrame();
    };

    const drawFrame = () => {
      const s = stateRef.current;
      const t = themeRef.current;
      const W = s.width;
      const now = performance.now();
      const rawDtSec = (now - (s.lastFrameAt || now)) / 1000;
      const dtSec = Math.min(0.05, Math.max(0.001, rawDtSec));
      s.lastFrameAt = now;

      // Smooth camera scroll for stacked height > 5
      s.cameraY += (s.targetCameraY - s.cameraY) * Math.min(1, dtSec * 8);

      // Update escalating tower sway from Tier 5+ (stronger at Tier 7+)
      if (s.phase === "swinging" && s.score >= 4) {
        const amp = s.score >= 6 ? 11 : 4.5;
        s.swayPhase += dtSec * (s.score >= 6 ? 3.1 : 2.2);
        s.swayOffset = Math.sin(s.swayPhase) * amp;
      } else if (s.phase !== "won" && s.phase !== "celebrating") {
        s.swayOffset *= Math.max(0, 1 - dtSec * 6);
      }

      // Clear & paint themed backdrop
      ctx.clearRect(0, 0, W, CANVAS_H);
      ctx.fillStyle = t.playfieldBg;
      ctx.fillRect(0, 0, W, CANVAS_H);

      // Stoneware plate sizing matches starting tier width
      const centerX = W / 2;
      const plateHalfW = Math.max(64, Math.round((s.startW || calcStartWidth(W)) * 0.58));

      // Personal Best altitude marker
      if (bestRef.current > 0) {
        const pbY = BASE_Y - bestRef.current * LAYER_H + s.cameraY;
        if (pbY > 24 && pbY < BASE_Y - 12) {
          ctx.save();
          ctx.strokeStyle = t.pbLine;
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(14, pbY);
          ctx.lineTo(W - 14, pbY);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = t.accent;
          ctx.font = "bold 12px monospace";
          ctx.textAlign = "left";
          ctx.fillText(`PB: ${String(bestRef.current).padStart(2, "0")}`, 16, pbY - 5);
          ctx.restore();
        }
      }

      // Draw stoneware pedestal plate (shifts down with cameraY if > 5 tiers)
      const activeSway = s.score >= 4 ? s.swayOffset : 0;
      const plateY = BASE_Y + s.cameraY;
      if (plateY < CANVAS_H + 30) {
        drawStonewarePlate(ctx, centerX + activeSway, plateY, plateHalfW, t);
      }

      // Draw idle showcase cake when idle with empty stack
      if (s.phase === "idle" && s.stack.length === 0) {
        for (let i = 0; i < 3; i++) {
          const w = plateHalfW * 1.48 - i * 24;
          drawCakeTier(ctx, {
            x: centerX - w / 2,
            y: BASE_Y - (i + 1) * LAYER_H,
            width: w,
            height: LAYER_H,
            palette: t.tiers[i % t.tiers.length],
            theme: t,
            seed: i + 1,
            showRosettes: true,
            showSprinkles: true,
          });
        }
      }

      // Draw landed cake stack
      s.stack.forEach((layer, idx) => {
        if (layer.squash > 0.01) {
          layer.squash *= Math.pow(0.002, dtSec);
        } else {
          layer.squash = 0;
        }
        const scaleX = 1 + layer.squash * 0.1;
        const scaleY = 1 - layer.squash * 0.18;
        const drawW = layer.width * scaleX;
        const drawH = LAYER_H * scaleY;
        const drawX = layer.x + activeSway - (drawW - layer.width) / 2;
        const drawY = BASE_Y - (idx + 1) * LAYER_H + s.cameraY + (LAYER_H - drawH);

        if (drawY > CANVAS_H + 40 || drawY + drawH < -40) return;

        drawCakeTier(ctx, {
          x: drawX,
          y: drawY,
          width: drawW,
          height: drawH,
          palette: layer.colors,
          theme: t,
          seed: layer.seed,
          showRosettes: true,
          showSprinkles: true,
        });
      });

      // Draw glowing "7" candle when dropped
      if (s.candleDropped && s.stack.length >= 7) {
        const crown = s.stack[s.stack.length - 1];
        const targetCandleY = BASE_Y - s.stack.length * LAYER_H + s.cameraY;
        s.candleY += (targetCandleY - s.candleY) * Math.min(1, dtSec * 11);
        drawCandle7(
          ctx,
          crown.x + activeSway + crown.width / 2,
          s.candleY,
          now / 1000,
          t
        );
      }

      // Active suspended swinging cake layer + drop guides
      if (s.phase === "swinging") {
        const tierNum = s.score + 1;
        const elapsedMs = now - s.tierStartedAt;
        const remainingRatio = Math.max(0, 1 - elapsedMs / s.tierLimitMs);

        // Update 60fps Oven Heat DOM bar cleanly
        if (timerFillRef.current) {
          timerFillRef.current.style.width = `${(remainingRatio * 100).toFixed(1)}%`;
          timerFillRef.current.style.backgroundColor =
            remainingRatio < 0.3 ? t.danger : t.accent;
          timerFillRef.current.classList.toggle("animate-pulse", remainingRatio < 0.3);
        }

        if (elapsedMs >= s.tierLimitMs) {
          triggerGameOver(true);
        } else {
          const basePxPerSec = getSpeedForTier(tierNum);
          s.surgePhase += dtSec * (tierNum >= 6 ? 6.8 : 5.2);

          // Tiers 3+ add asymmetric speed surge near center to punish rhythm counting
          const centerDistRatio =
            1 - Math.min(1, Math.abs(s.activeX + s.activeW / 2 - W / 2) / (W * 0.5));
          const surge =
            tierNum >= 3
              ? 1 + centerDistRatio * 0.36 + Math.sin(s.surgePhase) * 0.24
              : 1;

          s.activeX += basePxPerSec * surge * s.dir * dtSec;
          const minX = 10;
          const maxX = Math.max(minX + 4, W - s.activeW - 10);
          if (s.activeX >= maxX) {
            s.activeX = maxX;
            s.dir = -1;
          } else if (s.activeX <= minX) {
            s.activeX = minX;
            s.dir = 1;
          }

          const activeY = 44;
          const activeCenterX = s.activeX + s.activeW / 2;

          // Subtle velocity pendulum tilt (+-5 deg)
          const tiltRad = ((s.dir * surge * 3.8) * Math.PI) / 180;
          const clampedTilt = Math.max((-5 * Math.PI) / 180, Math.min((5 * Math.PI) / 180, tiltRad));

          // Hanging baker's rope
          ctx.save();
          ctx.strokeStyle = t.rope;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(activeCenterX - s.dir * 8, 0);
          ctx.lineTo(activeCenterX, activeY);
          ctx.stroke();

          ctx.strokeStyle = t.accent;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(activeCenterX, activeY - 2, 4.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Suspended cake tier rotated with velocity tilt
          const activeColors = t.tiers[s.score % t.tiers.length];
          ctx.save();
          ctx.translate(activeCenterX, activeY + LAYER_H / 2);
          ctx.rotate(clampedTilt);
          drawCakeTier(ctx, {
            x: -s.activeW / 2,
            y: -LAYER_H / 2,
            width: s.activeW,
            height: LAYER_H,
            palette: activeColors,
            theme: t,
            seed: s.score + 1,
            showRosettes: true,
            showSprinkles: true,
          });
          ctx.restore();
        }
      }

      // Sheared overhang tumbling slices
      for (let i = s.trims.length - 1; i >= 0; i--) {
        const tr = s.trims[i];
        tr.x += tr.vx * dtSec;
        tr.y += tr.vy * dtSec;
        tr.vy += 640 * dtSec;
        tr.rot += tr.vrot * dtSec;
        tr.alpha -= 1.25 * dtSec;

        if (tr.alpha <= 0 || tr.y > CANVAS_H + 60) {
          s.trims.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, tr.alpha);
        ctx.translate(tr.x + tr.width / 2, tr.y + LAYER_H / 2);
        ctx.rotate(tr.rot);
        drawCakeTier(ctx, {
          x: -tr.width / 2,
          y: -LAYER_H / 2,
          width: tr.width,
          height: LAYER_H,
          palette: tr.colors,
          theme: t,
          seed: tr.seed,
          showRosettes: false,
          showSprinkles: false,
        });
        ctx.restore();
      }

      // Particles (crumbs, cream puffs, confetti)
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        p.vy += (p.kind === "puff" ? 120 : 380) * dtSec;
        p.alpha -= (p.kind === "confetti" ? 0.68 : 1.45) * dtSec;

        if (p.alpha <= 0) {
          s.particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.kind === "confetti") {
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      const needsAnim =
        s.phase === "swinging" ||
        s.phase === "celebrating" ||
        s.candleDropped ||
        s.trims.length > 0 ||
        s.particles.length > 0 ||
        s.stack.some((b) => b.squash > 0.01) ||
        Math.abs(s.targetCameraY - s.cameraY) > 0.4;

      if (needsAnim) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const tick = () => drawFrame();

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

  // Pause timer if scrolled out of view & resume cleanly
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        stateRef.current.inView = visible;
        if (visible && stateRef.current.phase === "swinging") {
          stateRef.current.lastFrameAt = performance.now();
          startLoopRef.current();
        }
      },
      { threshold: 0.1 }
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // Safe Spacebar keyboard drop (never intercepts inputs/selects/textareas)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !e.isTrusted || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const s = stateRef.current;
      if (s.phase === "swinging" && (s.focused || s.inView)) {
        e.preventDefault();
        handleDropAttempt(true);
      } else if (s.phase === "idle" && s.focused) {
        e.preventDefault();
        startGame();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleDropAttempt, startGame]);

  const copyCode = async () => {
    if (!unlockedCode) return;
    playPop();
    try {
      await navigator.clipboard.writeText(unlockedCode);
      showToast(`Code ${unlockedCode} copied! Show win screen at B1 counter 🍰`);
    } catch {
      showToast(`Code: ${unlockedCode}`);
    }
  };

  const whatsappClaimHref = unlockedCode
    ? siteConfig.contact.whatsappPrefill(
        `Hi 7ven Heaven Cafe! I just stacked ${score} tiers on STACK-A-CAKE and unlocked today's code ${unlockedCode}!`
      )
    : "#";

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
      aria-label="Stack-a-Cake mini-game. Tap playfield or press Spacebar to drop cake tiers."
      style={{
        backgroundColor: theme.frameBg,
        borderColor: theme.frameBorder,
        color: theme.text,
      }}
      className="rounded-2xl border overflow-hidden focus-visible:outline-1 focus-visible:outline-[var(--halo)] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)]"
    >
      {/* Top arcade header */}
      <div
        style={{ borderColor: theme.frameBorder }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 sm:px-5 py-3"
      >
        <span className="font-data text-xl leading-none tracking-[0.08em]">
          STACK-A-CAKE
        </span>
        <div className="flex items-center gap-4 font-data text-lg leading-none tracking-[0.08em]">
          <span style={{ color: theme.mutedText }}>
            SCORE:{" "}
            <strong style={{ color: theme.accent }} className="font-normal">
              {String(score).padStart(2, "0")}
            </strong>
          </span>
          <span style={{ color: theme.mutedText }}>
            HIGH SCORE:{" "}
            <strong style={{ color: theme.text }} className="font-normal">
              {String(best).padStart(2, "0")}
            </strong>
          </span>
        </div>
      </div>

      {/* Full-width Oven Heat timer progress bar */}
      <div
        style={{
          backgroundColor: theme.playfieldBg,
          borderColor: theme.frameBorder,
        }}
        className="w-full h-2.5 border-b overflow-hidden px-1 py-0.5 flex items-center"
      >
        <div
          ref={timerFillRef}
          style={{
            width: phase === "swinging" ? "100%" : "0%",
            backgroundColor: theme.accent,
          }}
          className="h-full rounded-full"
        />
      </div>

      {/* Playfield + Crisp Hairline Right Callout Column */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_144px]">
        <div
          ref={stageRef}
          onClick={(e) => handleDropAttempt(e.nativeEvent.isTrusted)}
          role="button"
          tabIndex={-1}
          aria-label="Drop cake layer"
          className="relative w-full h-[368px] overflow-hidden cursor-pointer select-none"
        >
          <canvas ref={canvasRef} className="block w-full h-full" />

          {/* Mobile compact badge for Score 7+ reward goal */}
          <div
            aria-hidden="true"
            style={{ color: theme.accent }}
            className="pointer-events-none flex md:hidden items-center gap-1.5 absolute right-3 top-3 z-10 -rotate-2"
          >
            <span className="font-scribble text-base leading-none">
              {unlockedCode ? `CODE: ${unlockedCode}` : "SCORE 7+ → WIN"}
            </span>
          </div>

          {perfectFlash && (
            <div
              style={{ backgroundColor: theme.accent, color: theme.playfieldBg }}
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 rounded-full px-4 py-1 font-data text-lg leading-none tracking-[0.08em] shadow-lg"
            >
              {perfectFlash}
            </div>
          )}

          {phase === "swinging" && (
            <div className="pointer-events-none absolute bottom-3 left-3 z-10">
              <span
                style={{ backgroundColor: theme.cherry, color: "#FFFFFF" }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-data text-base leading-none tracking-[0.08em] shadow-md"
              >
                DROP LAYER [SPACE] ↓
              </span>
            </div>
          )}

          {/* Idle Overlay */}
          {phase === "idle" && (
            <div
              style={{ backgroundColor: `${theme.playfieldBg}B8` }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3.5 backdrop-blur-[2px] p-5 text-center"
            >
              <p
                style={{ color: theme.accent }}
                className="font-scribble text-2xl sm:text-[1.75rem] leading-[1.2]"
              >
                Stack 7 tiers to light the golden candle
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (e.nativeEvent.isTrusted) startGame();
                }}
                className="btn-cherry-icing px-6 py-2.5 text-sm"
              >
                <span>Drop layer [Space] ↓</span>
              </button>
            </div>
          )}

          {/* Win Overlay (Tier 7 reached) */}
          {phase === "won" && unlockedCode && (
            <div
              style={{ backgroundColor: `${theme.playfieldBg}E0` }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 backdrop-blur-xs p-5 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <span
                style={{ color: theme.accent }}
                className="font-data text-base leading-none tracking-[0.12em]"
              >
                CANDLE LIT · {score} TIERS
              </span>
              <h3
                style={{ color: theme.text }}
                className="font-display text-2xl sm:text-3xl leading-[1.1]"
              >
                TODAY&apos;S CODE: {unlockedCode}
              </h3>
              <p
                style={{ color: theme.mutedText }}
                className="text-xs sm:text-sm max-w-xs"
              >
                Show win screen at Civil Lines counter · Valid on 500g+ orders.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={copyCode}
                  style={{ backgroundColor: theme.accent, color: theme.playfieldBg }}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-data text-base leading-none tracking-[0.06em] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span>COPY {unlockedCode}</span>
                  <Copy className="w-3.5 h-3.5" />
                </button>

                <a
                  href={whatsappClaimHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playPop()}
                  className="btn-cherry-icing px-4 py-2 text-xs sm:text-sm"
                >
                  <span>Claim on WhatsApp →</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={continueEndless}
                  style={{
                    borderColor: theme.frameBorder,
                    color: theme.text,
                  }}
                  className="rounded-full border px-4 py-1.5 font-display text-xs cursor-pointer hover:opacity-80 transition-opacity"
                >
                  Keep Stacking (Endless) →
                </button>
                {score >= 10 && (
                  <button
                    type="button"
                    onClick={() =>
                      exportStoryReceiptPng(score, best, unlockedCode, theme)
                    }
                    style={{
                      borderColor: theme.frameBorder,
                      color: theme.accent,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-data text-sm leading-none cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Score Receipt</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Game Over Overlay */}
          {phase === "gameover" && (
            <div
              style={{ backgroundColor: `${theme.playfieldBg}CC` }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 backdrop-blur-[2px] p-5 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-display text-2xl sm:text-3xl leading-[1.12]">
                {failReason}
              </p>
              {unlockedCode && (
                <p
                  style={{ color: theme.accent }}
                  className="font-data text-base leading-none tracking-[0.06em]"
                >
                  DAILY REWARD UNLOCKED: {unlockedCode}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (e.nativeEvent.isTrusted) startGame();
                  }}
                  className="btn-cherry-icing px-5 py-2.5 text-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Play again</span>
                </button>
                {unlockedCode && (
                  <>
                    <button
                      type="button"
                      onClick={copyCode}
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.playfieldBg,
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-data text-base leading-none tracking-[0.06em] cursor-pointer"
                    >
                      <span>COPY {unlockedCode}</span>
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={whatsappClaimHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playPop()}
                      style={{
                        borderColor: theme.frameBorder,
                        color: theme.text,
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-display text-xs cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <span>Claim on WhatsApp →</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
                {score >= 10 && (
                  <button
                    type="button"
                    onClick={() =>
                      exportStoryReceiptPng(score, best, unlockedCode, theme)
                    }
                    style={{
                      borderColor: theme.frameBorder,
                      color: theme.text,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-data text-base leading-none cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Score Receipt</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Desktop Sidebar Callout (matches arcade mockup wireframe divider) */}
        <aside
          aria-hidden="true"
          style={{
            borderColor: theme.frameBorder,
            backgroundColor: theme.playfieldBg,
            color: theme.accent,
          }}
          className="hidden md:flex flex-col items-center justify-center gap-3 border-l px-3 py-6 text-center select-none"
        >
          <div className="font-scribble text-lg leading-[1.2] -rotate-3">
            <p className="font-scribble text-lg leading-[1.2]">SCORE 7+ →</p>
            <p className="font-scribble text-lg leading-[1.2] underline underline-offset-4">
              {unlockedCode ? `CODE: ${unlockedCode}` : "SECRET CODE"}
            </p>
          </div>
          <svg
            width="28"
            height="48"
            viewBox="0 0 28 48"
            fill="none"
            className="drop-shadow-[0_0_12px_rgba(255,194,61,0.45)]"
          >
            <path
              d="M14 2 C18 8, 18 14, 14 17 C10 14, 10 8, 14 2 Z"
              fill="#FFC23D"
            />
            <circle cx="14" cy="11" r="2.2" fill="#FFF8E7" />
            <path
              d="M7 21 H21 V25 L12.5 44 H8.5 L15.5 25 H7 V21 Z"
              fill="#FFC23D"
              stroke={theme.playfieldBg}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </aside>
      </div>
    </div>
  );
}
