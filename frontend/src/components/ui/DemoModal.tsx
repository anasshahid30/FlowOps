"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarPlus } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-surface rounded-[var(--radius-xl)] shadow-modal w-full max-w-md p-0 overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="New Booking"
          >
            {/* Gradient header strip */}
            <div className="h-1.5 flowops-gradient" />

            <div className="p-6 md:p-8">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-ivory transition-colors"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              {/* Icon */}
              <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-lavender flex items-center justify-center mb-5">
                <CalendarPlus size={24} className="text-indigo" />
              </div>

              <h2
                className="text-ink text-xl font-semibold mb-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                New Booking
              </h2>

              <p className="text-slate text-sm leading-relaxed mb-6">
                The booking creation form will be available when the{" "}
                <strong className="text-ink font-medium">Bookings module</strong> is
                implemented. This feature is part of the upcoming development
                phase.
              </p>

              {/* Feature preview list */}
              <div className="bg-ivory rounded-[var(--radius-md)] p-4 mb-6">
                <p
                  className="text-ink text-[12.5px] font-semibold mb-2.5 uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Coming features
                </p>
                <ul className="space-y-2">
                  {[
                    "Customer selection & lookup",
                    "Service & time slot booking",
                    "Employee assignment",
                    "Payment tracking",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate">
                      <span className="w-1.5 h-1.5 rounded-full bg-periwinkle flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-ink text-white text-sm font-medium rounded-[var(--radius-md)] hover:bg-ink-light transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
