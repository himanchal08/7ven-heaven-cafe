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
              className={`group inline-flex items-center gap-2.5 font-data text-lg leading-none tracking-[0.06em] transition-colors ${
                isActive
                  ? "text-night"
                  : "text-[var(--muted-on-light)] hover:text-night"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-colors shrink-0 ${
                  isActive
                    ? "bg-[var(--cherry)]"
                    : "bg-night/30 group-hover:bg-night"
                }`}
              />
              <span className="text-[var(--cherry)]">{item.num}</span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="hidden lg:block border-t border-night/14 pt-5 space-y-1.5 text-caption">
        <p className="font-data text-base leading-none tracking-[0.08em] text-[var(--muted-on-light)]">
          NEED CLARITY?
        </p>
        <p className="text-sm text-[var(--muted-on-light)] leading-relaxed">
          Call or WhatsApp{" "}
          <a
            href={siteConfig.contact.phoneHref}
            className="link-icing text-night"
          >
            {siteConfig.contact.phoneInternational}
          </a>
          .
        </p>
      </div>
    </aside>
  );
}
