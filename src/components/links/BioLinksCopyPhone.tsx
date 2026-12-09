"use client";

import React from "react";
import { Copy } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { showToast } from "@/lib/motion/floorStore";
import { playPop } from "@/lib/motion/sound";

export function BioLinksCopyPhone() {
  const handleCopy = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneInternational);
      showToast("Copied. Call before midnight 😉");
    } catch {
      showToast(siteConfig.contact.phoneInternational);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="link-copy"
      aria-label={`Copy phone number ${siteConfig.contact.phoneInternational}`}
    >
      <span>{siteConfig.contact.phoneInternational}</span>
      <Copy className="link-copy-icon w-4 h-4 text-[var(--halo)]" />
    </button>
  );
}
