import type { SitePaletteId } from "@/config/themes";
import { isSoundEnabled } from "@/lib/motion/sound";

export interface CakeLayerColors {
  sponge: string;
  shade: string;
  filling: string;
  icing: string;
  rosette: string;
}

export interface CakeGameTheme {
  id: SitePaletteId;
  isMidnight: boolean;
  playfieldBg: string;
  frameBg: string;
  frameBorder: string;
  text: string;
  mutedText: string;
  accent: string;
  cherry: string;
  danger: string;
  guide: string;
  pbLine: string;
  plateTop: string;
  plateRim: string;
  plateShadow: string;
  rope: string;
  sprinkles: readonly string[];
  tiers: readonly CakeLayerColors[];
}

const THEME_MAP: Record<SitePaletteId, Omit<CakeGameTheme, "isMidnight">> = {
  light: {
    id: "light",
    playfieldBg: "#180F0C",
    frameBg: "#231712",
    frameBorder: "rgba(251, 243, 228, 0.18)",
    text: "#FBF3E4",
    mutedText: "rgba(251, 243, 228, 0.68)",
    accent: "#8AB17D",
    cherry: "#C84B31",
    danger: "#E8563A",
    guide: "rgba(251, 243, 228, 0.3)",
    pbLine: "rgba(138, 177, 125, 0.42)",
    plateTop: "#FBF3E4",
    plateRim: "#D9CCB6",
    plateShadow: "rgba(0, 0, 0, 0.48)",
    rope: "#C9AD82",
    sprinkles: ["#8AB17D", "#C84B31", "#FBF3E4", "#E6B450"],
    tiers: [
      { sponge: "#4E271C", shade: "#361810", filling: "#FBF3E4", icing: "#FBF3E4", rosette: "#FFF9EE" },
      { sponge: "#7F282C", shade: "#5A181C", filling: "#FBF3E4", icing: "#EAE0CE", rosette: "#FBF3E4" },
      { sponge: "#3E5438", shade: "#293925", filling: "#EAE0CE", icing: "#FBF3E4", rosette: "#FBF3E4" },
      { sponge: "#9A5B2C", shade: "#6E3D1B", filling: "#FBF3E4", icing: "#FBF3E4", rosette: "#FFF9EE" },
      { sponge: "#5C2F23", shade: "#3E1D14", filling: "#8AB17D", icing: "#EAE0CE", rosette: "#FBF3E4" },
      { sponge: "#8A3324", shade: "#5F1F15", filling: "#FBF3E4", icing: "#FBF3E4", rosette: "#FFF9EE" },
      { sponge: "#432219", shade: "#2B140E", filling: "#E6B450", icing: "#FBF3E4", rosette: "#FFF9EE" },
    ],
  },
  dark: {
    id: "dark",
    playfieldBg: "#121829",
    frameBg: "#1B243B",
    frameBorder: "rgba(253, 243, 215, 0.2)",
    text: "#FDF3D7",
    mutedText: "rgba(253, 243, 215, 0.68)",
    accent: "#E69F45",
    cherry: "#4663A8",
    danger: "#E8563A",
    guide: "rgba(253, 243, 215, 0.3)",
    pbLine: "rgba(230, 159, 69, 0.45)",
    plateTop: "#FDF3D7",
    plateRim: "#DECFA8",
    plateShadow: "rgba(0, 0, 0, 0.55)",
    rope: "#D8BA82",
    sprinkles: ["#E69F45", "#4663A8", "#FDF3D7", "#E87A90"],
    tiers: [
      { sponge: "#522C22", shade: "#361A13", filling: "#FDF3D7", icing: "#FDF3D7", rosette: "#FFFDF6" },
      { sponge: "#3A4E82", shade: "#253359", filling: "#F7E8C8", icing: "#FDF3D7", rosette: "#FDF3D7" },
      { sponge: "#8C3246", shade: "#5F1E2D", filling: "#FDF3D7", icing: "#F3E4BE", rosette: "#FFFDF6" },
      { sponge: "#9A622B", shade: "#6B4119", filling: "#FDF3D7", icing: "#FDF3D7", rosette: "#FFFDF6" },
      { sponge: "#452736", shade: "#2D1722", filling: "#E69F45", icing: "#F7E8C8", rosette: "#FDF3D7" },
      { sponge: "#2E3F6B", shade: "#1E2A4A", filling: "#FDF3D7", icing: "#FDF3D7", rosette: "#FFFDF6" },
      { sponge: "#4E291F", shade: "#331811", filling: "#E69F45", icing: "#FDF3D7", rosette: "#FFFDF6" },
    ],
  },
  christmas: {
    id: "christmas",
    playfieldBg: "#1A2621",
    frameBg: "#24332C",
    frameBorder: "rgba(247, 241, 229, 0.2)",
    text: "#F7F1E5",
    mutedText: "rgba(247, 241, 229, 0.68)",
    accent: "#D99B52",
    cherry: "#8E2949",
    danger: "#E24B4B",
    guide: "rgba(247, 241, 229, 0.3)",
    pbLine: "rgba(217, 155, 82, 0.45)",
    plateTop: "#F7F1E5",
    plateRim: "#D6CEBD",
    plateShadow: "rgba(0, 0, 0, 0.52)",
    rope: "#C9AA7D",
    sprinkles: ["#D99B52", "#8E2949", "#F7F1E5", "#6B967D"],
    tiers: [
      { sponge: "#4B2921", shade: "#321913", filling: "#F7F1E5", icing: "#F7F1E5", rosette: "#FFFBF2" },
      { sponge: "#7C243F", shade: "#531528", filling: "#F7F1E5", icing: "#E9E2D3", rosette: "#F7F1E5" },
      { sponge: "#2D4A3D", shade: "#1D3229", filling: "#E9E2D3", icing: "#F7F1E5", rosette: "#FFFBF2" },
      { sponge: "#945B2A", shade: "#643B18", filling: "#F7F1E5", icing: "#F7F1E5", rosette: "#FFFBF2" },
      { sponge: "#5E2334", shade: "#3D1420", filling: "#D99B52", icing: "#E9E2D3", rosette: "#F7F1E5" },
      { sponge: "#3A5447", shade: "#25382E", filling: "#F7F1E5", icing: "#F7F1E5", rosette: "#FFFBF2" },
      { sponge: "#47251E", shade: "#2E1510", filling: "#D99B52", icing: "#F7F1E5", rosette: "#FFFBF2" },
    ],
  },
};

export function resolveCakeGameTheme(
  paletteId: SitePaletteId,
  isMidnight: boolean
): CakeGameTheme {
  const base = THEME_MAP[paletteId] ?? THEME_MAP.light;
  if (!isMidnight) {
    return { ...base, isMidnight: false };
  }
  if (paletteId === "dark") {
    return {
      ...base,
      isMidnight: true,
      playfieldBg: "#0A0E1A",
      frameBg: "#101626",
      frameBorder: "rgba(230, 159, 69, 0.24)",
    };
  }
  if (paletteId === "christmas") {
    return {
      ...base,
      isMidnight: true,
      playfieldBg: "#0F1714",
      frameBg: "#16211C",
      frameBorder: "rgba(217, 155, 82, 0.24)",
    };
  }
  return { ...base, isMidnight: true };
}

export function readDomPaletteState(): {
  paletteId: SitePaletteId;
  isMidnight: boolean;
} {
  if (typeof document === "undefined") {
    return { paletteId: "light", isMidnight: false };
  }
  const el = document.documentElement;
  const rawPalette = el.getAttribute("data-palette");
  const paletteId: SitePaletteId =
    rawPalette === "dark" || rawPalette === "christmas" ? rawPalette : "light";
  const isMidnight = el.getAttribute("data-theme") === "midnight";
  return { paletteId, isMidnight };
}

export function buildDailyStackCode(): string {
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
  });
  const parts = fmt.formatToParts(new Date());
  const dd = parts.find((p) => p.type === "day")?.value ?? "09";
  const mm = parts.find((p) => p.type === "month")?.value ?? "12";
  return `STACK7-${dd}${mm}`;
}

export function drawStonewarePlate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  plateHalfW: number,
  theme: CakeGameTheme
) {
  ctx.save();

  // Soft cast shadow under stand
  ctx.fillStyle = theme.plateShadow;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 18, plateHalfW * 0.72, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pedestal base
  ctx.fillStyle = theme.plateRim;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 15, plateHalfW * 0.34, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.plateTop;
  ctx.beginPath();
  ctx.moveTo(cx - plateHalfW * 0.16, baseY + 6);
  ctx.lineTo(cx + plateHalfW * 0.16, baseY + 6);
  ctx.lineTo(cx + plateHalfW * 0.24, baseY + 15);
  ctx.lineTo(cx - plateHalfW * 0.24, baseY + 15);
  ctx.closePath();
  ctx.fill();

  // Plate underside thickness
  ctx.fillStyle = theme.plateRim;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 4, plateHalfW, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main upper platter surface
  ctx.fillStyle = theme.plateTop;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 1, plateHalfW, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle recessed inner platter ring
  ctx.strokeStyle = theme.plateRim;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 1, plateHalfW * 0.84, 7.2, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

export function drawCakeTier(
  ctx: CanvasRenderingContext2D,
  opts: {
    x: number;
    y: number;
    width: number;
    height: number;
    palette: CakeLayerColors;
    theme: CakeGameTheme;
    seed: number;
    showRosettes?: boolean;
    showSprinkles?: boolean;
  }
) {
  const {
    x,
    y,
    width,
    height,
    palette,
    theme,
    seed,
    showRosettes = true,
    showSprinkles = true,
  } = opts;
  if (width < 4) return;

  const r = Math.min(6, width * 0.18);

  ctx.save();

  // Clip sponge body inside rounded tier box
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, r);
  ctx.clip();

  // Base sponge
  ctx.fillStyle = palette.sponge;
  ctx.fillRect(x, y, width, height);

  // Subtle darker bottom shading
  ctx.fillStyle = palette.shade;
  ctx.fillRect(x, y + height - Math.max(5, height * 0.22), width, height * 0.25);

  // Center cream-filling stripe
  const fillH = Math.max(4, Math.round(height * 0.19));
  const fillY = y + Math.round(height * 0.45);
  ctx.fillStyle = palette.filling;
  ctx.fillRect(x, fillY, width, fillH);

  // Glossy wavy icing cap along top edge
  const dripBase = Math.max(6, Math.round(height * 0.25));
  const waveCount = Math.max(2, Math.round(width / 18));
  const step = width / waveCount;

  ctx.fillStyle = palette.icing;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width, y);
  ctx.lineTo(x + width, y + dripBase);
  for (let i = waveCount - 1; i >= 0; i--) {
    const segRight = x + (i + 1) * step;
    const segLeft = x + i * step;
    const midX = (segLeft + segRight) * 0.5;
    const dropExtra =
      ((seed * 17 + i * 13) % 7) > 3 ? 5.5 : ((seed + i) % 3) * 2.2 + 1.5;
    ctx.quadraticCurveTo(
      midX,
      y + dripBase + dropExtra,
      segLeft,
      y + dripBase - 1
    );
  }
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Crisp subtle edge stroke around tier body
  ctx.save();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.24)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, r);
  ctx.stroke();

  // Piped buttercream rosette tufts across top rim
  if (showRosettes && width >= 18) {
    const count = Math.max(2, Math.floor(width / 15));
    const margin = Math.min(7, width * 0.14);
    const usableW = Math.max(4, width - margin * 2);
    const spacing = count > 1 ? usableW / (count - 1) : 0;

    for (let i = 0; i < count; i++) {
      const rx = count === 1 ? x + width / 2 : x + margin + i * spacing;
      const ry = y + 0.5;

      ctx.fillStyle = palette.shade;
      ctx.beginPath();
      ctx.ellipse(rx, ry + 1.4, 5.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.rosette;
      ctx.beginPath();
      ctx.ellipse(rx, ry, 4.9, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(rx - 0.8, ry - 1.3, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Tiny theme-matched sprinkles
  if (showSprinkles && width >= 28) {
    const sprinkleCount = Math.max(3, Math.floor(width / 20));
    for (let i = 0; i < sprinkleCount; i++) {
      const sx = x + 10 + ((seed * 29 + i * 41) % Math.max(8, Math.floor(width - 20)));
      const sy = y + 3.5 + ((seed * 7 + i * 5) % 4);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(((seed + i * 2) % 5) * 0.35 - 0.7);
      ctx.fillStyle = theme.sprinkles[(seed + i) % theme.sprinkles.length];
      ctx.beginPath();
      ctx.roundRect(-2.4, -0.9, 4.8, 1.8, 0.9);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

export function drawCandle7(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  timeSec: number,
  theme: CakeGameTheme
) {
  ctx.save();
  ctx.translate(cx, baseY);

  const flicker = Math.sin(timeSec * 15) * 1.6;
  const glow = ctx.createRadialGradient(0, -38, 2, 0, -38, 36);
  glow.addColorStop(0, "rgba(255, 194, 61, 0.65)");
  glow.addColorStop(0.55, "rgba(255, 194, 61, 0.2)");
  glow.addColorStop(1, "rgba(255, 194, 61, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -38, 36, 0, Math.PI * 2);
  ctx.fill();

  // Golden "7" body
  ctx.fillStyle = "#FFC23D";
  ctx.strokeStyle = theme.playfieldBg;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-10, -28);
  ctx.lineTo(10, -28);
  ctx.lineTo(10, -22);
  ctx.lineTo(0, -1);
  ctx.lineTo(-7, -1);
  ctx.lineTo(3, -22);
  ctx.lineTo(-10, -22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Wick
  ctx.strokeStyle = theme.text;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(0, -33);
  ctx.stroke();

  // Outer flame
  ctx.fillStyle = "#FFC23D";
  ctx.beginPath();
  ctx.moveTo(flicker * 0.35, -50 + flicker * 0.4);
  ctx.quadraticCurveTo(7, -39, 0, -32);
  ctx.quadraticCurveTo(-7, -39, flicker * 0.35, -50 + flicker * 0.4);
  ctx.fill();

  // Inner bright flame core
  ctx.fillStyle = "#FFF8E7";
  ctx.beginPath();
  ctx.arc(0, -38, 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

let gameAudioCtx: AudioContext | null = null;

function getGameAudioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!gameAudioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctor) gameAudioCtx = new Ctor();
  }
  if (gameAudioCtx && gameAudioCtx.state === "suspended") {
    gameAudioCtx.resume().catch(() => {});
  }
  return gameAudioCtx;
}

const SCALE_NOTES = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88]; // C4 -> B4

export function playTierChime(tierIndex1Based: number, isPerfect: boolean) {
  if (!isSoundEnabled()) return;
  const ctx = getGameAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const noteIdx = (tierIndex1Based - 1) % SCALE_NOTES.length;
  const octaveMult = tierIndex1Based > 7 ? 1.5 : 1;
  const freq = SCALE_NOTES[noteIdx] * octaveMult;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = isPerfect ? "sine" : "triangle";
  osc.frequency.setValueAtTime(freq, now);
  if (isPerfect) {
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.09);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(isPerfect ? 0.11 : 0.08, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.36);
}

export function playWinChord() {
  if (!isSoundEnabled()) return;
  const ctx = getGameAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 987.77].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.06);
    gain.gain.setValueAtTime(0.0001, now + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.085, now + i * 0.06 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.72);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 0.75);
  });
}

export function playFailThud() {
  if (!isSoundEnabled()) return;
  const ctx = getGameAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(128, now);
  osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);

  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export function exportStoryReceiptPng(
  score: number,
  best: number,
  code: string | null,
  theme: CakeGameTheme
) {
  if (typeof document === "undefined") return;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Story backdrop
  ctx.fillStyle = theme.playfieldBg;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative glow
  const glow = ctx.createRadialGradient(W / 2, 460, 40, W / 2, 460, 560);
  glow.addColorStop(0, "rgba(255, 194, 61, 0.16)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Thermal receipt card in center
  const cardX = 110;
  const cardY = 180;
  const cardW = W - 220;
  const cardH = H - 360;

  ctx.fillStyle = "#FBF3E4";
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 28);
  ctx.fill();

  const ink = "#231712";
  const muted = "rgba(35, 23, 18, 0.65)";

  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.font = "bold 52px monospace";
  ctx.fillText("7VEN HEAVEN CAFE", W / 2, cardY + 120);

  ctx.fillStyle = muted;
  ctx.font = "30px monospace";
  ctx.fillText("FLOOR B1 · CIVIL LINES, JHANSI", W / 2, cardY + 174);

  // Dashed separator
  ctx.strokeStyle = "rgba(35, 23, 18, 0.25)";
  ctx.setLineDash([12, 10]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cardX + 60, cardY + 230);
  ctx.lineTo(cardX + cardW - 60, cardY + 230);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = theme.cherry;
  ctx.font = "bold 36px monospace";
  ctx.fillText("7VEN HEAVEN B1 CHALLENGE", W / 2, cardY + 305);

  ctx.fillStyle = ink;
  ctx.font = "bold 170px sans-serif";
  ctx.fillText(`${String(score).padStart(2, "0")}`, W / 2, cardY + 510);

  ctx.font = "bold 46px monospace";
  ctx.fillText(
    `${score} TIERS · ${score >= 10 ? "MASTER BAKER" : "CANDLE LIT"}`,
    W / 2,
    cardY + 585
  );

  // Draw mini cake illustration inside the receipt
  const tiersPreview = Math.min(7, score);
  const previewBaseY = cardY + 1060;
  drawStonewarePlate(ctx, W / 2, previewBaseY, 210, theme);
  for (let i = 0; i < tiersPreview; i++) {
    const tw = 280 - i * 14;
    const th = 42;
    drawCakeTier(ctx, {
      x: W / 2 - tw / 2,
      y: previewBaseY - (i + 1) * th,
      width: tw,
      height: th,
      palette: theme.tiers[i % theme.tiers.length],
      theme,
      seed: i + 3,
      showRosettes: true,
      showSprinkles: true,
    });
  }
  drawCandle7(ctx, W / 2, previewBaseY - tiersPreview * 42, 0.5, theme);

  // Meta rows
  ctx.textAlign = "left";
  ctx.font = "30px monospace";
  ctx.fillStyle = muted;
  ctx.fillText("PERSONAL BEST", cardX + 70, cardY + 1185);
  ctx.fillText("DATE (IST)", cardX + 70, cardY + 1245);
  if (code) ctx.fillText("COUNTER CODE", cardX + 70, cardY + 1305);

  ctx.textAlign = "right";
  ctx.fillStyle = ink;
  ctx.fillText(`${String(best).padStart(2, "0")} TIERS`, cardX + cardW - 70, cardY + 1185);
  ctx.fillText(
    new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" }),
    cardX + cardW - 70,
    cardY + 1245
  );
  if (code) {
    ctx.fillStyle = theme.cherry;
    ctx.font = "bold 34px monospace";
    ctx.fillText(code, cardX + cardW - 70, cardY + 1305);
  }

  // Receipt barcode strip
  const barY = cardY + cardH - 180;
  ctx.fillStyle = ink;
  for (let bx = cardX + 140; bx < cardX + cardW - 140; bx += 14) {
    const bw = ((bx * 7) % 9) + 3;
    ctx.fillRect(bx, barY, bw, 76);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = muted;
  ctx.font = "24px monospace";
  ctx.fillText("@7VENHEAVENCAFE · OPP. PRAMOD PETROL PUMP", W / 2, cardY + cardH - 55);

  const link = document.createElement("a");
  link.download = `7ven-heaven-stack-${score}-tiers.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
