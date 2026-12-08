import React from "react";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IcingButton } from "@/components/ui/IcingButton";
import { assets } from "@/config/assets";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--night)]">
      <Navbar />

      <main
        data-floor="B7?!"
        data-floor-label="WRONG FLOOR"
        className="relative flex-1 flex items-center justify-center bg-after-hours text-[var(--buttercream)] pt-28 pb-20 px-6 overflow-hidden"
      >
        <img
          src={assets.illustrations.candleSeven}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] opacity-[0.07] invert"
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-3 rounded-lg border border-[var(--halo)]/45 bg-[var(--night-deep)] px-5 py-2 font-led text-sm tracking-[0.2em] text-[var(--halo)]">
            <span>▼</span>
            <span>FLOOR B7?! · 404</span>
          </div>

          <h1
            className="font-shout candle-glow-text"
            style={{ fontSize: "clamp(3rem, 7.5vw, 6.2rem)" }}
          >
            WRONG{" "}
            <span className="font-whisper text-[var(--halo)]">floor.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--muted-on-dark)] max-w-lg leading-relaxed">
            This floor doesn&apos;t exist, even heaven has limits. Or someone
            ate this page before midnight. Take the lift back to the fresh trays.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <IcingButton
              href="/"
              variant="cherry"
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              <span>Take the lift back to G</span>
              <ArrowRight className="w-4 h-4" />
            </IcingButton>
            <IcingButton
              href="/menu"
              variant="ghost-dark"
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              <span>Browse The Counter</span>
            </IcingButton>
          </div>
        </div>
      </main>

      <Footer showGame={false} />
    </div>
  );
}
