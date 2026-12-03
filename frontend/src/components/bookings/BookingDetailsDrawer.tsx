"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Wrench,
  FileText,
  Edit3,
  Ban,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import {
  ResolvedBooking,
  BookingStatus,
  VALID_STATUS_TRANSITIONS,
} from "@/data/booking-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface BookingDetailsDrawerProps {
  booking: ResolvedBooking | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (booking: ResolvedBooking) => void;
  onCancel: (booking: ResolvedBooking) => void;
  onChangeStatus?: (booking: ResolvedBooking, newStatus: BookingStatus) => void;
}

const TIMELINE_STEPS: BookingStatus[] = ["Pending", "Confirmed", "In Progress", "Completed"];

function formatPrettyDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function BookingDetailsDrawer({
  booking,
  isOpen,
  onClose,
  onEdit,
  onCancel,
  onChangeStatus,
}: BookingDetailsDrawerProps) {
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

  const isCancelled = booking.status === "Cancelled";
  const isCompleted = booking.status === "Completed";
  const validTransitions = VALID_STATUS_TRANSITIONS[booking.status] || [];

  // Determine current timeline progress index
  const currentStepIndex = TIMELINE_STEPS.indexOf(booking.status);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl flex flex-col border-l border-border"
          >
            {/* Header */}
            <div className="p-5 md:p-6 border-b border-border flex items-center justify-between bg-white flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lavender flex items-center justify-center text-indigo flex-shrink-0">
                  <Calendar size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-ink text-lg font-bold tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {booking.id}
                    </h2>
                    <StatusBadge status={booking.status} />
                  </div>
                  <p className="text-slate text-xs mt-0.5">
                    Created on {formatPrettyDate(booking.createdAt)}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-slate hover:text-ink hover:bg-ivory rounded-lg transition-colors"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6">
              {/* Status Timeline or Cancellation Banner */}
              {isCancelled ? (
                <div className="p-4 rounded-xl bg-coral/10 border border-coral/20 flex items-start gap-3">
                  <AlertCircle size={20} className="text-coral flex-shrink-0 mt-0.5" />
                  <div>
                    <h4
                      className="text-xs font-bold text-coral uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Booking Cancelled
                    </h4>
                    <p className="text-xs text-slate mt-1 leading-relaxed">
                      This appointment was cancelled. Historical details and audit references
                      remain preserved in the system.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-border bg-ivory/50">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[11px] font-bold text-slate uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Booking Status Timeline
                    </span>
                    <span className="text-xs font-semibold text-indigo">
                      {booking.status}
                    </span>
                  </div>

                  {/* Timeline Bar */}
                  <div className="relative flex items-center justify-between pt-1 pb-1">
                    <div className="absolute left-2 right-2 top-3.5 h-0.5 bg-border -z-0" />
                    {TIMELINE_STEPS.map((step, idx) => {
                      const isPast = idx < currentStepIndex;
                      const isCurrent = idx === currentStepIndex;

                      return (
                        <div
                          key={step}
                          className="flex flex-col items-center relative z-10"
                        >
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                              isPast
                                ? "bg-emerald text-white"
                                : isCurrent
                                ? "bg-indigo text-white ring-4 ring-periwinkle/20"
                                : "bg-white text-slate-light border border-border"
                            }`}
                          >
                            {isPast ? <CheckCircle2 size={13} /> : idx + 1}
                          </div>
                          <span
                            className={`text-[10px] mt-1.5 font-medium ${
                              isCurrent
                                ? "text-indigo font-bold"
                                : isPast
                                ? "text-ink"
                                : "text-slate/60"
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Status Action Quick Bar (if not final) */}
              {!isCancelled && !isCompleted && validTransitions.length > 0 && onChangeStatus && (
                <div className="p-3.5 rounded-xl border border-periwinkle/30 bg-lavender/30 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-ink">
                    Advance appointment:
                  </span>
                  <div className="flex items-center gap-2">
                    {validTransitions
                      .filter((s) => s !== "Cancelled")
                      .map((nextSt) => (
                        <button
                          key={nextSt}
                          onClick={() => onChangeStatus(booking, nextSt)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo text-white hover:bg-indigo-dark shadow-sm transition-all"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          Move to {nextSt} <ArrowRight size={12} />
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Customer Details Card */}
              <div className="p-4 rounded-xl border border-border bg-white shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                  <span
                    className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <User size={14} className="text-indigo" /> Customer Profile
                  </span>
                  <span className="text-[11px] font-mono text-slate bg-ivory px-2 py-0.5 rounded border border-border">
                    {booking.customerId}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-periwinkle/20 text-indigo flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {booking.customerName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-ink">{booking.customerName}</h4>
                    <p className="text-xs text-slate">{booking.customerEmail}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2">
                  <div className="flex items-center gap-2 text-slate">
                    <Phone size={13} className="text-slate-light" />
                    <span>{booking.customerPhone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate">
                    <Mail size={13} className="text-slate-light" />
                    <span className="truncate">{booking.customerEmail}</span>
                  </div>
                </div>
              </div>

              {/* Service & Pricing Card */}
              <div className="p-4 rounded-xl border border-border bg-white shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                  <span
                    className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Wrench size={14} className="text-indigo" /> Service Details
                  </span>
                  <span className="text-[11px] font-mono text-slate bg-ivory px-2 py-0.5 rounded border border-border">
                    {booking.serviceId}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-ink">{booking.serviceName}</h4>
                    <span className="text-sm font-bold text-indigo tabular-nums">
                      PKR {booking.estimatedAmount.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate mt-1 leading-relaxed">
                    {booking.serviceDescription || "Standard service maintenance and inspection."}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs pt-1 border-t border-border/60 text-slate">
                  <span>
                    Category: <strong className="text-ink">{booking.serviceCategory}</strong>
                  </span>
                  <span>
                    Est. Duration:{" "}
                    <strong className="text-ink">{booking.serviceDuration} mins</strong>
                  </span>
                </div>
              </div>

              {/* Schedule & Location */}
              <div className="p-4 rounded-xl border border-border bg-white shadow-sm space-y-3">
                <span
                  className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-border/60 pb-2.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <Clock size={14} className="text-indigo" /> Schedule & Location
                </span>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate block text-[11px]">Appointment Date</span>
                    <span className="text-ink font-semibold mt-0.5 block">
                      {formatPrettyDate(booking.date)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate block text-[11px]">Appointment Time</span>
                    <span className="text-ink font-semibold mt-0.5 block">{booking.time}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/60 text-xs">
                  <span className="text-slate block text-[11px] mb-1">Service Address</span>
                  <div className="flex items-start gap-2 text-ink font-medium">
                    <MapPin size={14} className="text-coral flex-shrink-0 mt-0.5" />
                    <span>{booking.address}</span>
                  </div>
                </div>
              </div>

              {/* Special Instructions (if present) */}
              {booking.specialInstructions && (
                <div className="p-4 rounded-xl border border-border bg-ivory/40 space-y-1.5">
                  <span
                    className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <FileText size={14} className="text-indigo" /> Special Instructions
                  </span>
                  <p className="text-xs text-slate italic leading-relaxed">
                    &ldquo;{booking.specialInstructions}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 md:p-6 border-t border-border bg-white flex items-center justify-between gap-3 flex-shrink-0">
              <div>
                {!isCancelled && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onCancel(booking);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-coral hover:bg-coral/10 border border-coral/30 transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Ban size={14} /> Cancel Booking
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold rounded-xl text-slate hover:text-ink hover:bg-ivory border border-border transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Close
                </button>
                {!isCancelled && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onEdit(booking);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white bg-indigo hover:bg-indigo-dark shadow-sm transition-all"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Edit3 size={14} /> Edit Booking
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
