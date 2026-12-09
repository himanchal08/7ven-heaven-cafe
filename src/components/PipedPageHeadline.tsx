"use client";

import React, { useId, useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import {
  BOUNCE_TABLE,
  PIPED_GLYPHS as GLYPHS,
  ROSETTE_DOT_PATH,
  SPRINKLE_PALETTE,
} from "@/lib/pipedGlyphs";

export interface PipedPageHeadlineProps {
  lines: readonly string[];
  srText?: string;
  surface?: "dark" | "light";
  align?: "center" | "left";
  showSprinkles?: boolean;
  animate?: boolean;
  className?: string;
  svgClassName?: string;
}

const LETTER_GAP = 14;
const LINE_HEIGHT = 192;
const PAD_X = 32;

export function PipedPageHeadline({
  lines,
  srText,
  surface = "dark",
  align = "center",
  showSprinkles = true,
  animate = true,
  className = "",
  svgClassName = "",
}: PipedPageHeadlineProps) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);

  const layout = useMemo(() => {
    const lineMetrics = lines.map((raw) => {
      const text = raw.toUpperCase();
      const chars = text.split("");
      const totalW =
        chars.reduce((acc, ch) => acc + (GLYPHS[ch]?.w ?? 90), 0) +
        Math.max(0, chars.length - 1) * LETTER_GAP;
      return { text, chars, totalW };
    });

    const maxLineW = Math.max(200, ...lineMetrics.map((m) => m.totalW));
    const canvasW = maxLineW + PAD_X * 2;
    const canvasH =
      lines.length <= 1 ? 216 : 64 + (lines.length - 1) * LINE_HEIGHT + 168;

    const allPaths: { id: string; d: string }[] = [];
    const renderedLines: {
      lineNum: number;
      letters: {
        key: string;
        char: string;
        x: number;
        y: number;
        w: number;
        rot: number;
        strokeIds: string[];
        hasRosette: boolean;
        sprinkles: {
          x: number;
          y: number;
          rot: number;
          grad: string;
          kind: "capsule" | "pearl";
        }[];
      }[];
    }[] = [];

    let strokeUid = 0;
    let sprinkleUid = 0;

    lineMetrics.forEach((metric, lineIdx) => {
      let xCursor =
        align === "left" ? PAD_X : (canvasW - metric.totalW) / 2;
      const yBase = lines.length <= 1 ? 30 : 42 + lineIdx * LINE_HEIGHT;
      const letters: (typeof renderedLines)[number]["letters"] = [];

      metric.chars.forEach((ch, chIdx) => {
        const gdef = GLYPHS[ch];
        if (!gdef) return;
        if (ch === " ") {
          xCursor += gdef.w + LETTER_GAP;
          return;
        }

        const [dy, rot] =
          BOUNCE_TABLE[(lineIdx * 5 + chIdx) % BOUNCE_TABLE.length];
        const strokeIds: string[] = [];

        gdef.strokes.forEach((d, sIdx) => {
          strokeUid += 1;
          const id = `${uid}-l${lineIdx + 1}-c${chIdx}-s${sIdx}-${strokeUid}`;
          allPaths.push({ id, d });
          strokeIds.push(id);
        });

        const chosenSp: (typeof letters)[number]["sprinkles"] = [];
        const picked = gdef.sprinkles.filter(
          (_, idxSp) => (lineIdx + chIdx + idxSp) % 2 === 0
        );
        if (picked.length === 0 && chIdx % 2 === 0 && gdef.sprinkles[0]) {
          picked.push(gdef.sprinkles[0]);
        }
        picked.forEach(([sx, sy, srot]) => {
          const [grad, kind] =
            SPRINKLE_PALETTE[sprinkleUid % SPRINKLE_PALETTE.length];
          sprinkleUid += 1;
          chosenSp.push({ x: sx, y: sy, rot: srot, grad, kind });
        });

        letters.push({
          key: `l${lineIdx + 1}-c${chIdx}-${ch}`,
          char: ch === "!" ? "EXCL" : ch === "." ? "DOT" : ch,
          x: xCursor,
          y: yBase + dy,
          w: gdef.w,
          rot,
          strokeIds,
          hasRosette: Boolean(gdef.rosette_dot),
          sprinkles: chosenSp,
        });

        xCursor += gdef.w + LETTER_GAP;
      });

      renderedLines.push({ lineNum: lineIdx + 1, letters });
    });

    return { canvasW, canvasH, allPaths, renderedLines };
  }, [lines, align, uid]);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!animate || !svg) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let cancelled = false;
    let played = false;
    let ctx: gsap.Context | null = null;
    let tl: gsap.core.Timeline | null = null;

    ctx = gsap.context(() => {
      const hasRosetteDots = Boolean(svg.querySelector(".piped-rosette-dot"));
      const hasSprinkles =
        showSprinkles && Boolean(svg.querySelector(".piped-sprinkle"));

      gsap.set(".piped-letter-inner", { y: -84, rotate: -3.5, opacity: 0 });
      if (hasRosetteDots) {
        gsap.set(".piped-rosette-dot", {
          scale: 0,
          transformOrigin: "27px 146px",
        });
      }
      if (hasSprinkles) {
        gsap.set(".piped-sprinkle", { opacity: 0, y: -10, scale: 0.25 });
      }

      tl = gsap.timeline({ paused: true, delay: 0.04 });

      tl.to(".piped-letter-inner", {
        y: 0,
        rotate: 0,
        opacity: 1,
        duration: 0.68,
        stagger: 0.028,
        ease: "back.out(1.6)",
        clearProps: "transform,opacity",
      });

      if (hasRosetteDots) {
        tl.to(
          ".piped-rosette-dot",
          {
            scale: 1,
            duration: 0.4,
            ease: "back.out(2.2)",
            clearProps: "transform",
          },
          "-=0.28"
        );
      }

      if (hasSprinkles) {
        tl.to(
          ".piped-sprinkle",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            stagger: { each: 0.015, from: "random" },
            ease: "back.out(2)",
          },
          "-=0.22"
        );
      }
    }, svgRef);

    const startAnim = () => {
      if (played || cancelled) return;
      played = true;
      tl?.play(0);
    };

    const alreadyOpened = Boolean(
      (window as Window & { __7hDoorsOpened?: boolean }).__7hDoorsOpened
    );

    if (alreadyOpened) {
      startAnim();
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    }

    window.addEventListener("7h:doors-open", startAnim, { once: true });
    const fallbackId = window.setTimeout(startAnim, 3600);

    return () => {
      cancelled = true;
      window.removeEventListener("7h:doors-open", startAnim);
      window.clearTimeout(fallbackId);
      ctx?.revert();
    };
  }, [animate, showSprinkles]);

  const handleLetterEnter = (e: React.MouseEvent<SVGGElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hoverTarget = e.currentTarget.querySelector(".piped-letter-hover");
    if (!hoverTarget) return;
    gsap.killTweensOf(hoverTarget);
    gsap.to(hoverTarget, {
      y: -12,
      scaleX: 1.06,
      scaleY: 0.94,
      duration: 0.22,
      ease: "back.out(2.4)",
    });
  };

  const handleLetterLeave = (e: React.MouseEvent<SVGGElement>) => {
    const hoverTarget = e.currentTarget.querySelector(".piped-letter-hover");
    if (!hoverTarget) return;
    gsap.to(hoverTarget, {
      y: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 0.42,
      ease: "elastic.out(1.1, 0.45)",
    });
  };

  const handleLetterPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    if (e.pointerType === "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hoverTarget = e.currentTarget.querySelector(".piped-letter-hover");
    if (!hoverTarget) return;
    gsap.killTweensOf(hoverTarget);
    gsap.to(hoverTarget, {
      y: -12,
      scaleX: 1.06,
      scaleY: 0.94,
      duration: 0.2,
      ease: "back.out(2.4)",
      onComplete: () => {
        gsap.to(hoverTarget, {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.42,
          ease: "elastic.out(1.1, 0.45)",
        });
      },
    });
  };

  const isLightSurface = surface === "light";

  return (
    <div className={`relative w-full select-none ${className}`}>
      <h1 className="sr-only">{srText ?? lines.join(" ")}</h1>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.canvasW} ${layout.canvasH}`}
        className={`w-full h-auto overflow-visible ${svgClassName}`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient
            id={`${uid}-rosetteGrad`}
            cx="35%"
            cy="28%"
            r="70%"
          >
            {isLightSurface ? (
              <>
                <stop offset="0%" stopColor="#855242" />
                <stop offset="48%" stopColor="#4A271E" />
                <stop offset="82%" stopColor="#2A130E" />
                <stop offset="100%" stopColor="#160907" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="48%" stopColor="#F6E6C2" />
                <stop offset="82%" stopColor="#D4B07F" />
                <stop offset="100%" stopColor="#A67E4F" />
              </>
            )}
          </radialGradient>

          <linearGradient
            id={`${uid}-sprinkleCherry`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FF7084" />
            <stop offset="38%" stopColor="#E1213A" />
            <stop offset="100%" stopColor="#8A0B1D" />
          </linearGradient>
          <linearGradient
            id={`${uid}-sprinkleGold`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFF4BD" />
            <stop offset="40%" stopColor="#FFC23D" />
            <stop offset="100%" stopColor="#B07310" />
          </linearGradient>
          <linearGradient
            id={`${uid}-sprinklePink`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFE4ED" />
            <stop offset="42%" stopColor="#F39BB5" />
            <stop offset="100%" stopColor="#B55876" />
          </linearGradient>
          <linearGradient
            id={`${uid}-sprinkleMint`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#E3F7C7" />
            <stop offset="42%" stopColor="#9BC96D" />
            <stop offset="100%" stopColor="#588231" />
          </linearGradient>
          <linearGradient
            id={`${uid}-sprinkleChoco`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#8B5843" />
            <stop offset="42%" stopColor="#4A2518" />
            <stop offset="100%" stopColor="#1E0B06" />
          </linearGradient>
          <radialGradient id={`${uid}-pearlGold`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FFFCE3" />
            <stop offset="45%" stopColor="#F7BF42" />
            <stop offset="100%" stopColor="#965F0E" />
          </radialGradient>
          <radialGradient
            id={`${uid}-pearlCherry`}
            cx="32%"
            cy="28%"
            r="70%"
          >
            <stop offset="0%" stopColor="#FFA0AE" />
            <stop offset="45%" stopColor="#E1213A" />
            <stop offset="100%" stopColor="#760919" />
          </radialGradient>

          {layout.allPaths.map((p) => (
            <path key={p.id} id={p.id} d={p.d} />
          ))}
        </defs>

        <g
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {layout.renderedLines.map((line) => (
            <g key={line.lineNum} className="piped-line" data-line={line.lineNum}>
              {line.letters.map((ltr) => (
                <g
                  key={ltr.key}
                  className="piped-letter cursor-pointer"
                  data-char={ltr.char}
                  transform={`translate(${ltr.x.toFixed(1)}, ${ltr.y.toFixed(1)}) rotate(${ltr.rot.toFixed(1)} ${(ltr.w / 2).toFixed(1)} 86)`}
                  onMouseEnter={handleLetterEnter}
                  onMouseLeave={handleLetterLeave}
                  onPointerDown={handleLetterPointerDown}
                >
                  <g className="piped-letter-hover">
                    <g className="piped-letter-inner">
                    {ltr.strokeIds.map((pid, sIdx) => (
                      <g key={pid} className="piped-stroke" data-stroke={sIdx}>
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#150D18" : "#08020B"}
                          strokeWidth="42"
                          opacity={isLightSurface ? 0.16 : 0.22}
                          transform="translate(3.5, 7.5)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#150D18" : "#08020B"}
                          strokeWidth="37"
                          opacity={isLightSurface ? 0.25 : 0.34}
                          transform="translate(2.5, 5.5)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#1A0B09" : "#A67E4F"}
                          strokeWidth="38"
                          transform="translate(1.2, 1.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#3D2019" : "#F6E6C4"}
                          strokeWidth="34.5"
                          transform="translate(-0.7, -0.7)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#1B0C09" : "#B38A58"}
                          strokeWidth="27"
                          opacity={isLightSurface ? 0.8 : 0.58}
                          transform="translate(0.9, 1.1)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#63392D" : "#FFF9EB"}
                          strokeWidth="19.5"
                          transform="translate(-0.8, -0.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#22100C" : "#BA9362"}
                          strokeWidth="12.5"
                          opacity={isLightSurface ? 0.76 : 0.62}
                          transform="translate(0.6, 0.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke={isLightSurface ? "#C48E78" : "#FFFFFF"}
                          strokeWidth={isLightSurface ? 5 : 5.5}
                          opacity={isLightSurface ? 0.72 : 0.72}
                          transform="translate(-1.0, -1.1)"
                        />
                      </g>
                    ))}

                    {ltr.hasRosette && (
                      <g className="piped-rosette-dot">
                        <path
                          d={ROSETTE_DOT_PATH}
                          fill={isLightSurface ? "#150D18" : "#08020B"}
                          opacity={isLightSurface ? 0.28 : 0.35}
                          transform="translate(3, 6.5)"
                        />
                        <path
                          d={ROSETTE_DOT_PATH}
                          fill={`url(#${uid}-rosetteGrad)`}
                          stroke={isLightSurface ? "#1A0B09" : "#A67E4F"}
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="24"
                          cy="142"
                          r="9.5"
                          fill={isLightSurface ? "#C48E78" : "#FFFDF6"}
                          opacity={isLightSurface ? 0.45 : 0.65}
                        />
                        <circle
                          cx="23"
                          cy="141"
                          r="4.2"
                          fill={isLightSurface ? "#F2D4C4" : "#FFFFFF"}
                          opacity={isLightSurface ? 0.7 : 0.85}
                        />
                      </g>
                    )}

                    {showSprinkles && ltr.sprinkles.length > 0 && (
                      <g className="letter-sprinkles">
                        {ltr.sprinkles.map((sp, spIdx) =>
                          sp.kind === "capsule" ? (
                            <g
                              key={spIdx}
                              transform={`translate(${sp.x}, ${sp.y}) rotate(${sp.rot})`}
                            >
                              <g className="piped-sprinkle">
                                <rect
                                  x="-6.2"
                                  y="-1.3"
                                  width="14"
                                  height="5"
                                  rx="2.5"
                                  fill="#4A2E14"
                                  opacity="0.26"
                                />
                                <rect
                                  x="-7"
                                  y="-2.5"
                                  width="14"
                                  height="5"
                                  rx="2.5"
                                  fill={`url(#${uid}-${sp.grad})`}
                                />
                                <rect
                                  x="-4.4"
                                  y="-1.5"
                                  width="8.8"
                                  height="1.2"
                                  rx="0.6"
                                  fill="#FFFFFF"
                                  opacity="0.65"
                                />
                              </g>
                            </g>
                          ) : (
                            <g
                              key={spIdx}
                              transform={`translate(${sp.x}, ${sp.y})`}
                            >
                              <g className="piped-sprinkle">
                                <circle
                                  cx={0.8}
                                  cy={1.4}
                                  r="3.2"
                                  fill="#4A2E14"
                                  opacity="0.26"
                                />
                                <circle
                                  cx={0}
                                  cy={0}
                                  r="3.2"
                                  fill={`url(#${uid}-${sp.grad})`}
                                />
                              </g>
                            </g>
                          )
                        )}
                      </g>
                    )}
                    </g>
                  </g>
                </g>
              ))}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
