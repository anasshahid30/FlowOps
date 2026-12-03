"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit3,
  CalendarX2,
} from "lucide-react";
import type { Customer } from "@/data/customer-data";
import { getCustomerRelatedBookings } from "@/data/customer-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface CustomerDetailsDrawerProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function CustomerDetailsDrawer({
  customer,
  isOpen,
  onClose,
  onEdit,
}: CustomerDetailsDrawerProps) {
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

  const relatedBookings = getCustomerRelatedBookings(customer.name);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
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

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-lg bg-surface shadow-modal h-full flex flex-col z-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Customer Profile Details"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50">
              <span
                className="text-slate text-xs font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Customer Profile
              </span>
              <button
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Profile Overview */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-full bg-indigo-bg text-indigo flex items-center justify-center font-bold text-lg flex-shrink-0"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {getInitials(customer.name)}
                  </div>
                  <div>
                    <h3
                      className="text-ink text-xl font-bold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {customer.name}
                    </h3>
                    <p className="text-slate-light text-xs mt-0.5 tabular-nums">
                      {customer.id}
                    </p>
                    <div className="mt-2">
                      <StatusBadge status={customer.status} />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onEdit(customer)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-lavender/50 text-indigo hover:text-indigo-hover text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <Edit3 size={13} />
                  Edit
                </button>
              </div>
            </div>

            {/* Content Details */}
            <div className="flex-1 p-6 space-y-6">
              {/* Contact Information */}
              <div>
                <h4
                  className="text-ink text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Contact Information
                </h4>
                <div className="space-y-3 bg-ivory/60 rounded-[var(--radius-lg)] p-4 border border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Email</p>
                      <a
                        href={`mailto:${customer.email}`}
                        className="text-ink font-medium hover:text-indigo transition-colors"
                      >
                        {customer.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Phone</p>
                      <p className="text-ink font-medium tabular-nums">{customer.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Address</p>
                      <p className="text-ink font-medium">
                        {customer.address}, {customer.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Customer Since</p>
                      <p className="text-ink font-medium tabular-nums">
                        {formatDate(customer.customerSince)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Operations Summary */}
              <div>
                <h4
                  className="text-ink text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Operational Summary
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-ivory/60 rounded-[var(--radius-md)] p-3.5 border border-border">
                    <span className="text-[11px] text-slate-light block mb-1">
                      Total Bookings
                    </span>
                    <span
                      className="text-xl font-bold text-ink tabular-nums"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {customer.totalBookings}
                    </span>
                  </div>

                  <div className="bg-ivory/60 rounded-[var(--radius-md)] p-3.5 border border-border">
                    <span className="text-[11px] text-slate-light block mb-1">
                      Account Status
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        customer.status === "Active" ? "text-emerald" : "text-slate"
                      }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {customer.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Recent Bookings Preview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4
                    className="text-ink text-xs font-bold uppercase tracking-wider text-slate-light"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Recent Bookings Preview
                  </h4>
                  {relatedBookings.length > 0 && (
                    <span className="text-[11px] text-slate font-medium">
                      {relatedBookings.length} found
                    </span>
                  )}
                </div>

                {relatedBookings.length === 0 ? (
                  <div className="p-6 rounded-[var(--radius-md)] bg-ivory/40 border border-border text-center">
                    <CalendarX2 size={24} className="text-slate-light mx-auto mb-2" />
                    <p className="text-slate text-xs font-medium">
                      No service booking history recorded for this customer yet.
                    </p>
                    <p className="text-slate-light text-[11px] mt-0.5">
                      New bookings will appear here once booked via the Bookings module.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {relatedBookings.map((b) => (
                      <div
                        key={b.id}
                        className="p-3.5 rounded-[var(--radius-md)] bg-ivory/60 border border-border flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-ink font-semibold text-xs tabular-nums"
                              style={{ fontFamily: "var(--font-heading)" }}
                            >
                              {b.id}
                            </span>
                            <span className="text-slate text-[11px]">•</span>
                            <span className="text-slate text-xs truncate font-medium">
                              {b.service}
                            </span>
                          </div>
                          <p className="text-slate-light text-[11px] mt-0.5 tabular-nums">
                            {formatDate(b.scheduledDate)} — {b.amount}
                          </p>
                        </div>
                        <StatusBadge status={b.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border bg-ivory/50 flex items-center justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] transition-colors border border-border"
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
