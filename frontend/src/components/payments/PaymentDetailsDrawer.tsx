"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Edit3, Hash, User, Wrench, CreditCard, Calendar, FileText } from "lucide-react";
import {
  PAYMENT_STATUSES,
  formatPKR,
  type PaymentRecord,
  type PaymentStatus,
} from "@/data/payment-review-data";

interface PaymentDetailsDrawerProps {
  payment: PaymentRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (payment: PaymentRecord) => void;
  onStatusChange: (paymentId: number, status: PaymentStatus) => void;
}

export default function PaymentDetailsDrawer({
  payment,
  isOpen,
  onClose,
  onEdit,
  onStatusChange,
}: PaymentDetailsDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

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

  if (!payment) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.26 }}
            className="relative w-full max-w-lg bg-surface shadow-modal h-full flex flex-col z-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Payment Details"
          >
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50">
              <span
                className="text-slate text-xs font-semibold uppercase tracking-wider tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Payment PAY-{payment.payment_id}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 p-6 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate">Amount</p>
                  <h3
                    className="text-ink text-2xl font-bold tabular-nums mt-0.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {formatPKR(payment.amount)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onEdit(payment)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-lavender/50 text-indigo text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <Edit3 size={13} />
                  Edit
                </button>
              </div>

              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-2.5 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Update Payment Status
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PAYMENT_STATUSES.map((s) => {
                    const active = payment.payment_status === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          if (!active) onStatusChange(payment.payment_id, s);
                        }}
                        className={`py-2 px-2.5 rounded-[var(--radius-md)] border text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-indigo-bg border-indigo/40 text-indigo"
                            : "bg-ivory border-border text-slate hover:text-ink"
                        }`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 bg-ivory/60 rounded-[var(--radius-lg)] p-4 border border-border">
                <div className="flex items-center gap-3 text-sm">
                  <Hash size={16} className="text-slate" />
                  <div>
                    <p className="text-[11px] text-slate-light">Booking ID</p>
                    <p className="text-ink font-semibold tabular-nums">
                      BK-{payment.booking_id}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <User size={16} className="text-slate" />
                  <div>
                    <p className="text-[11px] text-slate-light">Customer</p>
                    <p className="text-ink font-medium">{payment.customer_name || "N/A"}</p>
                  </div>
                </div>
                {payment.service_name && (
                  <div className="flex items-center gap-3 text-sm">
                    <Wrench size={16} className="text-slate" />
                    <div>
                      <p className="text-[11px] text-slate-light">Service</p>
                      <p className="text-ink font-medium">{payment.service_name}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <CreditCard size={16} className="text-slate" />
                  <div>
                    <p className="text-[11px] text-slate-light">Payment Method</p>
                    <p className="text-ink font-medium">{payment.payment_method}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-slate" />
                  <div>
                    <p className="text-[11px] text-slate-light">Payment Date</p>
                    <p className="text-ink font-medium tabular-nums">
                      {payment.payment_date
                        ? new Date(payment.payment_date).toLocaleDateString()
                        : "Not yet paid"}
                    </p>
                  </div>
                </div>
                {payment.transaction_reference && (
                  <div className="flex items-center gap-3 text-sm">
                    <FileText size={16} className="text-slate" />
                    <div>
                      <p className="text-[11px] text-slate-light">Transaction Reference</p>
                      <p className="text-ink font-medium tabular-nums">
                        {payment.transaction_reference}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-border bg-ivory/50 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
