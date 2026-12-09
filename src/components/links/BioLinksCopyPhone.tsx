"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { showToast } from "@/lib/motion/floorStore";
import { playPop } from "@/lib/motion/sound";

export function BioLinksCopyPhone() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneInternational);
    } catch {
      // Clipboard may be restricted in some in-app browsers
    }
    setCopied(true);
    showToast("Copied. Call before midnight 😉");
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="link-copy inline-flex items-center gap-2 font-data text-[1.25rem] leading-none"
      aria-label={`Copy phone number ${siteConfig.contact.phoneInternational}`}
    >
      <span>{copied ? "Copied! 😉" : siteConfig.contact.phoneInternational}</span>
      {copied ? (
        <Check className="w-4 h-4 text-[#FFC23D]" aria-hidden="true" />
      ) : (
        <Copy className="link-copy-icon w-4 h-4 text-[#FFC23D]" aria-hidden="true" />
      )}
    </button>
  );
}
