"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { CAKE_LOOKBOOK_DESIGNS } from "@/config/lookbook";
import { SEVEN_WONDERS } from "./SevenWonders";
import { assets } from "@/config/assets";
import { IcingButton } from "@/components/ui/IcingButton";
import { playCandleWhoosh, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";
import {
  formatIsoDateShort,
  getIstNow,
  isPastIstDate,
  isSlotUnavailable,
  STORE_TIME_SLOTS,
  validateIndianPhone,
} from "@/lib/formValidation";
import type { WonderSpec } from "./SevenWonders";

const SPONGES = [
  { name: "Dark Cocoa", color: "#3A1F19", crumb: "#562E24" },
  { name: "Red Velvet", color: "#8F1D2C", crumb: "#B8293D" },
  { name: "Sweet Paan", color: "#89B06C", crumb: "#B5D38E" },
  { name: "Classic Vanilla", color: "#EFD9AE", crumb: "#F8EAD0" },
] as const;

const FROSTINGS = [
  { name: "Triple Ganache", color: "#26120F", drip: "#1A0B08", textLight: true },
  { name: "Cream Cheese", color: "#FFF8EE", drip: "#F5E6D0", textLight: false },
  { name: "Gulkand Cream", color: "#CDE2B2", drip: "#B5D38E", textLight: false },
  { name: "Salted Caramel", color: "#D18132", drip: "#B5641A", textLight: true },
  { name: "Whipped Vanilla", color: "#FBF3E4", drip: "#EFE0C6", textLight: false },
] as const;

const TOPPINGS = [
  "Chocolate Curls",
  "Velvet Crumbs",
  "Rose Petals & Vark",
  "Fresh Fruit & Cherries",
  "Midnight Sprinkles",
] as const;

interface ToppingGarnishSprite {
  href: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
}

const TOPPING_META: Record<
  string,
  { thumb: string; sprites: ToppingGarnishSprite[] }
> = {
  "Chocolate Curls": {
    thumb: assets.garnish.chocoCurl,
    sprites: [
      { href: assets.garnish.chocoCurl, x: 90, y: 66, w: 50, h: 42, rot: -14 },
      { href: assets.garnish.whiteChocoCurl, x: 222, y: 68, w: 46, h: 38, rot: 16 },
    ],
  },
  "Velvet Crumbs": {
    thumb: assets.garnish.redVelvetCrumbs,
    sprites: [
      { href: assets.garnish.redVelvetCrumbs, x: 88, y: 72, w: 54, h: 34, rot: -8 },
      { href: assets.garnish.redVelvetCrumbs, x: 218, y: 72, w: 54, h: 34, rot: 10 },
    ],
  },
  "Rose Petals & Vark": {
    thumb: assets.garnish.rosePetal,
    sprites: [
      { href: assets.garnish.rosePetal, x: 86, y: 68, w: 52, h: 40, rot: -12 },
      { href: assets.garnish.paanPistachio, x: 222, y: 70, w: 50, h: 38, rot: 12 },
    ],
  },
  "Fresh Fruit & Cherries": {
    thumb: assets.garnish.cherry,
    sprites: [
      { href: assets.garnish.cherry, x: 88, y: 62, w: 42, h: 44, rot: -10 },
      { href: assets.garnish.mangoCube, x: 122, y: 74, w: 34, h: 34, rot: 8 },
      { href: assets.garnish.blueberries, x: 218, y: 70, w: 46, h: 38, rot: 10 },
    ],
  },
  "Midnight Sprinkles": {
    thumb: assets.garnish.sprinkles,
    sprites: [
      { href: assets.garnish.sprinkles, x: 88, y: 70, w: 52, h: 38, rot: -10 },
      { href: assets.garnish.sprinkles, x: 220, y: 70, w: 52, h: 38, rot: 12 },
    ],
  },
};

const WEIGHTS = [
  { label: "500g", estimate: "₹650 - ₹800", layers: 2 },
  { label: "1 kg", estimate: "₹1,250 - ₹1,550", layers: 3 },
  { label: "1.5 kg+", estimate: "₹1,900+", layers: 3 },
  { label: "Custom Tier", estimate: "Quote on WhatsApp", layers: 4 },
] as const;

const QUICK_INSCRIPTIONS = [
  "Happy Birthday!",
  "Happy 25th!",
  "Midnight Surprise 🍰",
  "Happy Anniversary",
] as const;

export function CakeBuilder() {
  const [spongeIdx, setSpongeIdx] = useState(0);
  const [frostingIdx, setFrostingIdx] = useState(0);
  const [topping, setTopping] = useState<string>(TOPPINGS[0]);
  const [weightIdx, setWeightIdx] = useState(0);
  const [selectedWonderName, setSelectedWonderName] = useState<string | null>(
    "Triple Chocolate Indulgence"
  );
  const [inscription, setInscription] = useState("Happy 25th Riya!");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00 PM");
  const [notes, setNotes] = useState("");
  const [candleLit, setCandleLit] = useState(false);
  const [openingWa, setOpeningWa] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [istMinutesNow, setIstMinutesNow] = useState(0);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [dateError, setDateError] = useState("");

  useEffect(() => {
    const syncIst = () => {
      const { todayIso, minutesNow } = getIstNow();
      setMinDate(todayIso);
      setIstMinutesNow(minutesNow);
    };
    syncIst();
    const id = window.setInterval(syncIst, 60000);
    return () => window.clearInterval(id);
  }, []);

  // Sync from Lookbook (?flavour=<slug> or ?design=<id>) query param on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const flavourSlug = params.get("flavour");
    const designId = params.get("design");
    if (!flavourSlug && !designId) return;
    const match = CAKE_LOOKBOOK_DESIGNS.find(
      (d) =>
        (flavourSlug && d.flavourParam === flavourSlug) ||
        (designId && d.id === designId)
    );
    if (!match) return;

    setSelectedWonderName(`${match.title} (${match.categories[0]})`);
    const sIdx = SPONGES.findIndex(
      (s) => s.name === match.studioPreset.sponge
    );
    const fIdx = FROSTINGS.findIndex(
      (f) => f.name === match.studioPreset.frosting
    );
    const wIdx = WEIGHTS.findIndex(
      (w) => w.label === match.studioPreset.weight
    );
    if (sIdx >= 0) setSpongeIdx(sIdx);
    if (fIdx >= 0) setFrostingIdx(fIdx);
    if (wIdx >= 0) setWeightIdx(wIdx);
    setTopping(match.studioPreset.topping);
    setInscription(match.studioPreset.inscription);
    setCandleLit(false);
    showToast(`Loaded ${match.title} into Cake Studio`);
  }, []);

  // Sync automatically when a user clicks "Make it mine" in SevenWonders
  useEffect(() => {
    const onSelectWonder = (e: Event) => {
      const wonder = (e as CustomEvent<WonderSpec>).detail;
      if (!wonder) return;
      setSelectedWonderName(`${wonder.name} ${wonder.whisper}`);
      const sIdx = SPONGES.findIndex(
        (s) => s.name === wonder.builderPreset.sponge
      );
      const fIdx = FROSTINGS.findIndex(
        (f) => f.name === wonder.builderPreset.frosting
      );
      if (sIdx >= 0) setSpongeIdx(sIdx);
      if (fIdx >= 0) setFrostingIdx(fIdx);
      setTopping(wonder.builderPreset.topping);
      setCandleLit(false);
      showToast(`Loaded ${wonder.name} into Cake Studio`);
    };

    window.addEventListener("7h:select-wonder", onSelectWonder);
    return () => window.removeEventListener("7h:select-wonder", onSelectWonder);
  }, []);

  const sponge = SPONGES[spongeIdx];
  const frosting = FROSTINGS[frostingIdx];
  const weight = WEIGHTS[weightIdx];
  const phoneCheck = validateIndianPhone(phone);
  const hasPhoneInput = phone.trim().length > 0;
  const availableSlots = STORE_TIME_SLOTS.filter(
    (s) => !isSlotUnavailable(s.minutes, date, minDate, istMinutesNow)
  );
  const selectedSlotInvalid =
    Boolean(date) &&
    date === minDate &&
    !availableSlots.some((s) => s.label === time);

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    const { todayIso, minutesNow } = getIstNow();
    setMinDate(todayIso);
    setIstMinutesNow(minutesNow);

    if (nextDate && isPastIstDate(nextDate, todayIso)) {
      setDateError("Pickup date cannot be in the past.");
      return;
    }

    setDateError("");
    if (nextDate === todayIso) {
      const nextAvailable = STORE_TIME_SLOTS.find(
        (s) => !isSlotUnavailable(s.minutes, nextDate, todayIso, minutesNow)
      );
      const currentSlot = STORE_TIME_SLOTS.find((s) => s.label === time);
      if (
        (!currentSlot ||
          isSlotUnavailable(currentSlot.minutes, nextDate, todayIso, minutesNow)) &&
        nextAvailable
      ) {
        setTime(nextAvailable.label);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);

    if (hasPhoneInput && !phoneCheck.valid) {
      showToast(phoneCheck.error);
      return;
    }

    const { todayIso, minutesNow } = getIstNow();
    if (!date || isPastIstDate(date, todayIso)) {
      const msg = "Please choose today or an upcoming pickup date.";
      setDateError(msg);
      showToast(msg);
      return;
    }

    const pickedSlot = STORE_TIME_SLOTS.find((s) => s.label === time);
    if (
      !pickedSlot ||
      isSlotUnavailable(pickedSlot.minutes, date, todayIso, minutesNow)
    ) {
      showToast("That time slot has passed for today. Please choose another date or time.");
      return;
    }

    setDateError("");
    setCandleLit(true);
    setOpeningWa(true);
    playCandleWhoosh();
    showToast("Opening WhatsApp… ✓");

    const message = [
      `Hi 7ven Heaven Cafe! I'd like to confirm a custom 100% eggless cake order:`,
      selectedWonderName ? `• Inspired by: ${selectedWonderName}` : null,
      `• Weight: ${weight.label} (${weight.estimate})`,
      `• Sponge: ${sponge.name}`,
      `• Frosting & Drip: ${frosting.name}`,
      `• Topping: ${topping}`,
      `• Piped Message: "${inscription.trim() || "None"}"`,
      `• Name: ${name}`,
      hasPhoneInput ? `• Phone / WhatsApp: ${phoneCheck.formatted}` : null,
      `• Date & Time: ${formatIsoDateShort(date)} at ${time}`,
      notes ? `• Theme / Allergy Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = siteConfig.contact.whatsappPrefill(message);
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setOpeningWa(false);
    }, 450);
  };

  return (
    <section
      id="order-cake"
      data-floor="04"
      data-floor-label="CAKE STUDIO"
      aria-label="Build-a-Cake Studio"
      className="surface-light relative bg-[var(--buttercream)] text-[var(--night)] py-20 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left justify-between gap-6 mb-8 md:mb-10">
          <div className="space-y-2.5">
            <span className="font-data text-lg sm:text-xl leading-none tracking-[0.08em] text-[var(--cherry)]">
              BUILD-A-CAKE STUDIO · 100% EGGLESS · CIVIL LINES
            </span>
            <h2
              className="font-display text-[var(--night)] leading-[1.08]"
              style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.8rem)" }}
            >
              BUILD YOUR{" "}
              <span className="accent-word">midnight</span> CAKE.
            </h2>
          </div>
          <p className="max-w-sm mx-auto md:mx-0 text-sm sm:text-base text-prose-light leading-[1.72]">
            Stack your sponge, frosting, and piped message below. Zero upfront
            payment online; we confirm exact weight &amp; design on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 cake-sticky-media rounded-3xl bg-sugar/65 border border-night/12 p-3 sm:p-4 space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--night)]/15 bg-night p-6 sm:p-8 text-[var(--buttercream)] shadow-2xl shadow-[var(--night)]/20">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--line-dark)]">
                <span className="font-data text-lg leading-none tracking-[0.06em] text-[var(--halo)]">
                  LIVE CAKE PREVIEW · {weight.label.toUpperCase()}
                </span>
                <span className="font-data text-base leading-none tracking-[0.06em] text-[var(--buttercream)]/75">
                  100% EGGLESS
                </span>
              </div>

              <div className="relative my-4 flex flex-col items-center justify-center py-4">
                <svg
                  viewBox="0 0 360 280"
                  className="w-full max-w-[330px] h-auto overflow-visible"
                  aria-label={`Live cake preview: ${sponge.name} sponge with ${frosting.name} frosting`}
                >
                  {candleLit && (
                    <circle
                      cx="180"
                      cy="42"
                      r="54"
                      fill="#FFC23D"
                      fillOpacity="0.22"
                    />
                  )}

                  <g transform="translate(160, 26)">
                    <path
                      d="M 20 14 V 24"
                      stroke="#F6EAD7"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <AnimatePresence>
                      {candleLit && (
                        <motion.g
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="candle-flicker"
                        >
                          <path
                            d="M 20 -8 C 28 2 28 12 20 16 C 12 12 12 2 20 -8 Z"
                            fill="#FFC23D"
                          />
                          <circle cx="20" cy="8" r="3" fill="#E1213A" />
                        </motion.g>
                      )}
                    </AnimatePresence>
                    <path
                      d="M 6 24 H 34 V 32 L 19 64 H 10 L 24 33 H 11 V 38 H 6 V 24 Z"
                      fill="#FFC23D"
                      stroke="#150D18"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </g>

                  <ellipse
                    cx="180"
                    cy="240"
                    rx="132"
                    ry="18"
                    fill="#F6EAD7"
                    fillOpacity="0.14"
                  />
                  <path
                    d="M 62 232 H 298 M 148 232 L 156 262 H 204 L 212 232 M 126 262 H 234"
                    stroke="#F6EAD7"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  <motion.g
                    key={`${sponge.name}-${weight.layers}`}
                    initial={{ y: -22, scaleY: 1.12, scaleX: 0.92, opacity: 0.4 }}
                    animate={{ y: 0, scaleY: 1, scaleX: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    style={{ transformOrigin: "180px 230px" }}
                  >
                    <rect
                      x="76"
                      y="174"
                      width="208"
                      height="56"
                      rx="10"
                      fill={sponge.color}
                      stroke="#150D18"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="76"
                      y="162"
                      width="208"
                      height="14"
                      rx="4"
                      fill={frosting.color}
                      stroke="#150D18"
                      strokeWidth="2"
                    />
                    <rect
                      x="76"
                      y="108"
                      width="208"
                      height="56"
                      rx="10"
                      fill={sponge.color}
                      stroke="#150D18"
                      strokeWidth="2.5"
                    />

                    {weight.layers >= 4 && (
                      <motion.rect
                        initial={{ y: -18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        x="110"
                        y="76"
                        width="140"
                        height="34"
                        rx="8"
                        fill={sponge.crumb}
                        stroke="#150D18"
                        strokeWidth="2.5"
                      />
                    )}
                  </motion.g>

                  <motion.path
                    key={frosting.name}
                    initial={{ scaleY: 0.6, opacity: 0.5 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "180px 106px" }}
                    d="M 76 116 C 76 104, 86 98, 98 98 H 262 C 274 98, 284 104, 284 116 V 138 C 272 156, 260 124, 246 142 C 232 162, 218 122, 202 146 C 188 166, 174 124, 158 144 C 142 160, 128 122, 114 140 C 100 156, 88 130, 76 138 Z"
                    fill={frosting.color}
                    stroke="#150D18"
                    strokeWidth="2.5"
                  />

                  <motion.g
                    key={topping}
                    initial={{ y: -14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  >
                    {(TOPPING_META[topping] ?? TOPPING_META["Chocolate Curls"]).sprites.map(
                      (sp, spIdx) => (
                        <image
                          key={`${topping}-${spIdx}`}
                          href={sp.href}
                          x={sp.x}
                          y={sp.y}
                          width={sp.w}
                          height={sp.h}
                          preserveAspectRatio="xMidYMid meet"
                          transform={`rotate(${sp.rot} ${sp.x + sp.w / 2} ${sp.y + sp.h / 2})`}
                        />
                      )
                    )}
                  </motion.g>
                </svg>

                <div className="mt-2 w-full rounded-xl border border-[var(--halo)]/35 bg-[var(--night-elevated)] px-4 py-3 text-center">
                  <p className="font-data text-base leading-none tracking-[0.08em] text-[var(--halo)]/85 mb-1.5">
                    PIPED ON TOP IN ICING
                  </p>
                  <p className="font-scribble text-2xl sm:text-3xl leading-[1.2] text-[var(--buttercream)] break-words">
                    “{inscription.trim() || "Happy Birthday!"}”
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-y-2 border-t border-dashed border-[var(--line-dark)] pt-4 font-data text-lg leading-snug">
                <dt className="text-[var(--muted-on-dark)]">SPONGE</dt>
                <dd className="text-right text-[var(--buttercream)]">
                  {sponge.name.toUpperCase()}
                </dd>

                <dt className="text-[var(--muted-on-dark)]">FROSTING</dt>
                <dd className="text-right text-[var(--buttercream)]">
                  {frosting.name.toUpperCase()}
                </dd>

                <dt className="text-[var(--muted-on-dark)]">TOPPING</dt>
                <dd className="text-right text-[var(--buttercream)] truncate">
                  {topping.toUpperCase()}
                </dd>

                <dt className="text-[var(--muted-on-dark)]">PICKUP SLOT</dt>
                <dd className="text-right text-[var(--halo)]">
                  {date ? formatIsoDateShort(date) : "PICK DATE"} ·{" "}
                  {time || "ANYTIME"}
                </dd>

                <dt className="text-[var(--muted-on-dark)]">EST. PRICE</dt>
                <dd className="relative h-6 overflow-hidden text-right text-[var(--halo)]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={weight.estimate}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="block leading-snug"
                    >
                      {weight.estimate}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </dl>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl border border-[var(--line-light)] bg-[#FFFBF4] p-6 sm:p-8 md:p-10 space-y-7 shadow-xl shadow-[var(--night)]/5"
          >
            <div>
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-2.5">
                QUICK SIGNATURE PRESETS (1 TAP)
              </span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                {SEVEN_WONDERS.map((w) => {
                  const fullName = `${w.name} ${w.whisper}`;
                  const active = selectedWonderName === fullName;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        playPop();
                        setSelectedWonderName(fullName);
                        const sIdx = SPONGES.findIndex(
                          (s) => s.name === w.builderPreset.sponge
                        );
                        const fIdx = FROSTINGS.findIndex(
                          (f) => f.name === w.builderPreset.frosting
                        );
                        if (sIdx >= 0) setSpongeIdx(sIdx);
                        if (fIdx >= 0) setFrostingIdx(fIdx);
                        setTopping(w.builderPreset.topping);
                        setCandleLit(false);
                      }}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--cherry)] bg-[var(--cherry)] text-[var(--buttercream)]"
                          : "border-[var(--line-light)] bg-white text-[var(--night)]/80 hover:border-[var(--night)]"
                      }`}
                    >
                      {w.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-3">
                01 · CHOOSE SPONGE (100% EGGLESS)
              </span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
                {SPONGES.map((s, idx) => {
                  const active = idx === spongeIdx;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => {
                        playPop();
                        setSpongeIdx(idx);
                        setSelectedWonderName(null);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "border-[var(--night)] bg-[var(--night)] text-[var(--buttercream)]"
                          : "border-[var(--line-light)] bg-[var(--buttercream)] text-[var(--night)] hover:border-[var(--night)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: s.color }}
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                      />
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-3">
                02 · CHOOSE FROSTING &amp; DRIP
              </span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
                {FROSTINGS.map((f, idx) => {
                  const active = idx === frostingIdx;
                  return (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => {
                        playPop();
                        setFrostingIdx(idx);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "border-[var(--night)] bg-[var(--night)] text-[var(--halo)]"
                          : "border-[var(--line-light)] bg-[var(--buttercream)] text-[var(--night)] hover:border-[var(--night)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: f.color }}
                        className="h-3.5 w-3.5 rounded-full border border-black/25"
                      />
                      {f.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-3">
                03 · SIGNATURE TOPPING
              </span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {TOPPINGS.map((t) => {
                  const active = t === topping;
                  const thumb = TOPPING_META[t]?.thumb;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        playPop();
                        setTopping(t);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "border-[var(--night)] bg-[var(--night)] text-[var(--buttercream)]"
                          : "border-[var(--line-light)] bg-white text-[var(--night)]/80 hover:border-[var(--night)]"
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt=""
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 object-contain"
                        />
                      )}
                      <span>{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-3">
                04 · EXACT COUNTER WEIGHT
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {WEIGHTS.map((w, idx) => {
                  const active = idx === weightIdx;
                  return (
                    <button
                      key={w.label}
                      type="button"
                      onClick={() => {
                        playPop();
                        setWeightIdx(idx);
                      }}
                      className={`rounded-xl border p-3 text-center sm:text-left transition-all cursor-pointer ${
                        active
                          ? "border-[var(--night)] bg-[var(--night)] text-[var(--buttercream)]"
                          : "border-[var(--line-light)] bg-[var(--buttercream)]/70 text-[var(--night)] hover:border-[var(--night)]"
                      }`}
                    >
                      <span className="block font-display text-lg leading-[1.15]">
                        {w.label}
                      </span>
                      <span
                        className={`mt-1 block font-data text-base leading-none ${
                          active
                            ? "text-[var(--halo)]"
                            : "text-[var(--muted-on-light)]"
                        }`}
                      >
                        {w.estimate}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="block">
                <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70 mb-2.5">
                  05 · MESSAGE PIPED ON TOP
                </span>
                <input
                  type="text"
                  maxLength={48}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="Happy 25th Riya!"
                  className="w-full rounded-xl border border-[var(--line-light)] bg-[var(--buttercream)]/70 px-4 py-3 text-center sm:text-left font-scribble text-2xl leading-[1.2] text-[var(--night)] placeholder:text-[var(--night)]/35 focus:border-[var(--night)] focus:bg-white focus:outline-none"
                />
              </label>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {QUICK_INSCRIPTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      playPop();
                      setInscription(q);
                    }}
                    className="rounded-full border border-[var(--line-light)] bg-white px-3 py-1 text-xs font-semibold text-[var(--night)]/75 hover:border-[var(--night)] hover:text-[var(--night)] cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-[var(--line-light)]">
              <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.08em] text-[var(--night)]/70">
                06 · COUNTER DETAILS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-bold mb-1.5">
                    Your name (required)
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-[var(--line-light)] bg-[var(--buttercream)]/60 px-4 py-3 text-sm font-medium focus:border-[var(--night)] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-bold mb-1.5">
                    WhatsApp / phone (optional)
                  </span>
                  <input
                    type="tel"
                    inputMode="tel"
                    maxLength={16}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => setPhoneTouched(true)}
                    aria-invalid={phoneTouched && hasPhoneInput && !phoneCheck.valid}
                    placeholder="+91 98765 43210"
                    className={`w-full rounded-xl border bg-[var(--buttercream)]/60 px-4 py-3 text-sm font-medium focus:bg-white focus:outline-none ${
                      phoneTouched && hasPhoneInput && !phoneCheck.valid
                        ? "border-[var(--cherry)] focus:border-[var(--cherry)]"
                        : "border-[var(--line-light)] focus:border-[var(--night)]"
                    }`}
                  />
                  {phoneTouched && hasPhoneInput && !phoneCheck.valid ? (
                    <span className="mt-1.5 block text-xs font-semibold text-[var(--cherry)]">
                      {phoneCheck.error}
                    </span>
                  ) : hasPhoneInput && phoneCheck.valid ? (
                    <span className="mt-1.5 block font-data text-sm leading-none text-emerald-700">
                      ✓ {phoneCheck.formatted}
                    </span>
                  ) : null}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-bold mb-1.5">
                    Pickup / delivery date (required)
                  </span>
                  <input
                    type="date"
                    required
                    min={minDate || undefined}
                    value={date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    aria-invalid={Boolean(dateError)}
                    className={`w-full rounded-xl border bg-[var(--buttercream)]/60 px-4 py-2.5 font-data text-xl leading-snug text-[var(--night)] [color-scheme:light] focus:bg-white focus:outline-none cursor-pointer ${
                      dateError
                        ? "border-[var(--cherry)] focus:border-[var(--cherry)]"
                        : "border-[var(--line-light)] focus:border-[var(--night)]"
                    }`}
                  />
                  {dateError && (
                    <span className="mt-1.5 block text-xs font-semibold text-[var(--cherry)]">
                      {dateError}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="block text-xs font-bold mb-1.5">
                    Preferred time (10:00 AM - 12:00 AM)
                  </span>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-[var(--line-light)] bg-[var(--buttercream)]/60 px-4 py-2.5 font-data text-xl leading-snug focus:border-[var(--night)] focus:bg-white focus:outline-none cursor-pointer"
                  >
                    {STORE_TIME_SLOTS.map((slot) => {
                      const disabled = isSlotUnavailable(
                        slot.minutes,
                        date,
                        minDate,
                        istMinutesNow
                      );
                      return (
                        <option
                          key={slot.label}
                          value={slot.label}
                          disabled={disabled}
                        >
                          {slot.label}
                          {disabled ? " (passed)" : ""}
                        </option>
                      );
                    })}
                  </select>
                  {selectedSlotInvalid && (
                    <span className="mt-1.5 block text-xs font-semibold text-[var(--cherry)]">
                      No slots left today; choose tomorrow&apos;s date.
                    </span>
                  )}
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-bold mb-1.5">
                  Theme, colour or allergy notes (optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Less sweet cream, pastel florals, no nuts"
                  className="w-full resize-none rounded-xl border border-[var(--line-light)] bg-[var(--buttercream)]/60 p-3.5 text-sm font-medium focus:border-[var(--night)] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-3 pt-1">
              <IcingButton
                type="submit"
                variant="cherry"
                className="w-full py-4 px-6 text-sm sm:text-base"
              >
                {openingWa ? (
                  <>
                    <Flame className="w-4 h-4 candle-flicker" />
                    <span>Opening WhatsApp… ✓</span>
                  </>
                ) : candleLit ? (
                  <>
                    <Flame className="w-4 h-4" />
                    <span>Opening WhatsApp… ✓ · Send again</span>
                  </>
                ) : (
                  <>
                    <span>Send to the kitchen (WhatsApp)</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </>
                )}
              </IcingButton>

              <p className="text-center sm:text-left text-xs text-[var(--muted-on-light)] leading-relaxed">
                Confirms directly with our Civil Lines counter (
                {siteConfig.contact.phoneInternational}) before baking starts.
                Nothing is charged online.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
