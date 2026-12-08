"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export type RevealMode = "masked-lines" | "drop-step" | "scrub-words";

interface UseRevealOptions {
  mode: RevealMode;
  /** Play immediately on mount (e.g. Hero) vs triggered on scroll */
  immediate?: boolean;
  delay?: number;
  start?: string;
  end?: string;
}

/**
 * GSAP 3.15 SplitText reveal hook with React 19 StrictMode safety
 * and automatic prefers-reduced-motion degradation.
 */
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    mode,
    immediate = false,
    delay = 0,
    start = "top 86%",
    end = "bottom 42%",
  }: UseRevealOptions
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let split: SplitText | null = null;
    let ctx: gsap.Context | null = null;

    const init = () => {
      if (cancelled || !el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      ctx = gsap.context(() => {
        if (mode === "masked-lines") {
          split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
          });
          const targets = split.lines;
          if (!targets.length) return;

          gsap.from(targets, {
            yPercent: 112,
            opacity: 0,
            duration: 0.92,
            stagger: 0.09,
            delay,
            ease: "expo.out",
            clearProps: "transform",
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start,
                    once: true,
                  },
                }),
          });
        } else if (mode === "drop-step") {
          split = SplitText.create(el, {
            type: "chars",
            mask: "chars",
          });
          const targets = split.chars;
          if (!targets.length) return;

          gsap.from(targets, {
            yPercent: -105,
            rotate: -4,
            opacity: 0,
            duration: 0.68,
            stagger: 0.032,
            delay,
            ease: "back.out(1.45)",
            clearProps: "transform",
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start,
                    once: true,
                  },
                }),
          });
        } else if (mode === "scrub-words") {
          split = SplitText.create(el, {
            type: "words",
          });
          const targets = split.words;
          if (!targets.length) return;

          gsap.fromTo(
            targets,
            { opacity: 0.16 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start,
                end,
                scrub: true,
              },
            }
          );
        }
      }, el);
    };

    // Wait briefly for local fonts so SplitText measures exact line breaks
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) init();
      });
    } else {
      init();
    }

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [ref, mode, immediate, delay, start, end]);
}
