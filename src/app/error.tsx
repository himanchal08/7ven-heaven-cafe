"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    console.error("7ven Heaven runtime error:", error);
  }, [error]);

  const fallbackWhatsApp = siteConfig.contact.whatsappPrefill(
    "Hi 7ven Heaven Cafe, I'd like to order a cake!"
  );

  const handleRetry = () => {
    setSpinning(true);
    window.setTimeout(() => {
      reset();
      setSpinning(false);
    }, 360);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#150D18] text-[var(--buttercream)]">
      <header className="w-full border-b border-[var(--line-dark)] px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-data text-[10px] sm:text-[11px] tracking-[0.16em] text-[var(--buttercream)]/70 text-center sm:text-left">
        <span>7VEN HEAVEN CAFE · CIVIL LINES, JHANSI</span>
        <span className="text-[var(--buttercream)]/60">
          ERROR 500 · SYSTEM EXCEPTION
        </span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-16 text-center">
        <div className="mx-auto max-w-3xl flex flex-col items-center gap-6">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 h-44 w-44 rounded-full oven-flame"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,194,61,0.34) 0%, rgba(255,194,61,0.08) 46%, transparent 72%)",
              }}
            />

            <svg
              width="76"
              height="126"
              viewBox="0 0 76 126"
              fill="none"
              role="img"
              aria-label="Flickering number 7 birthday candle"
              className="relative z-10"
            >
              <g className="oven-flame">
                <path
                  d="M38 4 C47 18, 47 32, 38 38 C29 32, 29 18, 38 4 Z"
                  fill="#FFC23D"
                />
                <path
                  d="M38 14 C42 22, 42 30, 38 34 C34 30, 34 22, 38 14 Z"
                  fill="#FFF7DE"
                />
              </g>
              <path
                d="M38 36 V44"
                stroke="#F6EAD7"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M14 44 H62 C65 44 66 47 64 51 L40 116 C39 119 36 121 32 121 H26 C22 121 20 118 22 114 L43 58 H20 C16 58 14 56 14 52 V44 Z"
                fill="url(#candleGold)"
                stroke="#150D18"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient
                  id="candleGold"
                  x1="16"
                  y1="44"
                  x2="58"
                  y2="120"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFD86B" />
                  <stop offset="0.55" stopColor="#F5B62C" />
                  <stop offset="1" stopColor="#C88218" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h1
            className="font-shout text-[var(--buttercream)]"
            style={{ fontSize: "clamp(3rem, 8.2vw, 6.8rem)" }}
          >
            THE OVEN TRIPPED.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[var(--muted-on-dark)] max-w-lg">
            Something went sideways. Try again, or ping our counter directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[var(--cherry)] px-6 py-3.5 text-sm sm:text-base font-semibold text-[var(--buttercream)] hover:bg-[var(--buttercream)] hover:text-[#150D18] active:scale-[0.96] transition-all cursor-pointer"
            >
              <span>Try again</span>
              <RotateCcw
                className={`w-4 h-4 transition-transform duration-300 ${
                  spinning ? "rotate-[360deg]" : ""
                }`}
              />
            </button>

            <a
              href={fallbackWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-[var(--buttercream)]/45 bg-transparent px-6 py-3.5 text-sm sm:text-base font-semibold text-[var(--buttercream)] hover:bg-[var(--buttercream)] hover:text-[#150D18] transition-colors"
            >
              <span>Order on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[var(--line-dark)] px-5 sm:px-8 lg:px-12 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left font-data text-[10px] sm:text-[11px] tracking-[0.14em] text-[var(--buttercream)]/55">
        <span>EST. 2018</span>
        <span className="inline-flex flex-wrap items-center justify-center gap-3">
          <span className="font-whisper text-sm tracking-normal text-[var(--buttercream)]/70">
            (our bakers are already rebooting the oven)
          </span>
          <a
            href="/"
            className="text-[var(--halo)] underline underline-offset-4 hover:text-[var(--buttercream)]"
          >
            HOME
          </a>
        </span>
        <span>7VEN HEAVEN · OPEN TILL MIDNIGHT</span>
      </footer>
    </div>
  );
}
