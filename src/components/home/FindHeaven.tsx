"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, ExternalLink, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { assets } from "@/config/assets";
import { useIstClock } from "@/lib/motion/useIstClock";
import { IcingButton } from "@/components/ui/IcingButton";
import { showToast } from "@/lib/motion/floorStore";
import { playPop } from "@/lib/motion/sound";

gsap.registerPlugin(ScrollTrigger);

const CAFE_GALLERY = [
  {
    src: assets.photos.signboardNight.src,
    alt: assets.photos.signboardNight.alt,
    caption: "Lit signboard & semi-basement steps · Shivpuri Road",
  },
  {
    src: assets.photos.interiorWide.src,
    alt: assets.photos.interiorWide.alt,
    caption: "Cozy air-conditioned semi-basement booths",
  },
  {
    src: assets.photos.entranceStairs.src,
    alt: assets.photos.entranceStairs.alt,
    caption: "Take the stairs down to B1, glowing till midnight",
  },
  {
    src: assets.photos.counterDisplay.src,
    alt: assets.photos.counterDisplay.alt,
    caption: "Fresh 100% eggless cakes & warm brownies on display",
  },
  {
    src: assets.photos.storefrontStreet.src,
    alt: assets.photos.storefrontStreet.alt,
    caption: "Easy two-wheeler & car pull-up opposite Pramod Petrol Pump",
  },
] as const;

export function FindHeaven() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapSvgRef = useRef<SVGSVGElement>(null);
  const galleryFrameRef = useRef<HTMLDivElement>(null);
  const clock = useIstClock();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);

  useEffect(() => {
    if (galleryPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActivePhotoIdx((prev) => (prev + 1) % CAFE_GALLERY.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [galleryPaused, activePhotoIdx]);

  useEffect(() => {
    const section = sectionRef.current;
    const svg = mapSvgRef.current;
    if (!section || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-fh-header]", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      gsap.to("[data-fh-skyline]", {
        xPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from("[data-fh-card]", {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-fh-grid]",
          start: "top 82%",
          once: true,
        },
      });

      const paths = svg.querySelectorAll<SVGGeometryElement>("[data-draw-path]");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const pin = svg.querySelector("[data-map-pin]");
      if (pin) gsap.set(pin, { scale: 0, transformOrigin: "center center" });

      const mapTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "center 45%",
          scrub: true,
        },
      });

      mapTl.to(paths, {
        strokeDashoffset: 0,
        duration: 1,
        stagger: 0.1,
        ease: "none",
      });

      if (pin) {
        mapTl.to(
          pin,
          {
            scale: 1,
            duration: 0.25,
            ease: "back.out(2)",
          },
          "-=0.15"
        );
      }

      if (galleryFrameRef.current) {
        gsap.fromTo(
          galleryFrameRef.current,
          { clipPath: "inset(12% 0% 0% 0% round 16px)", y: 24, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: galleryFrameRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, section);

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

  const activePhoto = CAFE_GALLERY[activePhotoIdx] ?? CAFE_GALLERY[0];

  return (
    <section
      ref={sectionRef}
      id="visit-us"
      data-floor="01"
      data-floor-label="FIND HEAVEN"
      aria-label="How to find 7ven Heaven Cafe"
      className="relative bg-after-hours text-[var(--buttercream)] py-20 md:py-28 overflow-x-clip"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-12">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-5 md:gap-6 border-b border-[var(--line-dark)] pb-6 text-center md:text-left">
          <div className="space-y-2">
            <span
              data-fh-header
              className="block font-data text-[11px] tracking-[0.18em] text-[var(--halo)]"
            >
              CIVIL LINES · SHIVPURI ROAD · JHANSI
            </span>
            <h2
              data-fh-header
              className="font-shout candle-glow-text text-[var(--buttercream)]"
              style={{ fontSize: "clamp(2.6rem, 5.8vw, 5.2rem)" }}
            >
              HOW TO FIND{" "}
              <span className="font-whisper text-[var(--halo)]">heaven.</span>
            </h2>
          </div>

          <p
            data-fh-header
            className="font-scribble text-2xl text-[var(--halo)] -rotate-1"
          >
            Opposite Pramod Petrol Pump. Look down!
          </p>
        </div>

        <div
          data-fh-grid
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-6 space-y-6">
            <div
              ref={galleryFrameRef}
              onMouseEnter={() => setGalleryPaused(true)}
              onMouseLeave={() => setGalleryPaused(false)}
              onFocus={() => setGalleryPaused(true)}
              onBlur={() => setGalleryPaused(false)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)] aspect-[16/11] sm:col-span-2">
                {CAFE_GALLERY.map((photo, idx) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={idx === activePhotoIdx ? photo.alt : ""}
                    aria-hidden={idx === activePhotoIdx ? undefined : true}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      idx === activePhotoIdx ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#150D18]/92 via-[#150D18]/45 to-transparent p-4 pt-12 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3 text-center sm:text-left">
                  <p className="font-scribble text-lg text-[var(--buttercream)]">
                    {activePhoto.caption}
                  </p>
                  <div
                    role="tablist"
                    aria-label="7ven Heaven Cafe photos"
                    className="visit-thumb-strip inline-flex items-center gap-1.5"
                  >
                    {CAFE_GALLERY.map((photo, idx) => {
                      const active = idx === activePhotoIdx;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={photo.caption}
                          onClick={() => {
                            playPop();
                            setActivePhotoIdx(idx);
                          }}
                          className={`relative h-9 w-12 shrink-0 overflow-hidden rounded-md transition-all cursor-pointer ${
                            active
                              ? "ring-2 ring-[var(--halo)] opacity-100 scale-105"
                              : "opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div
              data-fh-card
              className="rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)]/85 p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line-dark)]">
                <span className="font-data text-[11px] tracking-[0.14em] text-[var(--halo)]">
                  MON - SUN · 10:00 AM - 12:00 AM
                </span>
                <span className="inline-flex items-center gap-1.5 font-data text-[10px] text-[var(--buttercream)]/80">
                  <span className="status-dot-live" aria-hidden="true" />
                  {clock.countdownText}
                </span>
              </div>

              <div className="divide-y divide-[var(--line-dark)]">
                {siteConfig.hours.weekly.map((row) => {
                  const isToday =
                    clock.weekday &&
                    row.day.toLowerCase() === clock.weekday.toLowerCase();
                  return (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between py-2 text-sm ${
                        isToday
                          ? "font-bold text-[var(--buttercream)]"
                          : "text-[var(--muted-on-dark)]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isToday && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[var(--cherry)]"
                          />
                        )}
                        {row.day}
                        {isToday && (
                          <span className="rounded bg-[var(--cherry)] px-1.5 py-0.5 font-data text-[9px] text-[var(--buttercream)]">
                            TODAY
                          </span>
                        )}
                      </span>
                      <span className="font-data text-xs">{row.hours}</span>
                    </div>
                  );
                })}
              </div>

              <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed text-center sm:text-left pt-1">
                {siteConfig.address.full}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
                <IcingButton
                  href={siteConfig.address.mapsUrl}
                  external
                  variant="cherry"
                  className="px-5 py-3 text-xs sm:text-sm"
                >
                  <span>Get directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </IcingButton>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[#150D18] px-5 py-3 font-data text-xs text-[var(--buttercream)] hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[var(--halo)]" />
                  {siteConfig.contact.phoneInternational}
                </button>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[#150D18] px-4 py-3 font-data text-xs text-[var(--buttercream)] hover:border-[var(--halo)] hover:text-[var(--halo)] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--halo)]" />
                  CALL
                </a>
              </div>
            </div>
          </div>

          <div
            data-fh-card
            className="lg:col-span-6 lg:sticky lg:top-24 relative overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--night-elevated)]/90 p-5 sm:p-7 shadow-2xl"
          >
            <img
              data-fh-skyline
              src={assets.illustrations.jhansiSkyline}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-0 inset-x-0 mx-auto w-[112%] opacity-[0.1] invert will-change-transform"
            />

            <div className="relative z-10 flex items-center justify-between pb-3 mb-3 border-b border-dashed border-[var(--line-dark)]">
              <span className="font-data text-[10px] tracking-[0.16em] text-[var(--buttercream)]/65">
                ROUTE MAP · SHIVPURI ROAD
              </span>
              <span className="font-data text-[10px] tracking-[0.14em] text-[var(--halo)]">
                NO. 1081 · FLOOR B1
              </span>
            </div>

            <svg
              ref={mapSvgRef}
              viewBox="0 0 840 400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative z-10 w-full h-auto text-[var(--buttercream)]"
              role="img"
              aria-label="Route map from Shivpuri Road and Pramod Petrol Pump to 7ven Heaven Cafe"
            >
              <g opacity="0.14">
                <path d="M 36 226 C 210 212 420 202 804 176" />
                <path d="M 36 274 C 210 260 420 250 804 224" />
                <path d="M 332 172 C 348 218 424 268 518 286" />
              </g>

              <path
                data-draw-path
                d="M 36 226 C 210 212 420 202 804 176"
                stroke="#F6EAD7"
              />
              <path
                data-draw-path
                d="M 36 274 C 210 260 420 250 804 224"
                stroke="#F6EAD7"
              />
              <path
                d="M 76 248 L 128 244 M 184 240 L 236 236 M 292 233 L 344 229 M 400 225 L 452 221 M 508 218 L 560 214 M 616 210 L 668 206 M 724 203 L 776 199"
                stroke="#FFC23D"
                strokeWidth="1.8"
                opacity="0.45"
              />

              <g stroke="#FFC23D">
                <rect
                  data-draw-path
                  x="278"
                  y="88"
                  width="96"
                  height="72"
                  rx="8"
                />
                <path
                  data-draw-path
                  d="M 264 88 L 388 88"
                  strokeWidth="3"
                />
                <rect
                  x="298"
                  y="106"
                  width="28"
                  height="22"
                  rx="3"
                  strokeWidth="2"
                />
                <path
                  d="M 326 116 C 340 116 346 128 340 144 C 336 152 346 156 352 148"
                  strokeWidth="2"
                />
              </g>

              <path
                data-draw-path
                d="M 332 172 C 348 218 424 268 518 286"
                stroke="#E1213A"
                strokeWidth="3.2"
              />
              <path
                data-draw-path
                d="M 500 274 C 508 280 515 284 524 287 C 514 291 506 296 498 302"
                stroke="#E1213A"
                strokeWidth="3.2"
              />

              <g stroke="#F6EAD7">
                <rect
                  data-draw-path
                  x="540"
                  y="256"
                  width="148"
                  height="84"
                  rx="12"
                  fill="#FFC23D"
                  fillOpacity="0.08"
                />
                <path
                  data-draw-path
                  d="M 564 284 L 580 284 L 580 296 L 596 296 L 596 308 L 612 308 L 612 320 L 634 320"
                  stroke="#FFC23D"
                  strokeWidth="2.4"
                />
                <g data-map-pin>
                  <circle
                    cx="660"
                    cy="276"
                    r="13"
                    fill="#E1213A"
                    fillOpacity="0.3"
                    stroke="none"
                  />
                  <circle
                    cx="660"
                    cy="276"
                    r="7"
                    fill="#E1213A"
                    stroke="#E1213A"
                  />
                </g>
              </g>

              <text
                x="64"
                y="210"
                fill="#F6EAD7"
                stroke="none"
                fontSize="16"
                fontWeight="700"
                opacity="0.72"
              >
                SHIVPURI ROAD →
              </text>
              <text
                x="246"
                y="68"
                fill="#FFC23D"
                stroke="none"
                fontSize="16"
                fontWeight="700"
              >
                PRAMOD PETROL PUMP
              </text>
              <text
                x="538"
                y="366"
                fill="#FFC23D"
                stroke="none"
                fontSize="17"
                fontWeight="800"
              >
                7VEN HEAVEN · 7 STEPS DOWN
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
