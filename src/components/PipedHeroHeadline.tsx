"use client";

import React, { useId, useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";

export interface PipedHeroHeadlineProps {
  /** Show colorful 3D sprinkles glued on top of the buttercream letters */
  showSprinkles?: boolean;
  /** Animation style: "pipe" (frosting draws out), "drop" (drop-a-step), "both" (pipe lines 1-2 + drop line 3), "none" */
  animate?: "both" | "pipe" | "drop" | "none";
  /** Delay in seconds before starting (added after lift doors open) */
  startDelay?: number;
  className?: string;
}

interface GlyphDef {
  w: number;
  strokes: string[];
  sprinkles: [number, number, number][];
  rosette_dot?: [number, number];
}

const GLYPHS: Record<string, GlyphDef> = {
  H: {
    w: 116,
    strokes: [
      "M 24 24 C 21 68, 22 108, 25 150",
      "M 92 24 C 95 68, 94 108, 91 150",
      "M 25 87 C 47 83, 69 83, 91 87",
    ],
    sprinkles: [
      [23, 44, -26],
      [92, 52, 34],
      [58, 84, -14],
    ],
  },
  E: {
    w: 104,
    strokes: [
      "M 25 25 C 22 68, 23 108, 26 149",
      "M 26 25 C 48 22, 67 23, 83 26",
      "M 26 87 C 46 84, 60 85, 74 87",
      "M 27 149 C 48 152, 68 151, 85 147",
    ],
    sprinkles: [
      [58, 24, 18],
      [52, 86, -20],
      [62, 149, 28],
    ],
  },
  A: {
    w: 120,
    strokes: [
      "M 20 150 C 31 106, 44 62, 60 23",
      "M 60 23 C 76 62, 89 106, 100 150",
      "M 36 102 C 52 99, 68 99, 84 102",
    ],
    sprinkles: [
      [60, 30, -32],
      [82, 74, 42],
      [58, 100, 12],
    ],
  },
  V: {
    w: 118,
    strokes: [
      "M 20 24 C 31 68, 44 110, 59 150",
      "M 59 150 C 74 110, 88 68, 98 24",
    ],
    sprinkles: [
      [26, 46, 26],
      [91, 50, -34],
      [59, 138, 15],
    ],
  },
  N: {
    w: 120,
    strokes: [
      "M 24 150 C 21 108, 22 66, 25 24",
      "M 25 24 C 48 64, 72 108, 95 150",
      "M 95 150 C 98 108, 97 66, 94 24",
    ],
    sprinkles: [
      [24, 46, -22],
      [58, 84, 38],
      [95, 42, -30],
    ],
  },
  I: {
    w: 52,
    strokes: ["M 26 24 C 24 68, 28 108, 26 150"],
    sprinkles: [
      [26, 42, 24],
      [27, 114, -36],
    ],
  },
  S: {
    w: 106,
    strokes: [
      "M 84 42 C 74 20, 32 18, 24 44 C 16 70, 48 80, 62 88 C 82 98, 92 122, 80 140 C 66 158, 30 156, 20 132",
    ],
    sprinkles: [
      [54, 24, -18],
      [64, 89, 32],
      [48, 148, -24],
    ],
  },
  O: {
    w: 122,
    strokes: [
      "M 61 23 C 96 23, 104 54, 103 87 C 102 122, 92 151, 61 151 C 28 151, 18 122, 19 87 C 20 54, 28 23, 61 23 Z",
    ],
    sprinkles: [
      [61, 24, 16],
      [101, 74, -44],
      [21, 104, 38],
    ],
  },
  F: {
    w: 100,
    strokes: [
      "M 25 25 C 22 68, 23 108, 25 150",
      "M 26 25 C 48 22, 67 23, 83 26",
      "M 26 87 C 46 84, 60 85, 73 87",
    ],
    sprinkles: [
      [60, 24, -22],
      [52, 86, 20],
      [24, 128, -32],
    ],
  },
  L: {
    w: 98,
    strokes: [
      "M 25 24 C 22 68, 23 108, 25 149",
      "M 26 149 C 46 152, 66 151, 84 147",
    ],
    sprinkles: [
      [24, 48, 28],
      [58, 149, -16],
    ],
  },
  R: {
    w: 114,
    strokes: [
      "M 24 25 C 22 68, 23 108, 25 150",
      "M 25 26 C 55 21, 89 26, 89 56 C 89 82, 57 88, 26 87",
      "M 55 88 C 70 109, 82 130, 92 150",
    ],
    sprinkles: [
      [62, 26, 22],
      [86, 58, -38],
      [78, 124, 34],
    ],
  },
  D: {
    w: 118,
    strokes: [
      "M 24 25 C 22 68, 23 108, 25 149",
      "M 25 25 C 68 20, 99 42, 99 87 C 99 132, 68 154, 25 149",
    ],
    sprinkles: [
      [54, 25, -20],
      [96, 88, 46],
      [24, 114, -28],
    ],
  },
  W: {
    w: 154,
    strokes: [
      "M 18 24 C 24 68, 32 110, 42 150",
      "M 42 150 C 55 112, 67 74, 77 48",
      "M 77 48 C 87 74, 99 112, 112 150",
      "M 112 150 C 122 110, 130 68, 136 24",
    ],
    sprinkles: [
      [22, 46, 30],
      [77, 54, -18],
      [132, 44, -28],
    ],
  },
  T: {
    w: 112,
    strokes: [
      "M 56 27 C 54 68, 57 108, 55 150",
      "M 16 26 C 44 22, 70 22, 96 26",
    ],
    sprinkles: [
      [32, 25, -24],
      [80, 25, 22],
      [56, 108, 36],
    ],
  },
  "!": {
    w: 54,
    strokes: ["M 27 22 C 25 56, 28 84, 27 106"],
    rosette_dot: [27, 146],
    sprinkles: [[26, 46, -24]],
  },
  " ": {
    w: 46,
    strokes: [],
    sprinkles: [],
  },
};

const LINES = ["HEAVEN IS", "ONE FLOOR", "DOWNSTAIRS!"] as const;

const BOUNCE_TABLE: [number, number][] = [
  [-4, -2.2],
  [3, 1.8],
  [-2, -1.5],
  [4, 2.1],
  [-3, -1.2],
  [2, 1.6],
  [-4, -2.0],
  [3, 1.4],
  [-2, 2.0],
  [4, -1.8],
  [-3, 1.5],
];

const SPRINKLE_PALETTE: [string, "capsule" | "pearl"][] = [
  ["sprinkleCherry", "capsule"],
  ["sprinkleGold", "capsule"],
  ["pearlGold", "pearl"],
  ["sprinklePink", "capsule"],
  ["sprinkleMint", "capsule"],
  ["pearlCherry", "pearl"],
  ["sprinkleChoco", "capsule"],
];

const CANVAS_W = 1380;
const CANVAS_H = 700;
const LETTER_GAP = 14;
const LINE_HEIGHT = 192;
const ROSETTE_DOT_PATH =
  "M 20.7 130.8 Q 27.0 124.0 33.3 130.8 Q 42.6 130.4 42.2 139.7 Q 49.0 146.0 42.2 152.3 Q 42.6 161.6 33.3 161.2 Q 27.0 168.0 20.7 161.2 Q 11.4 161.6 11.8 152.3 Q 5.0 146.0 11.8 139.7 Q 11.4 130.4 20.7 130.8 Z";

export function PipedHeroHeadline({
  showSprinkles = true,
  animate = "both",
  startDelay = 0.05,
  className = "",
}: PipedHeroHeadlineProps) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);

  const layout = useMemo(() => {
    const allPaths: { id: string; d: string; line: number }[] = [];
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

    LINES.forEach((text, lineIdx) => {
      const chars = text.split("");
      const totalW =
        chars.reduce((acc, ch) => acc + GLYPHS[ch].w, 0) +
        LETTER_GAP * (chars.length - 1);
      let xCursor = (CANVAS_W - totalW) / 2;
      const yBase = 64 + lineIdx * LINE_HEIGHT;
      const letters: (typeof renderedLines)[number]["letters"] = [];

      chars.forEach((ch, chIdx) => {
        const gdef = GLYPHS[ch];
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
          allPaths.push({ id, d, line: lineIdx + 1 });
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
          char: ch === "!" ? "EXCL" : ch,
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

    return { allPaths, renderedLines };
  }, [uid]);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (animate === "none" || !svg) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let cancelled = false;
    let played = false;
    let ctx: gsap.Context | null = null;
    let tl: gsap.core.Timeline | null = null;

    ctx = gsap.context(() => {
      if (animate === "pipe" || animate === "both") {
        gsap.set('.piped-line-inner[data-line="1"], .piped-line-inner[data-line="2"]', {
          y: 120,
          opacity: 0,
        });
      }

      if (animate === "drop" || animate === "both") {
        const dropSelector =
          animate === "both"
            ? '.piped-letter-inner[data-line="3"]'
            : ".piped-letter-inner";
        gsap.set(dropSelector, { y: -115, rotate: -4, opacity: 0 });
      }

      gsap.set(".piped-rosette-dot", {
        scale: 0,
        transformOrigin: "27px 146px",
      });

      if (showSprinkles) {
        gsap.set(".piped-sprinkle", { opacity: 0, y: -10, scale: 0.25 });
      }

      tl = gsap.timeline({ paused: true, delay: startDelay });

      if (animate === "pipe" || animate === "both") {
        tl.to('.piped-line-inner[data-line="1"], .piped-line-inner[data-line="2"]', {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "transform,opacity",
        });
      }

      if (animate === "drop" || animate === "both") {
        const dropSelector =
          animate === "both"
            ? '.piped-letter-inner[data-line="3"]'
            : ".piped-letter-inner";

        tl.to(
          dropSelector,
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.03,
            ease: "back.out(1.6)",
            clearProps: "transform,opacity",
          },
          animate === "both" ? "-=0.52" : 0
        );
      }

      tl.to(
        ".piped-rosette-dot",
        { scale: 1, duration: 0.42, ease: "back.out(2.2)", clearProps: "transform" },
        "-=0.25"
      );

      if (showSprinkles) {
        tl.to(
          ".piped-sprinkle",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.36,
            stagger: { each: 0.015, from: "random" },
            ease: "back.out(2)",
          },
          "-=0.24"
        );
      }
    }, svgRef);

    const startAnim = () => {
      if (played || cancelled) return;
      played = true;
      tl?.play(0);
    };

    window.addEventListener("7h:doors-open", startAnim, { once: true });
    const fallbackId = window.setTimeout(startAnim, 1050);

    return () => {
      cancelled = true;
      window.removeEventListener("7h:doors-open", startAnim);
      window.clearTimeout(fallbackId);
      ctx?.revert();
    };
  }, [animate, showSprinkles, startDelay]);

  const handleLetterEnter = (e: React.MouseEvent<SVGGElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const inner = e.currentTarget.querySelector(".piped-letter-inner");
    if (!inner) return;
    gsap.killTweensOf(inner);
    gsap.to(inner, {
      y: -12,
      scaleX: 1.06,
      scaleY: 0.94,
      duration: 0.22,
      ease: "back.out(2.4)",
    });
  };

  const handleLetterLeave = (e: React.MouseEvent<SVGGElement>) => {
    const inner = e.currentTarget.querySelector(".piped-letter-inner");
    if (!inner) return;
    gsap.to(inner, {
      y: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 0.42,
      ease: "elastic.out(1.1, 0.45)",
    });
  };

  return (
    <div className={`relative w-full select-none ${className}`}>
      <h1 className="sr-only">Heaven is one floor downstairs!</h1>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
        className="w-full h-auto overflow-visible"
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
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="48%" stopColor="#F6E6C2" />
            <stop offset="82%" stopColor="#D4B07F" />
            <stop offset="100%" stopColor="#A67E4F" />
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

          <clipPath id={`${uid}-mask-line-1`}>
            <rect x="-40" y="34" width={CANVAS_W + 80} height="224" />
          </clipPath>
          <clipPath id={`${uid}-mask-line-2`}>
            <rect x="-40" y="226" width={CANVAS_W + 80} height="224" />
          </clipPath>

          {layout.allPaths.map((p) => (
            <path
              key={p.id}
              id={p.id}
              data-line={p.line}
              d={p.d}
            />
          ))}
        </defs>

        <g
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`rotate(-1.8 ${CANVAS_W / 2} ${CANVAS_H / 2})`}
        >
          {layout.renderedLines.map((line) => {
            const clipAttr =
              line.lineNum <= 2
                ? `url(#${uid}-mask-line-${line.lineNum})`
                : undefined;
            return (
              <g
                key={line.lineNum}
                className="piped-line"
                data-line={line.lineNum}
                clipPath={clipAttr}
              >
                <g className="piped-line-inner" data-line={line.lineNum}>
                  {line.letters.map((ltr) => (
                <g
                  key={ltr.key}
                  className="piped-letter cursor-pointer"
                  data-line={line.lineNum}
                  data-char={ltr.char}
                  transform={`translate(${ltr.x.toFixed(1)}, ${ltr.y.toFixed(1)}) rotate(${ltr.rot.toFixed(1)} ${(ltr.w / 2).toFixed(1)} 86)`}
                  onMouseEnter={handleLetterEnter}
                  onMouseLeave={handleLetterLeave}
                >
                  <g className="piped-letter-inner" data-line={line.lineNum}>
                    {ltr.strokeIds.map((pid, sIdx) => (
                      <g key={pid} className="piped-stroke" data-stroke={sIdx}>
                        <use
                          href={`#${pid}`}
                          stroke="#08020B"
                          strokeWidth="42"
                          opacity="0.22"
                          transform="translate(3.5, 7.5)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#08020B"
                          strokeWidth="37"
                          opacity="0.34"
                          transform="translate(2.5, 5.5)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#A67E4F"
                          strokeWidth="38"
                          transform="translate(1.2, 1.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#F6E6C4"
                          strokeWidth="34.5"
                          transform="translate(-0.7, -0.7)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#B38A58"
                          strokeWidth="27"
                          opacity="0.58"
                          transform="translate(0.9, 1.1)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#FFF9EB"
                          strokeWidth="19.5"
                          transform="translate(-0.8, -0.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#BA9362"
                          strokeWidth="12.5"
                          opacity="0.62"
                          transform="translate(0.6, 0.8)"
                        />
                        <use
                          href={`#${pid}`}
                          stroke="#FFFFFF"
                          strokeWidth="5.5"
                          opacity="0.72"
                          transform="translate(-1.0, -1.1)"
                        />
                      </g>
                    ))}

                    {ltr.hasRosette && (
                      <g className="piped-rosette-dot">
                        <path
                          d={ROSETTE_DOT_PATH}
                          fill="#08020B"
                          opacity="0.35"
                          transform="translate(3, 6.5)"
                        />
                        <path
                          d={ROSETTE_DOT_PATH}
                          fill={`url(#${uid}-rosetteGrad)`}
                          stroke="#A67E4F"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="24"
                          cy="142"
                          r="9.5"
                          fill="#FFFDF6"
                          opacity="0.65"
                        />
                        <circle cx="23" cy="141" r="4.2" fill="#FFFFFF" opacity="0.85" />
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
              ))}
                </g>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
