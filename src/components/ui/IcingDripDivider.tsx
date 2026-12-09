"use client";

import React, { useId, useMemo } from "react";
import { useSitePalette } from "@/lib/motion/floorStore";
import { getPaletteSpec } from "@/config/themes";

interface IcingDripDividerProps {
  topColor: string;
  bottomColor: string;
  rimColor?: string;
  seed?: string | number;
  roleMode?: "hero-to-stairs" | "stairs-to-wonders";
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // Murmur3 32-bit finalizer so adjacent IDs diverge completely
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

function createRng(seedNum: number): () => number {
  let s = seedNum || 1;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < 4; i++) next();
  return next;
}

interface ValleyNode {
  kind: "wave" | "drip";
  cx: number;
  y: number;
  neckW: number;
  bulbW: number;
  tilt: number;
}

function buildFluid2DDrip(
  seedKey: string,
  width: number,
  maxDropY: number
): string {
  const rng = createRng(hashSeed(seedKey));
  const f = (n: number) => n.toFixed(1);
  const isDesktop = width > 900;

  // Choose an overall silhouette mood so transitions vary visibly in rhythm
  const moodRoll = rng();
  const dripChance =
    moodRoll < 0.34 ? 0.36 : moodRoll < 0.68 ? 0.56 : 0.72;
  const maxDrips = moodRoll < 0.34 ? (isDesktop ? 3 : 2) : isDesktop ? 6 : 4;

  const valleys: ValleyNode[] = [];
  const edgePad = isDesktop ? 90 : 62;
  let cursorX = edgePad * (0.65 + rng() * 0.7);
  let dripTotal = 0;
  let prevWasDrip = false;

  while (cursorX < width - edgePad) {
    const canDrip = dripTotal < maxDrips && (!prevWasDrip || rng() > 0.7);
    const makeDrip: boolean = canDrip && rng() < dripChance;

    if (makeDrip) {
      dripTotal += 1;
      prevWasDrip = true;

      const sizeRoll = rng();
      const tipY =
        sizeRoll < 0.25
          ? maxDropY * (0.48 + rng() * 0.14) // short cute drop
          : sizeRoll < 0.62
            ? maxDropY * (0.66 + rng() * 0.14) // medium drop
            : maxDropY * (0.84 + rng() * 0.13); // deep dramatic drop

      const neckW = (isDesktop ? 10 : 9) + rng() * 6;
      const bulbW = neckW + 2.2 + rng() * 5;

      valleys.push({
        kind: "drip",
        cx: cursorX,
        y: tipY,
        neckW,
        bulbW,
        tilt: (rng() - 0.5) * 4,
      });

      // Irregular spacing after a drip: tight double-drip vs wide calm swell
      const step = isDesktop
        ? rng() > 0.65
          ? 125 + rng() * 45
          : 185 + rng() * 115
        : 95 + rng() * 65;
      cursorX += step;
    } else {
      prevWasDrip = false;
      valleys.push({
        kind: "wave",
        cx: cursorX,
        y: 34 + rng() * 24,
        neckW: 0,
        bulbW: 0,
        tilt: 0,
      });

      const waveStep = isDesktop ? 140 + rng() * 110 : 88 + rng() * 60;
      cursorX += waveStep;
    }
  }

  // Ensure at least 2 distinct drips on desktop (1 on mobile)
  const minRequired = isDesktop ? 2 : 1;
  if (dripTotal < minRequired) {
    if (valleys.length === 0) {
      valleys.push({
        kind: "drip",
        cx: width * (0.35 + rng() * 0.3),
        y: maxDropY * 0.86,
        neckW: 12,
        bulbW: 16,
        tilt: 0,
      });
    } else {
      for (let idx = 0; idx < valleys.length && dripTotal < minRequired; idx++) {
        if (valleys[idx].kind === "wave") {
          valleys[idx] = {
            ...valleys[idx],
            kind: "drip",
            y: maxDropY * (0.72 + rng() * 0.2),
            neckW: (isDesktop ? 11 : 10) + rng() * 4,
            bulbW: (isDesktop ? 15 : 14) + rng() * 4,
            tilt: (rng() - 0.5) * 3,
          };
          dripTotal += 1;
        }
      }
    }
  }

  const peaks: { x: number; y: number }[] = [{ x: 0, y: 16 + rng() * 14 }];
  for (let i = 0; i < valleys.length - 1; i++) {
    const span = valleys[i + 1].cx - valleys[i].cx;
    const midX = valleys[i].cx + span * (0.42 + rng() * 0.16);
    peaks.push({ x: midX, y: 12 + rng() * 16 });
  }
  peaks.push({ x: width, y: 16 + rng() * 14 });

  const d: string[] = [`M0,${f(peaks[0].y)}`];

  for (let i = 0; i < valleys.length; i++) {
    const pLeft = peaks[i];
    const pRight = peaks[i + 1];
    const v = valleys[i];

    if (v.kind === "wave") {
      const dx1 = v.cx - pLeft.x;
      d.push(
        `C${f(pLeft.x + dx1 * 0.48)},${f(pLeft.y)} ${f(v.cx - dx1 * 0.48)},${f(v.y)} ${f(v.cx)},${f(v.y)}`
      );
      const dx2 = pRight.x - v.cx;
      d.push(
        `C${f(v.cx + dx2 * 0.48)},${f(v.y)} ${f(pRight.x - dx2 * 0.48)},${f(pRight.y)} ${f(pRight.x)},${f(pRight.y)}`
      );
    } else {
      const leftNeckX = Math.max(pLeft.x + 14, v.cx - v.neckW);
      const rightNeckX = Math.min(pRight.x - 14, v.cx + v.neckW);
      const topAnchorY = Math.max(pLeft.y, pRight.y);
      const neckY =
        topAnchorY + (v.y - topAnchorY) * (0.4 + rng() * 0.1);
      const dropSpan = v.y - neckY;

      d.push(
        `C${f(pLeft.x + (leftNeckX - pLeft.x) * 0.6)},${f(pLeft.y)} ${f(leftNeckX)},${f(pLeft.y + (neckY - pLeft.y) * 0.36)} ${f(leftNeckX)},${f(neckY)}`
      );
      d.push(
        `C${f(leftNeckX - (v.bulbW - v.neckW) * 0.55)},${f(neckY + dropSpan * 0.48)} ${f(v.cx - v.bulbW + v.tilt)},${f(v.y)} ${f(v.cx + v.tilt)},${f(v.y)}`
      );
      d.push(
        `C${f(v.cx + v.bulbW + v.tilt)},${f(v.y)} ${f(rightNeckX + (v.bulbW - v.neckW) * 0.55)},${f(neckY + dropSpan * 0.48)} ${f(rightNeckX)},${f(neckY)}`
      );
      d.push(
        `C${f(rightNeckX)},${f(pRight.y + (neckY - pRight.y) * 0.36)} ${f(pRight.x - (pRight.x - rightNeckX) * 0.6)},${f(pRight.y)} ${f(pRight.x)},${f(pRight.y)}`
      );
    }
  }

  return `${d.join(" ")} L${width},0 L0,0 Z`;
}

export function IcingDripDivider({
  topColor,
  bottomColor,
  seed,
  roleMode,
}: IcingDripDividerProps) {
  const reactId = useId();
  const uid = reactId.replace(/:/g, "");
  const paletteId = useSitePalette();
  const isLightHero = getPaletteSpec(paletteId).isLightHero;

  let resolvedTop = topColor;
  let resolvedBottom = bottomColor;
  if (roleMode === "hero-to-stairs") {
    resolvedTop = isLightHero ? "var(--buttercream)" : "var(--night)";
    resolvedBottom = isLightHero ? "var(--night)" : "var(--buttercream)";
  } else if (roleMode === "stairs-to-wonders") {
    resolvedTop = isLightHero ? "var(--night)" : "var(--buttercream)";
    resolvedBottom = getPaletteSpec(paletteId).wondersBg[0] ?? "var(--night)";
  }

  const seedBase =
    seed !== undefined ? String(seed) : `${resolvedTop}-${resolvedBottom}-${uid}`;

  const { mobileFill, desktopFill } = useMemo(
    () => ({
      mobileFill: buildFluid2DDrip(`${seedBase}-mobile`, 640, 96),
      desktopFill: buildFluid2DDrip(`${seedBase}-desktop`, 1440, 114),
    }),
    [seedBase]
  );

  if (roleMode === "stairs-to-wonders" && isLightHero) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: resolvedBottom }}
      className="relative z-20 w-full leading-none overflow-hidden -mt-px select-none"
    >
      <svg
        viewBox="0 0 640 104"
        preserveAspectRatio="none"
        className="block sm:hidden w-full h-[58px]"
      >
        <path d={mobileFill} fill={resolvedTop} />
      </svg>

      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="hidden sm:block w-full h-[72px] md:h-[90px] lg:h-[104px]"
      >
        <path d={desktopFill} fill={resolvedTop} />
      </svg>
    </div>
  );
}
