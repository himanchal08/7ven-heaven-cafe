"use client";

import React, { useId, useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface PipedFooterWordmarkProps {
  /** Show colorful 3D sprinkles glued on top of each piped buttercream letter */
  showSprinkles?: boolean;
  /** Show the glossy cherry dot between 7VEN and HEAVEN */
  showCherryDot?: boolean;
  /** Enable playful cursor-dodge physics on desktop pointers */
  enableCursorDodge?: boolean;
  className?: string;
}

interface GlyphDef {
  w: number;
  strokes: string[];
  sprinkles: [number, number, number][];
}

const GLYPHS: Record<string, GlyphDef> = {
  "7": {
    w: 110,
    strokes: [
      "M 18 26 C 46 21, 72 22, 92 25",
      "M 92 25 C 76 66, 58 108, 42 150",
    ],
    sprinkles: [
      [42, 24, -18],
      [78, 56, 32],
      [54, 118, -28],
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
  A: {
    w: 120,
    strokes: [
      "M 20 150 C 31 106, 44 62, 60 23",
      "M 60 23 C 76 62, 89 106, 100 150",
      "M 36 102 C 52 99, 68 99, 84 102",
    ],
    sprinkles: [
      [60, 32, -32],
      [82, 74, 42],
      [58, 100, 12],
    ],
  },
  " ": {
    w: 64,
    strokes: [],
    sprinkles: [],
  },
};

const WORDMARK_TEXT = "7VEN HEAVEN";
const LETTER_GAP = 14;
const PAD_X = 48;
const CANVAS_W = 1434;
const CANVAS_H = 260;
const Y_BASE = 46;

const BOUNCE_TABLE: [number, number][] = [
  [-4, -2.0],
  [3, 1.6],
  [-2, -1.3],
  [3, 1.8],
  [0, 0.0],
  [-3, -1.6],
  [2, 1.5],
  [-3, -1.4],
  [3, 1.7],
  [-2, -1.2],
  [3, 1.5],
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

export function PipedFooterWordmark({
  showSprinkles = true,
  showCherryDot = true,
  enableCursorDodge = true,
  className = "",
}: PipedFooterWordmarkProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const letterInnerRefs = useRef<(SVGGElement | null)[]>([]);
  const dodgedRef = useRef<Set<number>>(new Set());
  const pointerRafRef = useRef<number>(0);
  const lastClientRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cachedRectRef = useRef<DOMRect | null>(null);

  const layout = useMemo(() => {
    const allPaths: { id: string; d: string }[] = [];
    const items: (
      | {
          kind: "letter";
          key: string;
          index: number;
          char: string;
          x: number;
          y: number;
          cx: number;
          cy: number;
          w: number;
          rot: number;
          strokeIds: string[];
          sprinkles: {
            x: number;
            y: number;
            rot: number;
            grad: string;
            kind: "capsule" | "pearl";
          }[];
        }
      | {
          kind: "dot";
          key: string;
          cx: number;
          cy: number;
        }
    )[] = [];

    let xCursor = PAD_X;
    let strokeUid = 0;
    let sprinkleUid = 0;

    WORDMARK_TEXT.split("").forEach((ch, chIdx) => {
      const gdef = GLYPHS[ch];
      if (ch === " ") {
        items.push({
          kind: "dot",
          key: `dot-${chIdx}`,
          cx: xCursor + gdef.w / 2,
          cy: Y_BASE + 128,
        });
        xCursor += gdef.w + LETTER_GAP;
        return;
      }

      const [dy, rot] = BOUNCE_TABLE[chIdx % BOUNCE_TABLE.length];
      const strokeIds: string[] = [];

      gdef.strokes.forEach((d, sIdx) => {
        strokeUid += 1;
        const id = `${uid}-fw-${chIdx}-${sIdx}-${strokeUid}`;
        allPaths.push({ id, d });
        strokeIds.push(id);
      });

      const chosenSp: {
        x: number;
        y: number;
        rot: number;
        grad: string;
        kind: "capsule" | "pearl";
      }[] = [];
      const picked = gdef.sprinkles.filter((_, iSp) => (chIdx + iSp) % 2 === 0);
      if (picked.length === 0 && gdef.sprinkles[0]) picked.push(gdef.sprinkles[0]);

      picked.forEach(([sx, sy, srot]) => {
        const [grad, kind] =
          SPRINKLE_PALETTE[sprinkleUid % SPRINKLE_PALETTE.length];
        sprinkleUid += 1;
        chosenSp.push({ x: sx, y: sy, rot: srot, grad, kind });
      });

      items.push({
        kind: "letter",
        key: `ltr-${chIdx}-${ch}`,
        index: chIdx,
        char: ch,
        x: xCursor,
        y: Y_BASE + dy,
        cx: xCursor + gdef.w / 2,
        cy: Y_BASE + dy + 86,
        w: gdef.w,
        rot,
        strokeIds,
        sprinkles: chosenSp,
      });

      xCursor += gdef.w + LETTER_GAP;
    });

    return { allPaths, items };
  }, [uid]);

  useLayoutEffect(() => {
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = wrapperRef.current?.querySelectorAll(".fw-rise-target");
        if (!targets?.length) return;

        gsap.fromTo(
          targets,
          { y: 120, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.04,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, wrapperRef);

    const refreshRect = () => {
      cachedRectRef.current = svgRef.current?.getBoundingClientRect() ?? null;
    };
    window.addEventListener("resize", refreshRect, { passive: true });
    window.addEventListener("scroll", refreshRect, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("resize", refreshRect);
      window.removeEventListener("scroll", refreshRect);
      if (pointerRafRef.current) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  const applyDodge = () => {
    pointerRafRef.current = 0;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = cachedRectRef.current ?? svg.getBoundingClientRect();
    cachedRectRef.current = rect;
    if (!rect.width || !rect.height) return;

    const pointerX =
      ((lastClientRef.current.x - rect.left) / rect.width) * CANVAS_W;
    const pointerY =
      ((lastClientRef.current.y - rect.top) / rect.height) * CANVAS_H;
    const radius = 155;

    layout.items.forEach((item) => {
      if (item.kind !== "letter") return;
      const el = letterInnerRefs.current[item.index];
      if (!el) return;

      const dx = item.cx - pointerX;
      const dy = item.cy - pointerY;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        dodgedRef.current.add(item.index);
        const force = 1 - dist / radius;
        const nudgeY = -20 * force;
        const nudgeX = Math.sign(dx || 1) * 7 * force;
        const nudgeRot = Math.sign(dx || 1) * 5 * force;
        gsap.to(el, {
          x: nudgeX,
          y: nudgeY,
          rotation: nudgeRot,
          scaleX: 1 + 0.04 * force,
          scaleY: 1 - 0.04 * force,
          transformOrigin: `${item.w / 2}px 86px`,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (dodgedRef.current.has(item.index)) {
        dodgedRef.current.delete(item.index);
        gsap.to(el, {
          x: 0,
          y: 0,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.62,
          ease: "elastic.out(1.05, 0.45)",
          overwrite: "auto",
        });
      }
    });
  };

  const handlePointerEnter = () => {
    cachedRectRef.current = svgRef.current?.getBoundingClientRect() ?? null;
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!enableCursorDodge || !svgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!cachedRectRef.current) {
      cachedRectRef.current = svgRef.current.getBoundingClientRect();
    }

    lastClientRef.current = { x: e.clientX, y: e.clientY };
    if (!pointerRafRef.current) {
      pointerRafRef.current = window.requestAnimationFrame(applyDodge);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    cachedRectRef.current = svgRef.current?.getBoundingClientRect() ?? null;
    handlePointerMove(e);
  };

  const handlePointerLeave = () => {
    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = 0;
    }
    dodgedRef.current.clear();
    letterInnerRefs.current.forEach((el) => {
      if (!el) return;
      gsap.to(el, {
        x: 0,
        y: 0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 0.58,
        ease: "elastic.out(1.05, 0.45)",
        overwrite: "auto",
      });
    });
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full select-none py-2 sm:py-3 overflow-visible ${className}`}
    >
      <span className="sr-only">7ven Heaven</span>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
        className="w-full h-auto overflow-visible"
        fill="none"
        aria-hidden="true"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
      >
        <defs>
          <clipPath id={`${uid}-riseMask`}>
            <rect x="-40" y="14" width={CANVAS_W + 80} height="222" />
          </clipPath>

          <radialGradient
            id={`${uid}-cherryDotGrad`}
            cx="35%"
            cy="28%"
            r="70%"
          >
            <stop offset="0%" stopColor="#FF7C8F" />
            <stop offset="45%" stopColor="#E1213A" />
            <stop offset="100%" stopColor="#7D0919" />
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
          clipPath={`url(#${uid}-riseMask)`}
        >
          {layout.items.map((item) => {
            if (item.kind === "dot") {
              if (!showCherryDot) return null;
              return (
                <g
                  key={item.key}
                  transform={`translate(${item.cx}, ${item.cy})`}
                >
                  <g className="fw-rise-target">
                    <circle
                      cx={2.5}
                      cy={5.5}
                      r="13"
                      fill="#08020B"
                      opacity="0.34"
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r="12.5"
                      fill={`url(#${uid}-cherryDotGrad)`}
                    />
                    <ellipse
                      cx={-3.8}
                      cy={-4.2}
                      rx="4.2"
                      ry="2.6"
                      fill="#FFFFFF"
                      opacity="0.72"
                      transform="rotate(-25 -3.8 -4.2)"
                    />
                  </g>
                </g>
              );
            }

            return (
              <g
                key={item.key}
                transform={`translate(${item.x.toFixed(1)}, ${item.y.toFixed(1)}) rotate(${item.rot.toFixed(1)} ${(item.w / 2).toFixed(1)} 86)`}
              >
                <g className="fw-rise-target">
                  <g
                    ref={(el) => {
                      letterInnerRefs.current[item.index] = el;
                    }}
                    className="piped-footer-letter-inner"
                  >
                    {item.strokeIds.map((pid, sIdx) => (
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

                    {showSprinkles && item.sprinkles.length > 0 && (
                      <g className="letter-sprinkles">
                        {item.sprinkles.map((sp, spIdx) =>
                          sp.kind === "capsule" ? (
                            <g
                              key={spIdx}
                              transform={`translate(${sp.x}, ${sp.y}) rotate(${sp.rot})`}
                            >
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
                          ) : (
                            <g
                              key={spIdx}
                              transform={`translate(${sp.x}, ${sp.y})`}
                            >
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
                          )
                        )}
                      </g>
                    )}
                  </g>
                </g>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
