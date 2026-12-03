"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ban, X, AlertTriangle, Calendar, User, Wrench } from "lucide-react";
import { ResolvedBooking } from "@/data/booking-data";

interface CancelBookingDialogProps {
  booking: ResolvedBooking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmCancel: (bookingId: string) => void;
}

export default function CancelBookingDialog({
  booking,
  isOpen,
  onClose,
  onConfirmCancel,
}: CancelBookingDialogProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!booking) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dialog Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-border overflow-hidden z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
          >
            {/* Header / Banner */}
            <div className="p-6 border-b border-border bg-white flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-coral/10 text-coral flex items-center justify-center flex-shrink-0">
                  <Ban size={20} />
                </div>
                <div>
                  <h3
                    id="cancel-dialog-title"
                    className="text-base font-bold text-ink"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Cancel this booking?
                  </h3>
                  <p className="text-xs text-slate mt-0.5">
                    Appointment reference: <strong className="font-mono text-ink">{booking.id}</strong>
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-lg transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate leading-relaxed">
                Are you sure you want to cancel the scheduled appointment for{" "}
                <strong className="text-ink font-semibold">{booking.customerName}</strong>?
              </p>

              {/* Booking Summary Box */}
              <div className="p-3.5 rounded-xl border border-border bg-ivory/50 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate flex items-center gap-1.5">
                    <User size={13} className="text-slate-light" /> Customer:
                  </span>
                  <span className="font-semibold text-ink">{booking.customerName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate flex items-center gap-1.5">
                    <Wrench size={13} className="text-slate-light" /> Service:
                  </span>
                  <span className="font-semibold text-ink">{booking.serviceName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate flex items-center gap-1.5">
                    <Calendar size={13} className="text-slate-light" /> Date & Time:
                  </span>
                  <span className="font-semibold text-ink">
                    {booking.date} at {booking.time}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber/10 border border-amber/20 flex items-start gap-2.5 text-xs text-amber-dark">
                <AlertTriangle size={15} className="text-amber flex-shrink-0 mt-0.5" />
                <span>
                  The booking record will be preserved in the system with status marked as{" "}
                  <strong>Cancelled</strong> for compliance and audit history. It will not be
                  permanently deleted.
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 md:p-6 border-t border-border bg-ivory/30 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-slate hover:text-ink hover:bg-white border border-border transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirmCancel(booking.id);
                  onClose();
                }}
                className="px-5 py-2 text-xs font-bold rounded-xl text-white bg-coral hover:bg-red-600 shadow-sm transition-all"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Yes, Cancel Booking
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
