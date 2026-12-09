"use client";

import React, { useState } from "react";
import { Copy, ExternalLink, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { useIstClock } from "@/lib/motion/useIstClock";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";
import { showToast } from "@/lib/motion/floorStore";
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { playPop } from "@/lib/motion/sound";

const TIME_WINDOWS = [
  {
    id: "calm",
    tag: "QUIET BOOTHS",
    window: "10:00 AM - 2:00 PM",
    title: "Calm Café Hours",
    desc: "Quiet booths, unhurried cold coffee, grilled sandwiches, and freshly stocked morning pastry trays.",
    startHour: 10,
    endHour: 14,
  },
  {
    id: "peak",
    tag: "PEAK BUZZ",
    window: "5:00 PM - 9:30 PM",
    title: "Peak Hangout Buzz",
    desc: "Busy Civil Lines evening energy for warm brownies, thick shakes, thin-crust pizzas, and family cake pickups.",
    startHour: 17,
    endHour: 21.5,
  },
  {
    id: "midnight",
    tag: "RESCUE WINDOW",
    window: "9:30 PM - 12:00 AM",
    title: "Midnight Rescue Window",
    desc: "Surprise birthday pickups right up to midnight. WhatsApp us by 8:30 PM to reserve your exotic flavour.",
    startHour: 21.5,
    endHour: 24,
  },
] as const;

const PHOTO_STRIP = [
  {
    photo: assets.photos.signboardNight,
    tag: "01 · SHIVPURI RD SIGNBOARD",
  },
  {
    photo: assets.photos.storefrontStreet,
    tag: "02 · STREET PULL-UP",
  },
  {
    photo: assets.photos.interiorWide,
    tag: "03 · B1 COZY BOOTHS",
  },
  {
    photo: assets.photos.counterDisplay,
    tag: "04 · FRESH CAKE COUNTER",
  },
] as const;

const AMENITIES = [
  {
    num: "01",
    title: "100% Eggless Kitchen",
    body: "Every sponge, pastry, brownie, and custom celebration tier is baked purely vegetarian.",
  },
  {
    num: "02",
    title: "Cozy AC Semi-Basement",
    body: "Cool, warmly lit booths built for friends, quiet coffee dates, and family stops.",
  },
  {
    num: "03",
    title: "2-Min Counter Pickup",
    body: "Pre-ordered cakes are chilled, weighed transparently, and boxed ready at the B1 desk.",
  },
  {
    num: "04",
    title: "UPI, Cards & Cash",
    body: "GPay, PhonePe, Paytm, debit/credit cards, and cash accepted right at the counter.",
  },
] as const;

function polarToCartesian(cx: number, cy: number, r: number, hour24: number) {
  const angleDeg = (hour24 / 24) * 360 - 90;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startHour: number,
  endHour: number
) {
  const start = polarToCartesian(cx, cy, r, startHour);
  const end = polarToCartesian(cx, cy, r, endHour);
  const sweep = endHour - startHour > 12 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${sweep} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function getSuggestedWindowId(istDecimalHour: number | null): string {
  if (istDecimalHour === null) return "peak";
  const live = TIME_WINDOWS.find(
    (w) => istDecimalHour >= w.startHour && istDecimalHour < w.endHour
  );
  if (live) return live.id;
  if (istDecimalHour < 10) return "calm";
  if (istDecimalHour < 21.5) return "peak";
  return "midnight";
}

export function VisitExperience() {
  const clock = useIstClock();
  const [selectedWindowId, setSelectedWindowId] = useState<string | null>(null);

  const handleCopyPhone = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneInternational);
      showToast("Copied. Call before midnight 😉");
    } catch {
      showToast(siteConfig.contact.phoneInternational);
    }
  };

  const istDecimalHour = clock.decimalHour;
  const liveWindowId =
    istDecimalHour !== null
      ? TIME_WINDOWS.find(
          (w) => istDecimalHour >= w.startHour && istDecimalHour < w.endHour
        )?.id ?? null
      : null;

  const activeWindowId =
    selectedWindowId ?? getSuggestedWindowId(istDecimalHour);
  const needleAngle =
    istDecimalHour !== null ? (istDecimalHour / 24) * 360 : 270;

  return (
    <div>
      <section
        data-floor="B1"
        data-floor-label="FIND HEAVEN"
        aria-label="Find Heaven Hero"
        className="relative bg-[var(--night)] text-[var(--buttercream)] pt-22 md:pt-28 pb-10 md:pb-14 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-7 lg:space-y-9">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-block font-data text-lg leading-none tracking-[0.08em] text-[var(--muted-on-dark)]">
              B1 / THE DESCENT · VISIT US
            </span>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-6">
              <PipedPageHeadline
                lines={["FIND HEAVEN"]}
                surface="dark"
                align="center"
                className="max-w-[580px] mx-auto lg:mx-0"
              />
              <p className="font-display text-xl sm:text-2xl lg:pb-1 leading-[1.22] text-[var(--halo)]">
                opposite Pramod Petrol Pump, Civil Lines
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="relative overflow-hidden rounded-3xl bg-[var(--night-deep)] aspect-[16/10] shadow-xl">
                <img
                  src={assets.photos.entranceStairs.src}
                  alt={assets.photos.entranceStairs.alt}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 rounded-full bg-[var(--night)]/88 backdrop-blur-sm px-3.5 py-1.5 font-scribble text-base sm:text-lg leading-none text-[var(--halo)] shadow-md">
                  7 steps down into heaven ↓
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-4 gap-y-2 rounded-2xl bg-[var(--night-deep)]/65 px-4 py-3 font-data text-base sm:text-lg leading-none tracking-[0.08em] text-center lg:text-left">
                  <span className="text-[var(--buttercream)]/92 text-center">
                    MON - SUN · 10:00 AM - 12:00 AM
                  </span>
                  <span className="inline-flex items-center justify-center gap-2 text-[var(--halo)] whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-emerald-400"
                    />
                    <span>
                      TODAY
                      {clock.mounted && clock.weekday
                        ? ` · ${clock.weekday.toUpperCase()}`
                        : ""}
                    </span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center lg:items-end justify-between gap-5 text-center sm:text-left">
                  <div className="space-y-2 text-sm text-prose-dark">
                    <p className="text-sm sm:text-[15px] leading-[1.68]">
                      {siteConfig.address.full}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="link-copy text-[var(--buttercream)]"
                    >
                      <Copy className="link-copy-icon w-4 h-4 text-[var(--halo)]" />
                      <span>{siteConfig.contact.phoneInternational}</span>
                    </button>
                  </div>

                  <IcingButton
                    href={siteConfig.address.mapsUrl}
                    external
                    variant="cherry"
                    className="px-6 py-3 text-sm whitespace-nowrap shrink-0"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </IcingButton>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex flex-col">
              <div className="relative h-full w-full flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--night-deep)]/70 p-5 sm:p-7 shadow-2xl">
              <img
                src={assets.illustrations.jhansiSkyline}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-12 inset-x-0 mx-auto w-[96%] opacity-[0.08] invert"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 mb-2">
                <span className="font-data text-sm sm:text-base leading-none tracking-[0.08em] text-[var(--buttercream)]/75">
                  LANDMARK ROUTE · SHIVPURI RD
                </span>
                <span className="rounded-full bg-[var(--night)] px-3.5 py-1.5 font-data text-xs sm:text-sm leading-none tracking-[0.08em] text-[var(--halo)]">
                  OPP. PRAMOD PETROL PUMP
                </span>
              </div>

              <div className="relative z-10 w-full">
                <svg
                  viewBox="0 0 680 430"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Illustrated route map from Shivpuri Road and Pramod Petrol Pump down 7 steps to 7ven Heaven Cafe B1"
                >
                  <g stroke="var(--halo)">
                    <path
                      d="M 218 64 L 382 64 L 398 88 L 202 88 Z"
                      fill="var(--halo)"
                      fillOpacity="0.08"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M 244 88 V 144 M 356 88 V 144"
                      strokeWidth="2"
                    />
                    <rect
                      x="268"
                      y="108"
                      width="24"
                      height="36"
                      rx="3"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="308"
                      y="108"
                      width="24"
                      height="36"
                      rx="3"
                      strokeWidth="1.8"
                    />
                  </g>
                  <text
                    x="184"
                    y="108"
                    textAnchor="end"
                    fill="var(--buttercream)"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    PRAMOD
                  </text>
                  <text
                    x="184"
                    y="124"
                    textAnchor="end"
                    fill="var(--halo)"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    PETROL PUMP
                  </text>

                  <g stroke="var(--halo)" strokeOpacity="0.88">
                    <circle
                      cx="566"
                      cy="96"
                      r="40"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <text
                      x="566"
                      y="86"
                      textAnchor="middle"
                      fill="var(--halo)"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="1.2"
                    >
                      EST. 2018
                    </text>
                    <text
                      x="566"
                      y="102"
                      textAnchor="middle"
                      fill="var(--buttercream)"
                      fontSize="12"
                      fontWeight="700"
                      letterSpacing="1"
                    >
                      100%
                    </text>
                    <text
                      x="566"
                      y="115"
                      textAnchor="middle"
                      fill="var(--halo)"
                      fontSize="9.5"
                      fontWeight="600"
                      letterSpacing="1.2"
                    >
                      EGGLESS
                    </text>
                  </g>

                  <path
                    d="M 28 176 H 652"
                    stroke="var(--buttercream)"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <path
                    d="M 28 210 H 264 M 360 210 H 652"
                    stroke="var(--halo)"
                    strokeOpacity="0.32"
                    strokeWidth="1.5"
                    strokeDasharray="8 8"
                  />
                  <path
                    d="M 28 244 H 652"
                    stroke="var(--buttercream)"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />

                  <text
                    x="44"
                    y="202"
                    fill="var(--buttercream)"
                    fillOpacity="0.88"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="1.6"
                  >
                    SHIVPURI ROAD · CIVIL LINES →
                  </text>
                  <text
                    x="636"
                    y="231"
                    textAnchor="end"
                    fill="var(--buttercream)"
                    fillOpacity="0.65"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="1.4"
                  >
                    2-MIN PULL-UP PARKING
                  </text>

                  <g stroke="var(--buttercream)" strokeOpacity="0.62" strokeWidth="4">
                    <path d="M 284 186 V 234" />
                    <path d="M 300 186 V 234" />
                    <path d="M 316 186 V 234" />
                    <path d="M 332 186 V 234" />
                  </g>

                  <path
                    d="M 308 148 V 274 H 386"
                    stroke="var(--halo)"
                    strokeWidth="2.4"
                    strokeDasharray="6 6"
                  />

                  <g stroke="var(--buttercream)" strokeOpacity="0.88" strokeWidth="2">
                    <path d="M 366 286 H 416 M 378 299 H 428 M 390 312 H 440 M 402 325 H 452 M 414 338 H 464 M 426 351 H 476 M 438 364 H 488" />
                    <path d="M 366 286 L 438 364 M 416 286 L 488 364" />
                  </g>
                  <text
                    x="352"
                    y="334"
                    textAnchor="end"
                    fill="var(--buttercream)"
                    fillOpacity="0.72"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="1.2"
                  >
                    7 STEPS DOWN ↓
                  </text>

                  <g stroke="var(--halo)" strokeWidth="2.2">
                    <path
                      d="M 526 374 L 526 312 C 526 282, 584 282, 584 312 L 584 374"
                      fill="var(--halo)"
                      fillOpacity="0.12"
                    />
                    <path
                      d="M 488 364 H 526"
                      stroke="var(--halo)"
                      strokeWidth="2.2"
                      strokeDasharray="5 5"
                    />
                    <circle cx="512" cy="324" r="3.5" fill="var(--halo)" />
                    <circle cx="598" cy="324" r="3.5" fill="var(--halo)" />
                    <circle
                      cx="555"
                      cy="292"
                      r="5.5"
                      fill="var(--cherry)"
                      stroke="var(--buttercream)"
                      strokeWidth="1.4"
                    />
                  </g>

                  <text
                    x="555"
                    y="398"
                    textAnchor="middle"
                    fill="var(--buttercream)"
                    fontSize="12.5"
                    fontWeight="700"
                    letterSpacing="1.4"
                  >
                    7VEN HEAVEN CAFE
                  </text>
                  <text
                    x="555"
                    y="415"
                    textAnchor="middle"
                    fill="var(--halo)"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="1.8"
                  >
                    FLOOR B1 · WELCOME IN
                  </text>
                </svg>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="font-scribble text-lg sm:text-xl text-[var(--halo)] -rotate-1">
                    Yes, it&apos;s a basement. No, we&apos;re not sorry.
                  </p>
                  <a
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--night)] px-4 py-2 font-data text-sm leading-none tracking-[0.06em] text-[var(--buttercream)] hover:text-[var(--halo)] transition-colors"
                  >
                    <span>OPEN MAPS</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      <section
        aria-label="Best times to visit"
        className="bg-[var(--night)] text-[var(--buttercream)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[380px] aspect-square rounded-full bg-[var(--night-deep)]/75 p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <svg
                viewBox="0 0 360 360"
                fill="none"
                className="w-full h-full"
                role="img"
                aria-label="24-hour IST clock dial highlighting best times to visit 7ven Heaven Cafe"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="142"
                  stroke="rgba(246,234,215,0.12)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="94"
                  fill="var(--night)"
                  stroke="rgba(246,234,215,0.14)"
                  strokeWidth="1.2"
                />

                {Array.from({ length: 24 }).map((_, hr) => {
                  const p1 = polarToCartesian(180, 180, 136, hr);
                  const p2 = polarToCartesian(
                    180,
                    180,
                    hr % 6 === 0 ? 150 : 144,
                    hr
                  );
                  return (
                    <line
                      key={hr}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={
                        hr % 6 === 0
                          ? "rgba(246,234,215,0.6)"
                          : "rgba(246,234,215,0.22)"
                      }
                      strokeWidth={hr % 6 === 0 ? "2" : "1"}
                    />
                  );
                })}

                <text x="180" y="20" textAnchor="middle" fill="var(--buttercream)" fillOpacity="0.65" fontSize="10.5" fontWeight="600">
                  00:00
                </text>
                <text x="342" y="184" textAnchor="middle" fill="var(--buttercream)" fillOpacity="0.65" fontSize="10.5" fontWeight="600">
                  06:00
                </text>
                <text x="180" y="349" textAnchor="middle" fill="var(--buttercream)" fillOpacity="0.65" fontSize="10.5" fontWeight="600">
                  12:00
                </text>
                <text x="18" y="184" textAnchor="middle" fill="var(--buttercream)" fillOpacity="0.65" fontSize="10.5" fontWeight="600">
                  18:00
                </text>

                <path
                  d={describeArc(180, 180, 122, 10, 24)}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="14"
                  strokeLinecap="round"
                />

                {TIME_WINDOWS.map((slot) => {
                  const isActive = activeWindowId === slot.id;
                  const arcPath = describeArc(
                    180,
                    180,
                    122,
                    slot.startHour,
                    slot.endHour
                  );
                  return (
                    <path
                      key={slot.id}
                      d={arcPath}
                      stroke="var(--halo)"
                      strokeOpacity={isActive ? 1 : 0.28}
                      strokeWidth={isActive ? "14" : "8"}
                      strokeLinecap="round"
                      onClick={() => {
                        playPop();
                        setSelectedWindowId(slot.id);
                      }}
                      className="cursor-pointer transition-all duration-300"
                    />
                  );
                })}

                <g
                  style={{
                    transformOrigin: "180px 180px",
                    transform: `rotate(${needleAngle.toFixed(1)}deg)`,
                    opacity: istDecimalHour !== null ? 1 : 0,
                    transition:
                      "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease",
                  }}
                >
                  <line
                    x1="180"
                    y1="86"
                    x2="180"
                    y2="46"
                    stroke="var(--cherry)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="180"
                    cy="46"
                    r="5.5"
                    fill="var(--cherry)"
                    stroke="var(--buttercream)"
                    strokeWidth="1.5"
                  />
                </g>
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-12">
                <span className="inline-flex items-center gap-1.5 font-data text-xs sm:text-sm leading-none tracking-[0.08em] text-[var(--muted-on-dark)] mb-1">
                  <span className="status-dot-live" aria-hidden="true" />
                  <span>JHANSI IST NOW</span>
                </span>
                <span className="font-data text-2xl sm:text-3xl leading-none text-[var(--buttercream)]">
                  {clock.mounted ? clock.timeFormatted : "10:00 AM - 12:00 AM"}
                </span>
                <span className="mt-2 rounded-full bg-[var(--night-elevated)] px-3 py-1 font-data text-xs leading-none tracking-[0.06em] text-[var(--halo)]">
                  {(
                    TIME_WINDOWS.find((w) => w.id === activeWindowId) ??
                    TIME_WINDOWS[1]
                  ).window}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5 text-center lg:text-left">
              <span className="font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
                24-HOUR COUNTER RHYTHM · ASIA/KOLKATA
              </span>
              <h2
                className="font-display candle-glow-text leading-[1.08]"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
              >
                BEST TIMES TO <span className="accent-word">visit.</span>
              </h2>
            </div>

            <div className="space-y-3">
              {TIME_WINDOWS.map((slot) => {
                const isSelected = activeWindowId === slot.id;
                const isNow = liveWindowId === slot.id;
                const isUpcoming =
                  !isNow &&
                  liveWindowId === null &&
                  isSelected &&
                  selectedWindowId === null;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    onMouseEnter={() => setSelectedWindowId(slot.id)}
                    onClick={() => {
                      playPop();
                      setSelectedWindowId(slot.id);
                    }}
                    className={`w-full rounded-2xl p-5 text-center lg:text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[var(--night-elevated)] ring-1 ring-[var(--halo)]/65 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)]"
                        : "bg-[var(--night-deep)]/50 hover:bg-[var(--night-deep)]/85"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-center lg:justify-between gap-2">
                      <span className="font-data text-xl leading-none tracking-[0.06em] text-[var(--halo)]">
                        {slot.window}
                      </span>
                      {isNow ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cherry)] px-3 py-1 font-data text-sm leading-none tracking-[0.08em] text-[var(--buttercream)]">
                          <span className="status-dot-live" aria-hidden="true" />
                          LIVE NOW
                        </span>
                      ) : (
                        <span
                          className={`rounded-full px-3 py-1 font-data text-xs leading-none tracking-[0.08em] ${
                            isSelected
                              ? "bg-[var(--halo)]/15 text-[var(--halo)]"
                              : "bg-[var(--night)]/70 text-[var(--muted-on-dark)]"
                          }`}
                        >
                          {isUpcoming ? `NEXT · ${slot.tag}` : slot.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl leading-[1.2] text-[var(--buttercream)]">
                      {slot.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-prose-dark leading-[1.7] max-w-xl mx-auto lg:mx-0">
                      {slot.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <IcingDripDivider
        topColor="var(--night)"
        bottomColor="var(--buttercream)"
        seed="visit-clock-to-gallery"
      />

      <section
        aria-label="Gallery, amenities, and interactive map"
        className="surface-light bg-[var(--buttercream)] text-night py-16 md:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16 md:space-y-20">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2 text-center sm:text-left">
              <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-night">
                INSIDE FLOOR B1
              </h2>
              <span className="rounded-full bg-night/[0.055] px-3.5 py-1.5 font-data text-base leading-none tracking-[0.08em] text-night/70">
                1081 · SHIVPURI ROAD · CIVIL LINES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PHOTO_STRIP.map((entry) => (
                <figure
                  key={entry.tag}
                  className="overflow-hidden rounded-3xl bg-night/[0.045] p-2.5 shadow-[0_14px_32px_-24px_rgba(21,13,24,0.28)]"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--night)]">
                    <img
                      src={entry.photo.src}
                      alt={entry.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-2 pt-3 pb-1.5 font-data text-base leading-none tracking-[0.06em] text-night/78 text-center sm:text-left">
                    {entry.tag}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-night text-center sm:text-left">
              BEFORE YOU WALK IN
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AMENITIES.map((item) => (
                <div
                  key={item.num}
                  className="rounded-3xl bg-night/[0.045] p-6 space-y-2.5 text-center sm:text-left"
                >
                  <span className="font-data text-2xl leading-none tracking-[0.06em] text-[var(--cherry)]">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl leading-[1.2] text-night">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-prose-light leading-[1.7]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl bg-[var(--night)] shadow-[0_24px_56px_-28px_rgba(21,13,24,0.35)]">
              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 px-5 sm:px-6 py-4 text-[var(--buttercream)] text-center sm:text-left">
                <span className="font-data text-lg leading-none tracking-[0.08em] text-[var(--halo)]">
                  GOOGLE MAPS · OPP. PRAMOD PETROL PUMP, SHIVPURI ROAD
                </span>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-footer text-sm"
                >
                  <span>Open full directions</span>
                  <span aria-hidden="true" className="link-footer-ext">
                    ↗
                  </span>
                </a>
              </div>
              <iframe
                title="7ven Heaven Cafe Civil Lines Jhansi Location Map"
                src={siteConfig.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[340px] md:h-[420px] border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() => playPop()}
                  className="inline-flex items-center gap-2 rounded-full bg-night/[0.06] hover:bg-night/[0.12] px-5 py-2.5 font-body font-bold text-sm text-night transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--cherry)]" />
                  <span>Call Counter</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappPrefill(
                    "Hi 7ven Heaven Cafe! I'm heading over to Civil Lines and wanted to check cake availability."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playPop()}
                  className="btn-cherry-icing px-5 py-2.5 text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.contact.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playPop()}
                  className="inline-flex items-center gap-2 rounded-full bg-night/[0.06] hover:bg-night/[0.12] px-5 py-2.5 font-body font-bold text-sm text-night transition-colors"
                >
                  <span>Order on Swiggy →</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="link-copy"
              >
                <span>{siteConfig.contact.phoneInternational}</span>
                <Copy className="link-copy-icon w-4 h-4 text-[var(--cherry)]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
