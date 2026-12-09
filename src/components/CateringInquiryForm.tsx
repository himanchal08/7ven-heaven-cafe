"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Flame } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { IcingButton } from "@/components/ui/IcingButton";
import { playCandleWhoosh, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";

const OCCASIONS = [
  "Birthday",
  "Wedding & Sangeet",
  "College Fest",
  "Office Party",
  "House Gathering",
] as const;

const GUEST_COUNTS = ["15-30", "30-60", "60-120", "120+"] as const;

export function CateringInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState<string>("Birthday");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState<string>("30-60");
  const [venueArea, setVenueArea] = useState("");
  const [details, setDetails] = useState("");
  const [openingWa, setOpeningWa] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onSelectCatering = (e: Event) => {
      const detail = (
        e as CustomEvent<{ occasion?: string; guests?: string }>
      ).detail;
      if (detail?.occasion) setOccasion(detail.occasion);
      if (detail?.guests) setGuestCount(detail.guests);
      showToast(`Selected ${detail?.occasion ?? "spread"} for event desk`);
    };

    window.addEventListener("7h:select-catering", onSelectCatering);
    return () =>
      window.removeEventListener("7h:select-catering", onSelectCatering);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playCandleWhoosh();
    setOpeningWa(true);
    setSubmitted(true);
    showToast("Candle lit! Opening WhatsApp event desk 🕯️");

    const message = [
      `Hi 7ven Heaven Cafe! I'd like a catering / bulk dessert quote in Jhansi:`,
      `• Name: ${name}`,
      `• WhatsApp / Phone: ${phone}`,
      `• Occasion: ${occasion}`,
      `• Event Date: ${eventDate}`,
      `• Estimated Guests: ${guestCount}`,
      venueArea ? `• Venue Area: ${venueArea}` : null,
      details ? `• Table Requirements: ${details}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = siteConfig.contact.whatsappPrefill(message);
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setOpeningWa(false);
    }, 450);
  };

  const inputUnderline =
    "w-full border-b border-[#150D18]/30 bg-transparent px-0 py-3 text-sm sm:text-base font-medium text-[#150D18] placeholder:text-[#150D18]/40 focus:border-[var(--cherry)] focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-[#150D18]/18 pt-8 sm:pt-10 space-y-8 text-[#150D18]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            01 · Your Name (required)
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className={inputUnderline}
          />
        </label>

        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            02 · WhatsApp Number +91 (required)
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 12345 67898"
            className={inputUnderline}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            03 · Occasion
          </span>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className={`${inputUnderline} cursor-pointer`}
          >
            {OCCASIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#F6EAD7] text-[#150D18]">
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            04 · Event Date (required)
          </span>
          <input
            type="text"
            required
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            placeholder="dd/mm/yyyy"
            className={`${inputUnderline} font-data text-xl`}
          />
        </label>
      </div>

      <div className="space-y-3">
        <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
          05 · Estimated Guest Count
        </span>
        <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
          {GUEST_COUNTS.map((count) => {
            const active = guestCount === count;
            return (
              <button
                key={count}
                type="button"
                onClick={() => {
                  playPop();
                  setGuestCount(count);
                }}
                className={`rounded-full border px-5 py-2 font-data text-xl leading-none tracking-[0.06em] transition-all cursor-pointer ${
                  active
                    ? "border-[#150D18] bg-[#150D18] text-[var(--halo)]"
                    : "border-[#150D18]/25 bg-transparent text-[#150D18] hover:border-[#150D18]"
                }`}
              >
                {count}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            06 · Jhansi Venue Area
          </span>
          <input
            type="text"
            value={venueArea}
            onChange={(e) => setVenueArea(e.target.value)}
            placeholder="Civil Lines, Sipri Bazar, Sadar Bazar, Elite Chauraha"
            className={inputUnderline}
          />
        </label>

        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-[#150D18]/70 uppercase">
            07 · Notes &amp; Table Requirements
          </span>
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="2 kg Red Velvet cake, 40 brownie boxes, grilled sandwich platters, or return treat boxes..."
            className={`${inputUnderline} resize-none`}
          />
        </label>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-5">
        <IcingButton
          type="submit"
          variant="cherry"
          className="w-full sm:w-auto px-8 py-4 text-sm sm:text-base"
        >
          {openingWa ? (
            <>
              <Flame className="w-4 h-4 candle-flicker" />
              <span>Opening WhatsApp… ✓</span>
            </>
          ) : submitted ? (
            <>
              <Flame className="w-4 h-4" />
              <span>Sent to Event Desk · Open again</span>
            </>
          ) : (
            <>
              <span>Send catering inquiry</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </>
          )}
        </IcingButton>

        <p className="text-center sm:text-right text-caption max-w-xs">
          Prefer talking it through? Call{" "}
          <a
            href={siteConfig.contact.phoneHref}
            className="link-icing text-[#150D18]"
          >
            {siteConfig.contact.phoneInternational}
          </a>{" "}
          (10:00 AM - 12:00 AM).
        </p>
      </div>
    </form>
  );
}
