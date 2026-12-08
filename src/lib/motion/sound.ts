"use client";

import { useSyncExternalStore } from "react";
import { assets } from "@/config/assets";

/**
 * Subtle Sound Manager (strictly OFF by default).
 * Plays uploaded MP3s from `assets.audio` if present, or clean
 * synthesized Web Audio brass chimes / soft pops as zero-404 fallbacks.
 */

let enabled = false;
const listeners = new Set<() => void>();
let audioCtx: AudioContext | null = null;

function hydratePreference() {
  if (typeof window === "undefined") return;
  try {
    enabled = window.localStorage.getItem("7h_sound") === "on";
  } catch {
    enabled = false;
  }
}

if (typeof window !== "undefined") {
  hydratePreference();
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctor) audioCtx = new Ctor();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function toggleSound(): boolean {
  enabled = !enabled;
  try {
    window.localStorage.setItem("7h_sound", enabled ? "on" : "off");
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
  if (enabled) {
    playLiftDing();
  }
  return enabled;
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => enabled,
    () => false
  );
}

function playFile(url: string, volume = 0.35): boolean {
  try {
    const audio = new Audio(url);
    audio.volume = volume;
    audio.play().catch(() => {});
    return true;
  } catch {
    return false;
  }
}

/** Warm dual-harmonic brass lift ding */
export function playLiftDing() {
  if (!enabled) return;
  if (assets.audio.liftDing && playFile(assets.audio.liftDing, 0.35)) return;

  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const freqs = [880, 1318.51]; // A5 + E6 gentle bell
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, now + i * 0.045);

    gain.gain.setValueAtTime(0.0001, now + i * 0.045);
    gain.gain.exponentialRampToValueAtTime(
      i === 0 ? 0.09 : 0.06,
      now + i * 0.045 + 0.015
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.85);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.045);
    osc.stop(now + i * 0.045 + 0.9);
  });
}

/** Subtle tactile pop on button/cake selection */
export function playPop() {
  if (!enabled) return;
  if (assets.audio.pop && playFile(assets.audio.pop, 0.28)) return;

  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(360, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.065);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

/** Soft warm chord when lighting the candle / sending WhatsApp order */
export function playCandleWhoosh() {
  if (!enabled) return;
  if (assets.audio.candleWhoosh && playFile(assets.audio.candleWhoosh, 0.35))
    return;

  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + idx * 0.05);
    gain.gain.setValueAtTime(0.0001, now + idx * 0.05);
    gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.05 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.05);
    osc.stop(now + idx * 0.05 + 0.6);
  });
}
