"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X, ShieldAlert } from "lucide-react";
import type { Customer } from "@/data/customer-data";
import { checkCustomerDeletionSafety } from "@/data/customer-data";

interface DeleteCustomerDialogProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmDelete: (customerId: string) => void;
}

export default function DeleteCustomerDialog({
  customer,
  isOpen,
  onClose,
  onConfirmDelete,
}: DeleteCustomerDialogProps) {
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

  if (!customer) return null;

  const safety = checkCustomerDeletionSafety(customer);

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
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dialog Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-md bg-surface rounded-[var(--radius-xl)] shadow-modal border border-border p-6 z-10 overflow-hidden"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-ivory transition-colors"
              aria-label="Close dialog"
            >
              <X size={16} />
            </button>

            {!safety.canDelete ? (
              /* Blocked Deletion State */
              <div>
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-amber-bg text-amber flex items-center justify-center mb-4">
                  <ShieldAlert size={24} />
                </div>

                <h3
                  id="dialog-title"
                  className="text-ink text-lg font-bold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Cannot Delete Customer
                </h3>

                <p className="text-slate text-sm leading-relaxed mb-4">
                  <strong className="text-ink font-semibold">{customer.name}</strong> has
                  active or historical booking records in the system (e.g.{" "}
                  <span className="font-semibold text-ink tabular-nums">{safety.bookingRef}</span>{" "}
                  — {safety.service}).
                </p>

                <div className="bg-ivory rounded-[var(--radius-md)] p-3.5 border border-border text-xs text-slate mb-6">
                  To preserve relational data integrity and financial audits, customer
                  profiles with linked bookings cannot be deleted from the demo database.
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={onClose}
                    className="px-5 py-2 text-xs font-semibold bg-ink text-white rounded-[var(--radius-md)] hover:bg-ink-light transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Understood
                  </button>
                </div>
              </div>
            ) : (
              /* Allowed Deletion State */
              <div>
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-coral-bg text-coral flex items-center justify-center mb-4">
                  <Trash2 size={24} />
                </div>

                <h3
                  id="dialog-title"
                  className="text-ink text-lg font-bold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Delete this customer?
                </h3>

                <p className="text-slate text-sm leading-relaxed mb-2">
                  Are you sure you want to delete{" "}
                  <strong className="text-ink font-semibold">{customer.name}</strong>{" "}
                  (<span className="tabular-nums">{customer.id}</span>)?
                </p>

                <p className="text-slate-light text-xs mb-6">
                  This action will permanently remove the record from your customer directory
                  and local browser demo storage.
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-md)] transition-colors border border-border"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onConfirmDelete(customer.id);
                      onClose();
                    }}
                    className="px-4 py-2 text-xs font-semibold text-white bg-coral hover:bg-coral/90 rounded-[var(--radius-md)] transition-colors shadow-xs"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Delete Customer
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
