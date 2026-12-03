"use client";

import React, { useState } from "react";
import {
  Eye,
  Edit3,
  Ban,
  ChevronLeft,
  ChevronRight,
  CalendarX,
  MoreVertical,
  CheckCircle,
  PlayCircle,
} from "lucide-react";
import type { ResolvedBooking, BookingStatus } from "@/data/booking-data";
import { VALID_STATUS_TRANSITIONS } from "@/data/booking-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface BookingTableProps {
  bookings: ResolvedBooking[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onView: (booking: ResolvedBooking) => void;
  onEdit: (booking: ResolvedBooking) => void;
  onStatusChange: (bookingId: string, nextStatus: BookingStatus) => void;
  onCancel: (booking: ResolvedBooking) => void;
  onClearFilters?: () => void;
  isFiltered?: boolean;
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

const avatarColors = [
  "bg-indigo-bg text-indigo",
  "bg-lavender text-periwinkle",
  "bg-emerald-bg text-emerald",
  "bg-amber-bg text-amber",
  "bg-coral-bg text-coral",
];

export default function BookingTable({
  bookings,
  currentPage,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  onStatusChange,
  onCancel,
  onClearFilters,
  isFiltered = false,
}: BookingTableProps) {
  const totalCount = bookings.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const displayedBookings = bookings.slice(startIndex, endIndex);

  // Track which row has the action dropdown open
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  return (
    <div className="bg-surface rounded-b-[var(--radius-lg)] border-t-0 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[840px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-ivory/50">
              <th
                className="py-3.5 px-5 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Booking ID
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Customer
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Service
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Date & Time
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Location
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Amount
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Status
              </th>
              <th
                className="py-3.5 px-5 text-slate text-[11.5px] font-semibold uppercase tracking-wider text-right"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {displayedBookings.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-16 text-center">
                  <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
                    <CalendarX size={24} />
                  </div>
                  <h4
                    className="text-ink font-semibold text-base mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    No bookings found
                  </h4>
                  <p className="text-slate text-sm max-w-sm mx-auto mb-4">
                    {isFiltered
                      ? "No bookings match your current search, status, or date range filters. Try resetting your filters."
                      : "No customer service bookings have been scheduled yet."}
                  </p>
                  {isFiltered && onClearFilters && (
                    <button
                      onClick={onClearFilters}
                      className="px-4 py-2 bg-ink text-white text-xs font-semibold rounded-[var(--radius-md)] hover:bg-ink-light transition-colors"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Clear all filters
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              displayedBookings.map((b, idx) => {
                const colorClass = avatarColors[idx % avatarColors.length];
                const validTransitions = VALID_STATUS_TRANSITIONS[b.status] || [];
                const canCancel = b.status !== "Completed" && b.status !== "Cancelled";

                return (
                  <tr
                    key={b.id}
                    onClick={() => onView(b)}
                    className="group hover:bg-ivory/60 transition-colors cursor-pointer"
                  >
                    {/* Booking ID */}
                    <td className="py-4 px-5">
                      <span
                        className="text-ink font-bold text-[13.5px] tabular-nums group-hover:text-indigo transition-colors"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {b.id}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${colorClass}`}
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {getInitials(b.customerName)}
                        </div>
                        <div>
                          <p className="text-ink font-semibold text-[13px] leading-tight">
                            {b.customerName}
                          </p>
                          <p className="text-slate text-[11.5px] tabular-nums mt-0.5">
                            {b.customerPhone}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Service */}
                    <td className="py-4 px-4">
                      <p className="text-ink text-[13px] font-medium leading-tight">
                        {b.serviceName}
                      </p>
                      <span
                        className="inline-block text-[11px] text-slate font-medium mt-0.5"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {b.serviceCategory}
                      </span>
                    </td>

                    {/* Date & Time */}
                    <td className="py-4 px-4">
                      <p className="text-ink text-[12.5px] tabular-nums font-medium">
                        {formatDate(b.date)}
                      </p>
                      <p className="text-slate text-[11.5px] tabular-nums mt-0.5">
                        {b.time}
                      </p>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4">
                      <p
                        className="text-slate text-[12.5px] max-w-[190px] truncate"
                        title={b.address}
                      >
                        {b.address}
                      </p>
                    </td>

                    {/* Amount */}
                    <td className="py-4 px-4">
                      <span className="text-ink text-[13px] font-bold tabular-nums">
                        PKR {b.amount.toLocaleString()}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <StatusBadge status={b.status} />
                    </td>

                    {/* Actions */}
                    <td
                      className="py-4 px-5 text-right relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1 justify-end">
                        <button
                          onClick={() => onView(b)}
                          className="p-1.5 text-slate hover:text-indigo hover:bg-lavender/60 rounded-[var(--radius-sm)] transition-colors"
                          title="View booking details"
                          aria-label={`View ${b.id}`}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => onEdit(b)}
                          className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
                          title="Edit booking"
                          aria-label={`Edit ${b.id}`}
                        >
                          <Edit3 size={16} />
                        </button>

                        {/* Dropdown Menu for Status & Cancellation */}
                        <div className="relative">
                          <button
                            onClick={() =>
                              setActiveMenuId(activeMenuId === b.id ? null : b.id)
                            }
                            className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
                            title="More actions"
                            aria-label={`Actions for ${b.id}`}
                          >
                            <MoreVertical size={16} />
                          </button>

                          {activeMenuId === b.id && (
                            <div
                              className="absolute right-0 top-8 z-30 w-44 bg-surface rounded-[var(--radius-md)] border border-border shadow-dropdown p-1 text-left animate-in fade-in zoom-in-95 duration-100"
                              onMouseLeave={() => setActiveMenuId(null)}
                            >
                              {/* Valid Status Transitions */}
                              {validTransitions.map((nextStatus) => (
                                <button
                                  key={nextStatus}
                                  onClick={() => {
                                    setActiveMenuId(null);
                                    if (nextStatus === "Cancelled") {
                                      onCancel(b);
                                    } else {
                                      onStatusChange(b.id, nextStatus);
                                    }
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
                                >
                                  {nextStatus === "Confirmed" && (
                                    <CheckCircle size={13} className="text-indigo" />
                                  )}
                                  {nextStatus === "In Progress" && (
                                    <PlayCircle size={13} className="text-indigo" />
                                  )}
                                  {nextStatus === "Completed" && (
                                    <CheckCircle size={13} className="text-emerald" />
                                  )}
                                  {nextStatus === "Cancelled" && (
                                    <Ban size={13} className="text-coral" />
                                  )}
                                  <span>Mark as {nextStatus}</span>
                                </button>
                              ))}

                              {/* Direct Cancel Option if available */}
                              {canCancel && !validTransitions.includes("Cancelled") && (
                                <button
                                  onClick={() => {
                                    setActiveMenuId(null);
                                    onCancel(b);
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors"
                                >
                                  <Ban size={13} />
                                  <span>Cancel Booking</span>
                                </button>
                              )}

                              {validTransitions.length === 0 && !canCancel && (
                                <div className="px-2.5 py-1.5 text-[11px] text-slate-light italic">
                                  No further actions (Final state)
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalCount > 0 && (
        <div className="px-5 py-3.5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 bg-ivory/30">
          <p className="text-[12.5px] text-slate" style={{ fontFamily: "var(--font-body)" }}>
            Showing <span className="font-semibold text-ink">{startIndex + 1}</span> to{" "}
            <span className="font-semibold text-ink">{endIndex}</span> of{" "}
            <span className="font-semibold text-ink">{totalCount}</span> bookings
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none transition-colors border border-border"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const p = i + 1;
              const isCurrent = p === currentPage;
              return (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={`
                    w-7 h-7 text-xs font-semibold rounded-[var(--radius-sm)] transition-all
                    ${
                      isCurrent
                        ? "bg-ink text-white shadow-sm"
                        : "text-slate hover:text-ink hover:bg-ivory"
                    }
                  `}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none transition-colors border border-border"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
