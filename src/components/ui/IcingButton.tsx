"use client";

import React from "react";
import Link from "next/link";
import { playPop } from "@/lib/motion/sound";

type Variant = "cherry" | "ghost-dark" | "ghost-light";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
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
  cherry: "btn-cherry-icing",
  "ghost-dark": "icing-btn icing-btn-ghost-dark",
  "ghost-light": "icing-btn icing-btn-ghost-light",
};

export function IcingButton(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = "cherry",
    className = "",
    onClick,
  } = props;

  const classes = `${VARIANT_CLASSES[variant]} ${className}`;

  const handleClick = () => {
    playPop();
    onClick?.();
  };

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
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
      type={props.type ?? "button"}
      onClick={handleClick}
      className={classes}
    >
      {children}
    </button>
  );
}
