"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScribbleArrowProps {
  className?: string;
  color?: string;
  direction?: "down-left" | "down-right" | "loop-right";
  immediate?: boolean;
  delay?: number;
}

/**
 * Hand-drawn stroke SVG arrow that draws itself on entry/scroll.
 */
export function ScribbleArrow({
  className = "w-16 h-12",
  color = "var(--halo)",
  direction = "down-left",
  immediate = false,
  delay = 0.65,
}: ScribbleArrowProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const head = headRef.current;
    if (!path || !head) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const len1 = path.getTotalLength();
    const len2 = head.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: len1, strokeDashoffset: len1 });
      gsap.set(head, { strokeDasharray: len2, strokeDashoffset: len2 });

      const tl = gsap.timeline({
        delay,
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: path,
                start: "top 88%",
                once: true,
              },
            }),
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 0.72,
        ease: "power2.out",
      }).to(
        head,
        {
          strokeDashoffset: 0,
          duration: 0.28,
          ease: "power2.out",
        },
        "-=0.14"
      );
    });

    return () => ctx.revert();
  }, [immediate, delay]);

  if (direction === "down-right") {
    return (
      <svg
        viewBox="0 0 88 56"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M8 8 C 36 6, 62 18, 72 46"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          ref={headRef}
          d="M61 41 L 73 48 L 77 35"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "loop-right") {
    return (
      <svg
        viewBox="0 0 110 56"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M6 34 C 24 14, 54 12, 46 30 C 40 42, 62 44, 96 24"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          ref={headRef}
          d="M85 20 L 98 23 L 91 34"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M80 8 C 52 6, 26 18, 16 46"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        ref={headRef}
        d="M11 35 L 15 48 L 27 41"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
