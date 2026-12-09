"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Flame } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { IcingButton } from "@/components/ui/IcingButton";
import { playCandleWhoosh, playPop } from "@/lib/motion/sound";
import { showToast } from "@/lib/motion/floorStore";
import {
  formatIsoDateShort,
  getIstNow,
  isPastIstDate,
  validateIndianPhone,
} from "@/lib/formValidation";

const SPREAD_OPTIONS = [
  "House Party Box (₹2,499)",
  "Birthday Spread (₹5,499)",
  "Weddings & Gifting (CUSTOM)",
  "Custom Spread",
] as const;

const OCCASIONS = [
  "Birthday",
  "Wedding & Sangeet",
  "College Fest",
  "Office Party",
  "House Gathering",
] as const;

const GUEST_COUNTS = ["15-30", "30-60", "60-120", "120+"] as const;

export function CateringInquiryForm() {
  const [selectedSpread, setSelectedSpread] = useState<string>("Custom Spread");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState<string>("Birthday");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState<string>("30-60");
  const [venueArea, setVenueArea] = useState("");
  const [details, setDetails] = useState("");
  const [openingWa, setOpeningWa] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [dateError, setDateError] = useState("");

  useEffect(() => {
    setMinDate(getIstNow().todayIso);
  }, []);

  useEffect(() => {
    const onSelectCatering = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          spread?: string;
          occasion?: string;
          guests?: string;
        }>
      ).detail;
      if (detail?.spread) setSelectedSpread(detail.spread);
      if (detail?.occasion) setOccasion(detail.occasion);
      if (detail?.guests) setGuestCount(detail.guests);
      showToast(
        `Selected ${detail?.spread ?? detail?.occasion ?? "spread"} for event desk`
      );
    };

    window.addEventListener("7h:select-catering", onSelectCatering);
    return () =>
      window.removeEventListener("7h:select-catering", onSelectCatering);
  }, []);

  const phoneCheck = validateIndianPhone(phone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);

    if (!phoneCheck.valid) {
      showToast(phoneCheck.error);
      return;
    }

    const { todayIso } = getIstNow();
    if (!eventDate || isPastIstDate(eventDate, todayIso)) {
      const msg = "Please pick today or an upcoming event date.";
      setDateError(msg);
      showToast(msg);
      return;
    }

    setDateError("");
    playCandleWhoosh();
    setOpeningWa(true);
    setSubmitted(true);
    showToast("Candle lit! Opening WhatsApp event desk 🕯️");

    const message = [
      `Hi 7ven Heaven Cafe! I'd like a catering / bulk dessert quote in Jhansi:`,
      `• Spread: ${selectedSpread}`,
      `• Name: ${name}`,
      `• WhatsApp / Phone: ${phoneCheck.formatted}`,
      `• Occasion: ${occasion}`,
      `• Event Date: ${formatIsoDateShort(eventDate)}`,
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
    "w-full border-b border-night/30 bg-transparent px-0 py-3 text-sm sm:text-base font-medium text-night placeholder:text-night/40 focus:border-[var(--cherry)] focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="pt-4 sm:pt-6 space-y-8 text-night"
    >
      <div className="space-y-3">
        <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
          00 · Selected Spread
        </span>
        <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
          {SPREAD_OPTIONS.map((option) => {
            const active = selectedSpread === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  playPop();
                  setSelectedSpread(option);
                }}
                className={`rounded-full px-4 py-2 font-data text-base sm:text-lg leading-none tracking-[0.05em] transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--cherry)] text-[var(--buttercream)] shadow-[0_3px_0_var(--cherry-deep)]"
                    : "bg-night/[0.06] text-night hover:bg-night/[0.11]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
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
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
            02 · WhatsApp Number +91 (required)
          </span>
          <input
            type="tel"
            inputMode="tel"
            maxLength={16}
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => setPhoneTouched(true)}
            aria-invalid={phoneTouched && !phoneCheck.valid}
            placeholder="+91 98765 43210"
            className={inputUnderline}
          />
          {phoneTouched && !phoneCheck.valid ? (
            <span className="mt-1.5 block text-xs font-semibold text-[var(--cherry)]">
              {phoneCheck.error}
            </span>
          ) : phoneCheck.valid ? (
            <span className="mt-1.5 block font-data text-sm leading-none text-emerald-700">
              ✓ {phoneCheck.formatted}
            </span>
          ) : null}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
            03 · Occasion
          </span>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className={`${inputUnderline} cursor-pointer`}
          >
            {OCCASIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-buttercream text-night">
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
            04 · Event Date (required)
          </span>
          <input
            type="date"
            required
            min={minDate || undefined}
            value={eventDate}
            onChange={(e) => {
              const val = e.target.value;
              setEventDate(val);
              const { todayIso } = getIstNow();
              setDateError(
                val && isPastIstDate(val, todayIso)
                  ? "Event date cannot be in the past."
                  : ""
              );
            }}
            aria-invalid={Boolean(dateError)}
            className={`${inputUnderline} font-data text-xl text-[var(--night)] [color-scheme:light] cursor-pointer`}
          />
          {dateError && (
            <span className="mt-1.5 block text-xs font-semibold text-[var(--cherry)]">
              {dateError}
            </span>
          )}
        </label>
      </div>

      <div className="space-y-3">
        <span className="block text-center sm:text-left font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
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
                className={`rounded-full px-5 py-2 font-data text-xl leading-none tracking-[0.06em] transition-all cursor-pointer ${
                  active
                    ? "bg-night text-[var(--halo)]"
                    : "bg-night/[0.06] text-night hover:bg-night/[0.11]"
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
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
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
          <span className="block font-data text-lg leading-none tracking-[0.06em] text-night/70 uppercase">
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
            className="link-icing text-night"
          >
            {siteConfig.contact.phoneInternational}
          </a>{" "}
          (10:00 AM - 12:00 AM).
        </p>
      </div>
    </form>
  );
}
