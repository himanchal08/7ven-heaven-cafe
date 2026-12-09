"use client";

import { useSyncExternalStore } from "react";
import { SITE_PALETTES, type SitePaletteId } from "@/config/themes";

export interface FloorState {
  code: string;
  label: string;
  direction: "down" | "up" | "idle";
}

export interface ToastItem {
  id: number;
  message: string;
}

export type ThemePreference = "auto" | "night" | "midnight";

// Cached SSR snapshots (React 19 requires referentially stable getServerSnapshot values)
const SERVER_FLOOR: FloorState = {
  code: "G",
  label: "HERO",
  direction: "idle",
};
const EMPTY_TOASTS: ToastItem[] = [];

let floorState: FloorState = SERVER_FLOOR;
const floorListeners = new Set<() => void>();

const FLOOR_ORDER = ["G", "07", "06", "05", "04", "03", "02", "01", "B1", "P"];

export function setCurrentFloor(code: string, label: string) {
  if (floorState.code === code && floorState.label === label) return;
  const prevIdx = FLOOR_ORDER.indexOf(floorState.code);
  const nextIdx = FLOOR_ORDER.indexOf(code);
  const direction: FloorState["direction"] =
    prevIdx === -1 || nextIdx === -1
      ? "idle"
      : nextIdx > prevIdx
        ? "down"
        : "up";
  floorState = { code, label, direction };
  floorListeners.forEach((l) => l());
}

const subscribeFloor = (cb: () => void) => {
  floorListeners.add(cb);
  return () => floorListeners.delete(cb);
};

export function useFloorState(): FloorState {
  return useSyncExternalStore(
    subscribeFloor,
    () => floorState,
    () => SERVER_FLOOR
  );
}

let toasts: ToastItem[] = EMPTY_TOASTS;
let toastSeq = 0;
const toastListeners = new Set<() => void>();

export function showToast(message: string, durationMs = 2800) {
  const id = ++toastSeq;
  toasts = [...toasts.slice(-2), { id, message }];
  toastListeners.forEach((l) => l());
  if (typeof window !== "undefined") {
    window.setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id);
      toastListeners.forEach((l) => l());
    }, durationMs);
  }
}

const subscribeToasts = (cb: () => void) => {
  toastListeners.add(cb);
  return () => toastListeners.delete(cb);
};

export function useToasts(): ToastItem[] {
  return useSyncExternalStore(
    subscribeToasts,
    () => toasts,
    () => EMPTY_TOASTS
  );
}

let isMidnightActive = false;
let themePreference: ThemePreference = "auto";
const themeListeners = new Set<() => void>();

export function setMidnightState(active: boolean, pref?: ThemePreference) {
  if (pref) themePreference = pref;
  if (isMidnightActive === active && !pref) return;
  isMidnightActive = active;
  if (typeof document !== "undefined") {
    if (active) {
      document.documentElement.setAttribute("data-theme", "midnight");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }
  themeListeners.forEach((l) => l());
}

export function toggleMidnightMode() {
  const next = !isMidnightActive;
  const pref: ThemePreference = next ? "midnight" : "night";
  try {
    window.localStorage.setItem("7h_theme_pref", pref);
  } catch {
  }
  setMidnightState(next, pref);
  showToast(
    next
      ? "Midnight Mode ON · Candles lit"
      : "After Hours Mode · Regular lighting"
  );
}

export function getSavedThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "auto";
  try {
    const val = window.localStorage.getItem("7h_theme_pref");
    if (val === "night" || val === "midnight") return val;
  } catch {
  }
  return "auto";
}

const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
};

export function useMidnightMode(): {
  isMidnight: boolean;
  preference: ThemePreference;
} {
  const active = useSyncExternalStore(
    subscribeTheme,
    () => isMidnightActive,
    () => false
  );
  return { isMidnight: active, preference: themePreference };
}

const DEFAULT_PALETTE: SitePaletteId = "light";
let currentPaletteId: SitePaletteId = DEFAULT_PALETTE;
const paletteListeners = new Set<() => void>();

export function setSitePalette(id: SitePaletteId, persist = true) {
  if (currentPaletteId !== id) {
    currentPaletteId = id;
  }
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-palette", id);
  }
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem("7h_palette_id", id);
    } catch {
    }
  }
  paletteListeners.forEach((l) => l());
}

export function getSavedPalette(): SitePaletteId {
  if (typeof window === "undefined") return DEFAULT_PALETTE;
  try {
    const saved = window.localStorage.getItem("7h_palette_id") as SitePaletteId | null;
    if (saved && SITE_PALETTES.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
  }
  return DEFAULT_PALETTE;
}

const subscribePalette = (cb: () => void) => {
  paletteListeners.add(cb);
  return () => paletteListeners.delete(cb);
};

export function useSitePalette(): SitePaletteId {
  return useSyncExternalStore(
    subscribePalette,
    () => currentPaletteId,
    () => DEFAULT_PALETTE
  );
}
