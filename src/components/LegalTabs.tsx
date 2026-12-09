"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { scrollToTarget } from "@/lib/motion/MotionProvider";
import { playPop } from "@/lib/motion/sound";

const SECTIONS = [
  { id: "privacy", num: "01", label: "PRIVACY POLICY" },
  { id: "terms", num: "02", label: "EXACT WEIGHT & REFUNDS" },
  { id: "allergens", num: "03", label: "ALLERGENS & FSSAI" },
] as const;

export function LegalTabs() {
  const [active, setActive] = useState<string>("privacy");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -55% 0px",
        threshold: 0.05,
      }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    playPop();
    setActive(id);
    scrollToTarget(`#${id}`, -96);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <aside
      aria-label="Policy sections"
      className="lg:sticky lg:top-[104px] space-y-6"
    >
      <nav className="flex flex-row lg:flex-col items-center lg:items-start justify-center lg:justify-start flex-wrap gap-x-5 gap-y-2.5 lg:gap-y-4">
        {SECTIONS.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleJump(e, item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`group inline-flex items-center gap-2.5 font-data text-[11px] tracking-[0.14em] transition-colors ${
                isActive
                  ? "text-[#150D18] font-semibold"
                  : "text-[#6B5852] hover:text-[#150D18]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-colors shrink-0 ${
                  isActive
                    ? "bg-[var(--cherry)]"
                    : "bg-[#150D18]/30 group-hover:bg-[#150D18]"
                }`}
              />
              <span className="text-[#6B5852]">{item.num}</span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="hidden lg:block border-t border-[#150D18]/14 pt-5 space-y-1.5 font-data text-[10px] leading-relaxed tracking-[0.1em] text-[#6B5852]">
        <p>NEED CLARITY?</p>
        <p>
          CALL OR WHATSAPP{" "}
          <a
            href={siteConfig.contact.phoneHref}
            className="text-[#150D18] underline underline-offset-4 hover:text-[var(--cherry)] transition-colors"
          >
            {siteConfig.contact.phoneInternational}
          </a>
          .
        </p>
      </div>
    </aside>
  );
}
