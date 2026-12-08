import React from "react";

interface IcingDripDividerProps {
  /** Fill color of the dripping edge (matches the section ABOVE it) */
  topColor: string;
  /** Background color behind the drips (matches the section BELOW it) */
  bottomColor: string;
  /** Optional subtle halo rim stroke along the drip edge */
  rimColor?: string;
}

/**
 * Liquid icing-drip transition between Night and Buttercream sections.
 */
export function IcingDripDivider({
  topColor,
  bottomColor,
  rimColor = "rgba(255, 194, 61, 0.45)",
}: IcingDripDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bottomColor }}
      className="relative z-20 w-full leading-none overflow-hidden -mt-px"
    >
      <svg
        viewBox="0 0 1440 104"
        preserveAspectRatio="none"
        className="block w-full h-[52px] sm:h-[74px] md:h-[96px]"
      >
        <path
          d="M0,0 L1440,0 L1440,26 C1370,26 1350,82 1310,82 C1270,82 1264,34 1212,34 C1152,34 1140,68 1096,68 C1050,68 1042,24 980,24 C912,24 904,92 858,92 C812,92 802,30 742,30 C680,30 672,72 624,72 C576,72 566,22 504,22 C440,22 430,86 382,86 C334,86 326,32 268,32 C210,32 198,64 152,64 C108,64 96,26 42,26 L0,26 Z"
          fill={topColor}
        />
        <path
          d="M0,26 L42,26 C96,26 108,64 152,64 C198,64 210,32 268,32 C326,32 334,86 382,86 C430,86 440,22 504,22 C566,22 576,72 624,72 C672,72 680,30 742,30 C802,30 812,92 858,92 C904,92 912,24 980,24 C1042,24 1050,68 1096,68 C1140,68 1152,34 1212,34 C1264,34 1270,82 1310,82 C1350,82 1370,26 1440,26"
          fill="none"
          stroke={rimColor}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
