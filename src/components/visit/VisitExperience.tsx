"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, ExternalLink, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { useIstClock } from "@/lib/motion/useIstClock";
import { IcingButton } from "@/components/ui/IcingButton";
import { IcingDripDivider } from "@/components/ui/IcingDripDivider";
import { showToast } from "@/lib/motion/floorStore";
import { PipedPageHeadline } from "@/components/PipedPageHeadline";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const TIME_WINDOWS = [
  {
    id: "calm",
    window: "10:00 AM - 2:00 PM",
    title: "Calm Café Hours",
    desc: "Quiet booths, unhurried cold coffee, grilled sandwiches, and freshly stocked morning pastry trays.",
    startHour: 10,
    endHour: 14,
  },
  {
    id: "peak",
    window: "5:00 PM - 9:30 PM",
    title: "Peak Hangout Buzz",
    desc: "Busy Civil Lines evening energy for warm brownies, thick shakes, thin-crust pizzas, and family cake pickups.",
    startHour: 17,
    endHour: 21.5,
  },
  {
    id: "midnight",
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

export function VisitExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const mapSvgRef = useRef<SVGSVGElement>(null);
  const clock = useIstClock();
  const [istDecimalHour, setIstDecimalHour] = useState<number | null>(null);
  const [selectedWindowId, setSelectedWindowId] = useState<string | null>(null);

  useEffect(() => {
    const computeHour = () => {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      });
      const parts = fmt.formatToParts(new Date());
      const rawH = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
      const h = rawH === 24 ? 0 : rawH;
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      setIstDecimalHour(h + m / 60);
    };

    computeHour();
    const id = window.setInterval(computeHour, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const mapSvg = mapSvgRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (mapSvg) {
        const paths =
          mapSvg.querySelectorAll<SVGGeometryElement>("[data-visit-draw]");
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.15,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.25,
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          "[data-photo-strip-item]",
          { y: 18, skewY: 1.4 },
          {
            y: -14,
            skewY: -1.2,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: "[data-photo-strip]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleCopyPhone = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneInternational);
      showToast("Copied. Call before midnight 😉");
    } catch {
      showToast(siteConfig.contact.phoneInternational);
    }
  };

  const liveWindowId =
    istDecimalHour !== null
      ? TIME_WINDOWS.find(
          (w) => istDecimalHour >= w.startHour && istDecimalHour < w.endHour
        )?.id ?? null
      : null;

  const activeWindowId = selectedWindowId ?? liveWindowId ?? "midnight";
  const needleAngle =
    istDecimalHour !== null ? (istDecimalHour / 24) * 360 : 270;

  return (
    <div ref={rootRef}>
      <section
        data-floor="B1"
        data-floor-label="FIND HEAVEN"
        aria-label="Find Heaven Hero"
        className="relative min-h-[88svh] bg-after-hours text-[var(--buttercream)] pt-[64px] md:pt-[72px] border-b border-[var(--line-dark)] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-[var(--line-dark)]">
          <div className="flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-10 lg:py-12 gap-7">
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-block font-data text-lg leading-none tracking-[0.08em] text-[var(--muted-on-dark)]">
                04 / THE DESCENT · VISIT US
              </span>
              <PipedPageHeadline
                lines={["FIND HEAVEN"]}
                surface="dark"
                align="center"
                className="max-w-[580px] mx-auto lg:mx-0"
              />
              <p className="font-display text-xl sm:text-2xl leading-[1.22] text-[var(--halo)]">
                opposite Pramod Petrol Pump, Civil Lines
              </p>
            </div>

            <div className="relative overflow-hidden border border-[var(--line-dark)] bg-[var(--night-deep)] aspect-[16/10]">
              <img
                src={assets.photos.entranceStairs.src}
                alt={assets.photos.entranceStairs.alt}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 flex flex-col items-start text-[var(--halo)]">
                <p className="font-scribble text-base sm:text-lg leading-[1.25] -rotate-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                  7 steps down
                  <br />
                  into heaven ↓
                </p>
                <svg
                  width="34"
                  height="28"
                  viewBox="0 0 34 28"
                  fill="none"
                  aria-hidden="true"
                  className="ml-8 -mt-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
                >
                  <path
                    d="M3 2 C15 6, 22 13, 25 24"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 20 L25.5 25 L29 18"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-between gap-2 border-y border-[var(--line-dark)] py-3 font-data text-lg leading-none tracking-[0.08em]">
                <span className="text-[var(--buttercream)]/92">
                  MON - SUN · 10:00 AM - 12:00 AM
                </span>
                <span className="inline-flex items-center gap-2 text-[var(--cherry)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--cherry)]"
                  />
                  <span>
                    TODAY{clock.mounted && clock.weekday ? ` · ${clock.weekday.toUpperCase()}` : ""}
                  </span>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center lg:items-end justify-between gap-5 text-center sm:text-left">
                <div className="space-y-2 text-sm text-prose-dark">
                  <p className="text-sm sm:text-[15px] leading-[1.68]">{siteConfig.address.full}</p>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="link-copy"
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

          <div className="relative flex flex-col justify-center px-5 sm:px-8 lg:px-12 py-10 lg:py-12 overflow-hidden">
            <img
              src={assets.illustrations.jhansiSkyline}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-8 inset-x-0 mx-auto w-[96%] opacity-[0.14] invert"
            />

            <div className="relative z-10 w-full">
              <svg
                ref={mapSvgRef}
                viewBox="0 0 720 520"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-full h-auto"
                role="img"
                aria-label="Illustrated route map from Shivpuri Road and Pramod Petrol Pump down 7 steps to 7ven Heaven Cafe B1"
              >
                <g stroke="#FFC23D" strokeOpacity="0.85">
                  <path
                    data-visit-draw
                    d="M 356 176 L 478 158 L 538 176 L 416 194 Z"
                    strokeWidth="2.2"
                  />
                  <path
                    data-visit-draw
                    d="M 380 190 V 256 M 446 184 V 252 M 498 172 V 236"
                    strokeWidth="2"
                  />
                  <rect
                    data-visit-draw
                    x="404"
                    y="218"
                    width="24"
                    height="36"
                    rx="3"
                    strokeWidth="1.8"
                  />
                  <rect
                    data-visit-draw
                    x="460"
                    y="212"
                    width="24"
                    height="36"
                    rx="3"
                    strokeWidth="1.8"
                  />
                </g>

                <g stroke="#FFC23D" strokeOpacity="0.9">
                  <circle
                    data-visit-draw
                    cx="624"
                    cy="224"
                    r="44"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                  />
                  <text
                    x="624"
                    y="214"
                    textAnchor="middle"
                    fill="#FFC23D"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="1.2"
                  >
                    EST. 2018
                  </text>
                  <text
                    x="624"
                    y="232"
                    textAnchor="middle"
                    fill="#F6EAD7"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    100%
                  </text>
                  <text
                    x="624"
                    y="246"
                    textAnchor="middle"
                    fill="#FFC23D"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="1.2"
                  >
                    EGGLESS
                  </text>
                </g>

                <path
                  data-visit-draw
                  d="M 28 248 L 680 356"
                  stroke="#F6EAD7"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
                <path
                  data-visit-draw
                  d="M 18 304 L 668 412"
                  stroke="#F6EAD7"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />

                <path
                  data-visit-draw
                  d="M 488 260 C 520 282, 466 306, 422 332 C 392 348, 396 368, 422 384"
                  stroke="#FFC23D"
                  strokeWidth="2.2"
                  strokeDasharray="7 7"
                />

                <g stroke="#F6EAD7" strokeOpacity="0.82" strokeWidth="2">
                  <path
                    data-visit-draw
                    d="M 412 372 H 458 M 422 384 H 468 M 432 396 H 478 M 442 408 H 488 M 452 420 H 498 M 462 432 H 508 M 472 444 H 518"
                  />
                  <path
                    data-visit-draw
                    d="M 412 372 L 472 444 M 458 372 L 518 444"
                  />
                </g>

                <g stroke="#FFC23D" strokeWidth="2.2">
                  <path
                    data-visit-draw
                    d="M 556 462 L 556 392 C 556 360, 616 360, 616 392 L 616 462"
                    fill="#FFC23D"
                    fillOpacity="0.09"
                  />
                  <circle cx="542" cy="410" r="4" fill="#FFC23D" />
                  <circle cx="630" cy="410" r="4" fill="#FFC23D" />
                  <circle
                    cx="586"
                    cy="374"
                    r="6"
                    fill="#E1213A"
                    stroke="none"
                  />
                </g>

                <text
                  x="332"
                  y="214"
                  textAnchor="end"
                  fill="#F6EAD7"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  PRAMOD
                </text>
                <text
                  x="332"
                  y="230"
                  textAnchor="end"
                  fill="#FFC23D"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  PETROL PUMP
                </text>

                <text
                  x="44"
                  y="286"
                  fill="#F6EAD7"
                  fontSize="12"
                  fontWeight="600"
                  letterSpacing="1.4"
                  transform="rotate(9.2 44 286)"
                >
                  SHIVPURI ROAD → PRAMOD PETROL PUMP → CROSS OVER → 7 STEPS DOWN
                </text>

                <text
                  x="586"
                  y="486"
                  textAnchor="middle"
                  fill="#F6EAD7"
                  fontSize="13"
                  fontWeight="700"
                  letterSpacing="1.4"
                >
                  7VEN HEAVEN CAFE
                </text>
                <text
                  x="586"
                  y="504"
                  textAnchor="middle"
                  fill="#FFC23D"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.8"
                >
                  (FLOOR B1)
                </text>
              </svg>

              <div className="mt-2 flex items-center justify-center lg:justify-start gap-2 text-[var(--halo)] lg:pl-10">
                <p className="font-scribble text-lg sm:text-xl -rotate-2">
                  Yes, it&apos;s a basement. No, we&apos;re not sorry.
                </p>
                <svg
                  width="34"
                  height="20"
                  viewBox="0 0 34 20"
                  fill="none"
                  aria-hidden="true"
                  className="hidden sm:block shrink-0"
                >
                  <path
                    d="M2 14 C12 16, 22 12, 30 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 4 L31 4.5 L28 11"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Best times to visit"
        className="bg-[var(--night)] text-[var(--buttercream)] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[330px] aspect-square">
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
                  stroke="rgba(246,234,215,0.14)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="116"
                  stroke="rgba(246,234,215,0.08)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />

                {Array.from({ length: 24 }).map((_, hr) => {
                  const p1 = polarToCartesian(180, 180, 134, hr);
                  const p2 = polarToCartesian(
                    180,
                    180,
                    hr % 6 === 0 ? 148 : 142,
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
                          ? "rgba(246,234,215,0.55)"
                          : "rgba(246,234,215,0.2)"
                      }
                      strokeWidth={hr % 6 === 0 ? "2" : "1"}
                    />
                  );
                })}

                <text x="180" y="24" textAnchor="middle" fill="#F6EAD7" fillOpacity="0.65" fontSize="11">
                  00:00
                </text>
                <text x="338" y="184" textAnchor="middle" fill="#F6EAD7" fillOpacity="0.65" fontSize="11">
                  06:00
                </text>
                <text x="180" y="346" textAnchor="middle" fill="#F6EAD7" fillOpacity="0.65" fontSize="11">
                  12:00
                </text>
                <text x="22" y="184" textAnchor="middle" fill="#F6EAD7" fillOpacity="0.65" fontSize="11">
                  18:00
                </text>

                {TIME_WINDOWS.map((slot) => {
                  const isActive = activeWindowId === slot.id;
                  const arcPath = describeArc(
                    180,
                    180,
                    126,
                    slot.startHour,
                    slot.endHour
                  );
                  return (
                    <path
                      key={slot.id}
                      d={arcPath}
                      stroke={isActive ? "#FFC23D" : "rgba(255,194,61,0.34)"}
                      strokeWidth={isActive ? "11" : "7"}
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
                    y1="180"
                    x2="180"
                    y2="68"
                    stroke="#E1213A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="180" cy="68" r="4.5" fill="#E1213A" />
                </g>

                <circle
                  cx="180"
                  cy="180"
                  r="6"
                  fill="#FFC23D"
                  stroke="#150D18"
                  strokeWidth="2"
                />
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-16 text-center">
                <span className="font-data text-base leading-none tracking-[0.08em] text-[var(--muted-on-dark)]">
                  JHANSI IST NOW
                </span>
                <span className="font-data text-xl leading-tight text-[var(--halo)]">
                  {clock.mounted ? clock.timeFormatted : "10:00 AM - 12:00 AM"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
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

            <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {TIME_WINDOWS.map((slot) => {
                const isSelected = activeWindowId === slot.id;
                const isNow = liveWindowId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onMouseEnter={() => setSelectedWindowId(slot.id)}
                    onClick={() => {
                      playPop();
                      setSelectedWindowId(slot.id);
                    }}
                    className={`w-full text-center lg:text-left py-5 px-4 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-white/[0.04] border-l-2 border-l-[var(--halo)]"
                        : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-center lg:justify-between gap-2">
                      <span className="font-data text-xl leading-none tracking-[0.06em] text-[var(--halo)]">
                        {slot.window}
                      </span>
                      {isNow && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cherry)] px-3 py-0.5 font-data text-base leading-none tracking-[0.08em] text-[var(--buttercream)]">
                          LIVE NOW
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
        className="surface-light bg-[var(--buttercream)] text-[#150D18] py-20 md:py-28 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16 md:space-y-20">
          <div data-photo-strip className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2 border-b border-[#150D18]/16 pb-4 text-center sm:text-left">
              <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-[#150D18]">
                INSIDE FLOOR B1
              </h2>
              <span className="font-data text-lg leading-none tracking-[0.08em] text-[#150D18]/65">
                1081 · SHIVPURI ROAD · CIVIL LINES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PHOTO_STRIP.map((entry) => (
                <figure
                  key={entry.tag}
                  data-photo-strip-item
                  className="overflow-hidden border border-[#150D18]/16 bg-[#FAF0DE] will-change-transform"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#150D18]">
                    <img
                      src={entry.photo.src}
                      alt={entry.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 font-data text-base leading-none tracking-[0.06em] text-[#150D18]/78 text-center sm:text-left">
                    {entry.tag}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl leading-[1.12] text-[#150D18] text-center sm:text-left">
              BEFORE YOU WALK IN
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#150D18]/18 divide-y sm:divide-y-0 sm:divide-x divide-[#150D18]/18">
              {AMENITIES.map((item) => (
                <div
                  key={item.num}
                  className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2.5 text-center sm:text-left"
                >
                  <span className="font-data text-2xl leading-none tracking-[0.06em] text-[var(--cherry)]">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl leading-[1.2] text-[#150D18]">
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
            <div className="overflow-hidden border border-[#150D18]/20 bg-[#150D18] shadow-[0_24px_56px_-28px_rgba(21,13,24,0.35)]">
              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 px-5 py-3.5 text-[var(--buttercream)] border-b border-[var(--line-dark)] text-center sm:text-left">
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
                style={{
                  filter:
                    "grayscale(0.22) invert(0.92) hue-rotate(180deg) contrast(0.95)",
                }}
                className="w-full h-[340px] md:h-[420px] border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() => playPop()}
                  className="inline-flex items-center gap-2 rounded-full border border-[#150D18]/25 bg-[#FAF0DE] px-5 py-2.5 font-body font-bold text-sm text-[#150D18] hover:border-[#150D18] transition-colors"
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#150D18]/25 bg-[#FAF0DE] px-5 py-2.5 font-body font-bold text-sm text-[#150D18] hover:border-[#150D18] transition-colors"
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
