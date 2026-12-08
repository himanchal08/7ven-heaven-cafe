"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";

export interface IstClockState {
  mounted: boolean;
  isOpen: boolean;
  isMidnightAuto: boolean;
  isLastCall: boolean;
  weekday: string;
  timeFormatted: string;
  countdownText: string;
}

function computeIstClock(): IstClockState {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
    weekday: "long",
  });

  const parts = fmt.formatToParts(now);
  const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Monday";

  const openHour = siteConfig.hours.openHour; // 10
  const closeHour = siteConfig.hours.closeHour; // 24 (midnight)

  const currentMins = hour * 60 + minute;
  const openMins = openHour * 60;
  const closeMins = closeHour * 60;

  const isOpen = currentMins >= openMins && currentMins < closeMins;
  const isMidnightAuto = hour >= 21 || hour < 3;
  const minsUntilClose = Math.max(0, closeMins - currentMins);
  const isLastCall = isOpen && minsUntilClose <= 60;

  let countdownText: string;
  if (!isOpen) {
    const minsUntilOpen =
      currentMins < openMins
        ? openMins - currentMins
        : 24 * 60 - currentMins + openMins;
    const h = Math.floor(minsUntilOpen / 60);
    const m = minsUntilOpen % 60;
    countdownText = h > 0 ? `OPENS IN ${h}H ${m}M` : `OPENS IN ${m}M`;
  } else if (isLastCall) {
    countdownText = `LAST CALL · ${minsUntilClose} MIN`;
  } else {
    const h = Math.floor(minsUntilClose / 60);
    const m = minsUntilClose % 60;
    countdownText = `CLOSES IN ${h}H ${String(m).padStart(2, "0")}M`;
  }

  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const timeFormatted = `${displayHour}:${String(minute).padStart(2, "0")} ${ampm}`;

  return {
    mounted: true,
    isOpen,
    isMidnightAuto,
    isLastCall,
    weekday,
    timeFormatted,
    countdownText,
  };
}

const SSR_DEFAULT: IstClockState = {
  mounted: false,
  isOpen: true,
  isMidnightAuto: false,
  isLastCall: false,
  weekday: "",
  timeFormatted: "",
  countdownText: "OPEN DAILY · TILL 12 AM",
};

export function useIstClock(): IstClockState {
  const [clock, setClock] = useState<IstClockState>(SSR_DEFAULT);

  useEffect(() => {
    const sync = () => setClock(computeIstClock());
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
