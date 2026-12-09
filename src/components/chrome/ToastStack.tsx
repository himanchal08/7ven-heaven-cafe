"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useToasts } from "@/lib/motion/floorStore";

export function ToastStack() {
  const toasts = useToasts();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 left-5 z-[110] flex flex-col gap-2 max-w-[calc(100vw-2.5rem)]"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-lg border border-[var(--halo)]/45 bg-[var(--night-deep)]/95 px-4 py-2.5 font-data text-lg leading-snug text-[var(--buttercream)] shadow-xl backdrop-blur-md"
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
