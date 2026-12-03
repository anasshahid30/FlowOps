"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  type PaymentRecord,
  type PaymentFormData,
  type PaymentMethod,
  type PaymentStatus,
  type BookingSummaryOption,
} from "@/data/payment-review-data";

interface PaymentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: PaymentRecord | null;
  bookings: BookingSummaryOption[];
  onSave: (data: PaymentFormData) => Promise<{ success: boolean; error?: string }>;
}

export default function PaymentFormModal({
  isOpen,
  onClose,
  initialData,
  bookings,
  onSave,
}: PaymentFormModalProps) {
  const isEditing = !!initialData;
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<PaymentFormData>({
    booking_id: "",
    amount: "",
    payment_method: "Cash",
    payment_status: "Paid",
    transaction_reference: "",
    payment_date: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setFormData({
          booking_id: initialData.booking_id,
          amount: String(initialData.amount),
          payment_method: initialData.payment_method,
          payment_status: initialData.payment_status,
          transaction_reference: initialData.transaction_reference || "",
          payment_date: initialData.payment_date
            ? initialData.payment_date.split("T")[0]
            : "",
        });
      } else {
        const firstBooking = bookings[0];
        setFormData({
          booking_id: firstBooking?.booking_id ?? "",
          amount: firstBooking ? String(firstBooking.total_amount) : "",
          payment_method: "Cash",
          payment_status: "Paid",
          transaction_reference: "",
          payment_date: new Date().toISOString().split("T")[0],
        });
      }
      setError(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [initialData, isOpen, bookings]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    },
    [onClose, isSubmitting]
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.booking_id) {
      setError("Please select a valid booking.");
      return;
    }
    const amt = parseFloat(formData.amount);
    if (Number.isNaN(amt) || amt <= 0) {
      setError("Payment amount must be greater than 0.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await onSave(formData);
      if (!result.success && result.error) {
        setError(result.error);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={() => !isSubmitting && onClose()}
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            className="relative w-full max-w-lg bg-surface rounded-[var(--radius-xl)] shadow-modal border border-border z-10 overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
          >
            <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-ivory/50">
              <div>
                <h3
                  id="payment-modal-title"
                  className="text-ink text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {isEditing ? `Edit Payment PAY-${initialData?.payment_id}` : "Record Payment"}
                </h3>
                <p className="text-slate text-xs mt-0.5">
                  {isEditing
                    ? "Update payment details in MySQL"
                    : "Record a payment against an existing booking"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-[var(--radius-md)] bg-coral-bg border border-coral/30 text-coral text-xs font-medium">
                  {error}
                </div>
              )}

              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Booking <span className="text-coral">*</span>
                </label>
                <select
                  disabled={isEditing}
                  value={formData.booking_id}
                  onChange={(e) => {
                    const id = e.target.value ? Number(e.target.value) : "";
                    const bk = bookings.find((b) => b.booking_id === id);
                    setFormData({
                      ...formData,
                      booking_id: id,
                      amount: bk ? String(bk.total_amount) : formData.amount,
                    });
                  }}
                  className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none disabled:opacity-60"
                >
                  <option value="">Select booking</option>
                  {bookings.map((b) => (
                    <option key={b.booking_id} value={b.booking_id}>
                      BK-{b.booking_id} — {b.customer_name} ({b.service_name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Amount (PKR) <span className="text-coral">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Payment Method
                  </label>
                  <select
                    value={formData.payment_method}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        payment_method: e.target.value as PaymentMethod,
                      })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none"
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Payment Status
                  </label>
                  <select
                    value={formData.payment_status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        payment_status: e.target.value as PaymentStatus,
                      })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none"
                  >
                    {PAYMENT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Payment Date
                  </label>
                  <input
                    type="date"
                    value={formData.payment_date}
                    onChange={(e) =>
                      setFormData({ ...formData, payment_date: e.target.value })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Transaction Reference{" "}
                  <span className="text-slate-light font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. TXN-PKR-1042"
                  value={formData.transaction_reference}
                  onChange={(e) =>
                    setFormData({ ...formData, transaction_reference: e.target.value })
                  }
                  className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none"
                />
              </div>
            </form>

            <div className="px-6 py-4 border-t border-border bg-ivory/50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo hover:bg-indigo-hover disabled:opacity-60 rounded-[var(--radius-md)] shadow-sm cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Record Payment"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
