"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { LiftDoors } from "@/components/preloader/LiftDoors";
import { PointerTrail } from "@/components/chrome/PointerTrail";
import { ToastStack } from "@/components/chrome/ToastStack";

export function GlobalChrome() {
  const pathname = usePathname();
  const isBioLinks = pathname === "/links";

  return (
    <>
      {!isBioLinks && <LiftDoors />}
      {!isBioLinks && <PointerTrail />}
      <ToastStack />
    </>
  );
}
