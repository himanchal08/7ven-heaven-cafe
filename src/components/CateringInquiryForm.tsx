"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";

const OCCASIONS = [
  "Birthday",
  "Wedding & Engagement",
  "College Fest",
  "Office Party",
  "House Gathering",
] as const;

const GUEST_COUNTS = ["15–30", "30–60", "60–120", "120+"] as const;

export function CateringInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState<string>("Birthday");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState<string>("30–60");
  const [venueArea, setVenueArea] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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

    setSubmitted(true);
    window.open(
      siteConfig.contact.whatsappPrefill(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="editorial-card p-6 sm:p-8 md:p-10 text-[#241410]">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-sm font-bold mb-1.5">
              Your name (required)
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="w-full rounded-xl border border-[#241410]/25 bg-[#FBF5EB] px-4 py-3 text-sm font-medium placeholder:text-[#6B5852]/70 focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
            />
          </label>

          <label className="block">
            <span className="block text-sm font-bold mb-1.5">
              WhatsApp / Phone number (required)
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98390 00000"
              className="w-full rounded-xl border border-[#241410]/25 bg-[#FBF5EB] px-4 py-3 text-sm font-medium placeholder:text-[#6B5852]/70 focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-sm font-bold mb-1.5">Occasion</span>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full rounded-xl border border-[#241410]/25 bg-[#FBF5EB] px-4 py-3 text-sm font-semibold text-[#241410] focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
            >
              {OCCASIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-sm font-bold mb-1.5">
              Event date (required)
            </span>
            <input
              type="text"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              placeholder="dd/mm/yyyy"
              className="w-full rounded-xl border border-[#241410]/25 bg-[#FBF5EB] px-4 py-3 font-mono-label text-sm font-medium placeholder:text-[#6B5852]/70 focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
            />
          </label>
        </div>

        {/* Estimated guest count pills */}
        <div>
          <span className="block text-center sm:text-left text-sm font-bold mb-2">
            Estimated guest count
          </span>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
            {GUEST_COUNTS.map((count) => {
              const active = guestCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => setGuestCount(count)}
                  className={`rounded-full border px-4 py-2 font-mono-label text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#6E1F35] border-[#6E1F35] text-[#FBF5EB] shadow-md shadow-[#6E1F35]/20"
                      : "bg-[#FBF5EB] border-[#241410]/20 text-[#241410] hover:border-[#6E1F35] hover:text-[#6E1F35]"
                  }`}
                >
                  {count}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block">
          <span className="block text-sm font-bold mb-1.5">
            Venue area in Jhansi
          </span>
          <input
            type="text"
            value={venueArea}
            onChange={(e) => setVenueArea(e.target.value)}
            placeholder="e.g. Civil Lines, Sipri Bazar, Sadar Bazar, Elite Chauraha"
            className="w-full rounded-xl border border-[#241410]/25 bg-[#FBF5EB] px-4 py-3 text-sm font-medium placeholder:text-[#6B5852]/70 focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
          />
        </label>

        <label className="block">
          <span className="block text-sm font-bold mb-1.5">
            What would you like on the table?
          </span>
          <textarea
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="2 kg Red Velvet cake, 40 brownie boxes, grilled sandwich platters, or return treat boxes..."
            className="w-full resize-none rounded-xl border border-[#241410]/25 bg-[#FBF5EB] p-4 text-sm font-medium placeholder:text-[#6B5852]/70 focus:border-[#6E1F35] focus:bg-white focus:outline-none transition-colors"
          />
        </label>

        <div className="space-y-3 pt-1">
          <button
            type="submit"
            className="brutal-btn w-full bg-[#6E1F35] text-[#FBF5EB] hover:bg-[#4C1324] py-4 px-6 text-base"
          >
            Send catering inquiry →
          </button>

          {submitted && (
            <p className="rounded-xl bg-[#B5D38E]/30 border border-[#241410]/20 px-4 py-3 text-xs font-bold">
              WhatsApp chat opened with your event inquiry! We&apos;ll reply
              shortly with menu options and per-box pricing.
            </p>
          )}

          <p className="text-center sm:text-left text-xs text-[#6B5852]">
            Prefer talking it through? Call or WhatsApp{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="font-bold text-[#6E1F35] underline underline-offset-2"
            >
              {siteConfig.contact.phoneInternational}
            </a>{" "}
            between 10:00 AM and 12:00 AM.
          </p>
        </div>
      </form>
    </div>
  );
}
