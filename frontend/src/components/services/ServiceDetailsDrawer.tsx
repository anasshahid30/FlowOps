"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Wind,
  Droplets,
  Zap,
  Sparkles,
  Tv,
  Banknote,
  Clock,
  Calendar,
  Edit3,
  CalendarX2,
} from "lucide-react";
import type { Service, ServiceCategory } from "@/data/service-data";
import { getServiceRelatedBookings } from "@/data/service-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface ServiceDetailsDrawerProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (service: Service) => void;
}

const categoryIcons: Record<ServiceCategory, React.ElementType> = {
  "Air Conditioning": Wind,
  "Plumbing": Droplets,
  "Electrical": Zap,
  "Cleaning": Sparkles,
  "Appliance Repair": Tv,
};

function formatDuration(mins: number): string {
  if (mins >= 60) {
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hours} hr ${rem} min` : `${hours} hr${hours > 1 ? "s" : ""}`;
  }
  return `${mins} minutes`;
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

export default function ServiceDetailsDrawer({
  service,
  isOpen,
  onClose,
  onEdit,
}: ServiceDetailsDrawerProps) {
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

  if (!service) return null;

  const CategoryIcon = categoryIcons[service.category] || Wind;
  const relatedBookings = getServiceRelatedBookings(service.name);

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
            aria-label="Service Details"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50">
              <span
                className="text-slate text-xs font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Service Specification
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
                    className="w-13 h-13 rounded-[var(--radius-lg)] bg-indigo-bg text-indigo flex items-center justify-center flex-shrink-0"
                  >
                    <CategoryIcon size={24} />
                  </div>
                  <div>
                    <span
                      className="text-[11px] font-semibold text-slate-light block uppercase tracking-wider mb-0.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.category}
                    </span>
                    <h3
                      className="text-ink text-xl font-bold leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.name}
                    </h3>
                    <p className="text-slate-light text-xs mt-0.5 tabular-nums">
                      {service.id}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <StatusBadge status={service.status} />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onEdit(service)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-lavender/50 text-indigo hover:text-indigo-hover text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors flex-shrink-0"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <Edit3 size={13} />
                  Edit
                </button>
              </div>
            </div>

            {/* Content Details */}
            <div className="flex-1 p-6 space-y-6">
              {/* Description */}
              <div>
                <h4
                  className="text-ink text-xs font-bold uppercase tracking-wider mb-2 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Service Description
                </h4>
                <div className="bg-ivory/60 rounded-[var(--radius-md)] p-4 border border-border">
                  <p className="text-ink text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Pricing & Duration Specifications */}
              <div>
                <h4
                  className="text-ink text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Commercial & Operational Parameters
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-ivory/60 rounded-[var(--radius-md)] p-3.5 border border-border">
                    <div className="flex items-center gap-2 text-slate-light mb-1">
                      <Banknote size={15} />
                      <span className="text-[11px] font-medium">Starting Price</span>
                    </div>
                    <span
                      className="text-lg font-bold text-ink tabular-nums block"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      PKR {service.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-ivory/60 rounded-[var(--radius-md)] p-3.5 border border-border">
                    <div className="flex items-center gap-2 text-slate-light mb-1">
                      <Clock size={15} />
                      <span className="text-[11px] font-medium">Estimated Duration</span>
                    </div>
                    <span
                      className="text-sm font-semibold text-ink tabular-nums block"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {formatDuration(service.durationMinutes)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 bg-ivory/60 rounded-[var(--radius-md)] p-3.5 border border-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate">
                    <Calendar size={14} className="text-slate-light" />
                    <span>Added to Catalog</span>
                  </div>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatDate(service.createdAt)}
                  </span>
                </div>
              </div>

              {/* Service Booking History / Statistics */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4
                    className="text-ink text-xs font-bold uppercase tracking-wider text-slate-light"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Linked Booking Records
                  </h4>
                  {relatedBookings.length > 0 && (
                    <span className="text-[11px] text-slate font-medium">
                      {relatedBookings.length} booking{relatedBookings.length !== 1 ? "s" : ""}
                    </span>
                  )}
                </div>

                {relatedBookings.length === 0 ? (
                  <div className="p-6 rounded-[var(--radius-md)] bg-ivory/40 border border-border text-center">
                    <CalendarX2 size={24} className="text-slate-light mx-auto mb-2" />
                    <p className="text-slate text-xs font-medium">
                      No active bookings recorded for this service yet.
                    </p>
                    <p className="text-slate-light text-[11px] mt-0.5">
                      Customer bookings for this service will populate automatically once booked.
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
                            <span className="text-ink text-xs truncate font-medium">
                              {b.customer}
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
