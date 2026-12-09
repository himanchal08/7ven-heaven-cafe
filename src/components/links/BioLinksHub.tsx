"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { assets } from "@/config/assets";
import { siteConfig } from "@/config/siteConfig";
import { BioLinksStatusPill } from "./BioLinksStatusPill";
import { BioLinksCopyPhone } from "./BioLinksCopyPhone";

const WHATSAPP_ORDER_URL = siteConfig.contact.whatsappPrefill(
  "Hi 7ven Heaven Cafe, I'd like to order a cake!"
);

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const secondaryPillClass =
  "flex min-h-[54px] w-full items-center justify-center rounded-full border border-[#F6EAD7]/45 bg-[#150D18] px-6 text-center font-body text-[0.98rem] font-bold tracking-[0.01em] text-[#F6EAD7] transition-[border-color,transform,color,background-color] duration-200 hover:border-[#FFC23D] hover:text-[#FFC23D] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC23D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150D18]";

export function BioLinksHub() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      className="flex flex-1 flex-col justify-between gap-6"
    >
      {/* Top Brand Lockup */}
      <header className="flex flex-col items-center text-center">
        <motion.div
          variants={itemVariants}
          className="relative mb-3 flex items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,194,61,0.34)_0%,rgba(255,194,61,0.08)_48%,transparent_72%)] blur-md"
          />
          <img
            src={assets.brand.markSvg}
            alt="7ven Heaven Cafe golden candle mark"
            className="relative h-[68px] w-auto select-none drop-shadow-[0_4px_14px_rgba(255,194,61,0.28)]"
          />
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-[2.75rem] font-bold leading-[0.9] tracking-[-0.01em] text-[#F6EAD7] [text-shadow:0_2px_0_rgba(255,255,255,0.25),0_6px_0_#261420,0_12px_24px_rgba(0,0,0,0.42)]"
        >
          <span className="block">7VEN</span>
          <span className="block">HEAVEN</span>
        </motion.h1>

        <motion.div variants={itemVariants} className="mt-4">
          <BioLinksStatusPill />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-3 flex flex-col items-center"
        >
          <p className="font-scribble text-[1.35rem] leading-tight text-[#FFC23D] -rotate-1">
            Heaven is one floor down ↓
          </p>
          <svg
            width="28"
            height="34"
            viewBox="0 0 28 34"
            fill="none"
            aria-hidden="true"
            className="mt-1 text-[#FFC23D]"
          >
            <path
              d="M15 2C18 6 19 11 14 14C9.5 16.5 7 11.5 11.5 10C16 8.5 18 17 14 29"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M9.5 24.5L14 30.5L19 25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </header>

      {/* 5 Tactile Full-Width Action Links */}
      <nav aria-label="Quick links" className="flex flex-col gap-3.5">
        <motion.div variants={itemVariants}>
          <a
            href={WHATSAPP_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cherry-icing flex min-h-[54px] w-full items-center justify-center gap-2 px-6 text-center font-display text-[1rem] font-semibold text-[#F6EAD7]"
          >
            <span>Order a Custom Cake on WhatsApp</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Link href="/menu" className={secondaryPillClass}>
            Browse Full Counter Menu
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Link href="/cakes" className={secondaryPillClass}>
            Custom Cake Lookbook
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <a
            href={siteConfig.contact.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryPillClass}
          >
            Order Delivery on Swiggy ↗
          </a>
        </motion.div>

        <motion.div variants={itemVariants}>
          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryPillClass}
          >
            Directions to Civil Lines ↗
          </a>
        </motion.div>
      </nav>

      {/* Bottom Micro-Bar */}
      <motion.footer
        variants={itemVariants}
        className="flex items-center justify-between gap-3 border-t border-[var(--line-dark)] pt-4"
      >
        <BioLinksCopyPhone />
        <Link
          href="/"
          className="link-footer font-data text-[1.25rem] leading-none text-[#F6EAD7]/90 hover:text-[#FFC23D]"
        >
          7venheavencafe.in →
        </Link>
      </motion.footer>
    </motion.div>
  );
}
