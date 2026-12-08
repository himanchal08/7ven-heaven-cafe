"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { IcingButton } from "@/components/ui/IcingButton";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("7ven Heaven runtime error:", error);
  }, [error]);

  const fallbackWhatsApp = siteConfig.contact.whatsappPrefill(
    "Hi 7ven Heaven Cafe, I'd like to order a cake!"
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-after-hours text-[var(--buttercream)] px-6 py-20 text-center">
      <div className="mx-auto max-w-xl flex flex-col items-center gap-6">
        <span className="candle-flicker text-4xl" aria-hidden="true">
          🕯️
        </span>

        <span className="rounded-md border border-[var(--cherry)]/50 bg-[var(--night-deep)] px-4 py-1.5 font-led text-xs tracking-[0.2em] text-[var(--sugar)]">
          OVEN HICCUP · 500
        </span>

        <h1
          className="font-shout candle-glow-text"
          style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.2rem)" }}
        >
          OUR OVEN{" "}
          <span className="font-whisper text-[var(--halo)]">
            tripped a fuse.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--muted-on-dark)] leading-relaxed">
          Something went sideways while loading this page. Your cravings
          shouldn&apos;t have to wait. Try refreshing, or ping our Civil Lines
          counter directly on WhatsApp.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <IcingButton
            type="button"
            onClick={() => reset()}
            variant="cherry"
            className="px-7 py-3.5 text-sm sm:text-base"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try again</span>
          </IcingButton>

          <IcingButton
            href={fallbackWhatsApp}
            external
            variant="ghost-dark"
            className="px-7 py-3.5 text-sm sm:text-base"
          >
            <span>Order on WhatsApp →</span>
          </IcingButton>
        </div>

        <Link
          href="/"
          className="mt-2 font-led text-xs tracking-[0.14em] text-[var(--muted-on-dark)] underline decoration-[var(--halo)] underline-offset-4 hover:text-[var(--halo)]"
        >
          RETURN TO FLOOR G
        </Link>
      </div>
    </div>
  );
}
