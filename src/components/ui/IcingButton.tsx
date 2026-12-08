"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useMagnetic } from "@/lib/motion/useMagnetic";
import { playPop } from "@/lib/motion/sound";

type Variant = "cherry" | "ghost-dark" | "ghost-light";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  onClick?: () => void;
}

type ButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit";
  target?: undefined;
  rel?: undefined;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  type?: undefined;
};

const VARIANT_CLASSES: Record<Variant, string> = {
  cherry: "icing-btn icing-btn-cherry",
  "ghost-dark": "icing-btn icing-btn-ghost-dark",
  "ghost-light": "icing-btn icing-btn-ghost-light",
};

/**
 * Magnetic icing-fill CTA button (cherry = 1 per viewport max).
 */
export function IcingButton(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = "cherry",
    className = "",
    magnetic = true,
    onClick,
  } = props;

  const btnRef = useRef<HTMLElement>(null);
  useMagnetic(btnRef, magnetic ? 0.22 : 0);

  const classes = `${VARIANT_CLASSES[variant]} ${className}`;

  const handleClick = () => {
    playPop();
    onClick?.();
  };

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          ref={btnRef as React.RefObject<HTMLAnchorElement>}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        onClick={handleClick}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      onClick={handleClick}
      className={classes}
    >
      {children}
    </button>
  );
}
