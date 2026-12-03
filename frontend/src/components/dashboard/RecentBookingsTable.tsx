"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { recentBookings as defaultRecentBookings, type Booking } from "@/data/mock-data";
import { getStoredBookings, resolveAllBookings } from "@/data/booking-data";
import StatusBadge from "@/components/ui/StatusBadge";

type StatusFilter = "All" | "Confirmed" | "Pending" | "Completed" | "Cancelled";

const statusFilters: StatusFilter[] = ["All", "Confirmed", "Pending", "Completed", "Cancelled"];

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function RecentBookingsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [showFilters, setShowFilters] = useState(false);
  const [bookingsList, setBookingsList] = useState<Booking[]>(defaultRecentBookings);

  // Sync with shared bookings from localStorage on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const stored = getStoredBookings();
        if (stored && stored.length > 0) {
          const resolved = resolveAllBookings(stored);
          const mapped: Booking[] = resolved.slice(0, 10).map((b) => ({
            id: b.id,
            customer: b.customerName,
            service: b.serviceName,
            scheduledDate: b.date,
            amount: `PKR ${b.estimatedAmount.toLocaleString()}`,
            status:
              b.status === "Cancelled"
                ? "Cancelled"
                : b.status === "Completed"
                ? "Completed"
                : b.status === "Pending"
                ? "Pending"
                : "Confirmed",
          }));
          setBookingsList(mapped);
        }
      } catch (err) {
        console.warn("Failed to load shared bookings in dashboard:", err);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    return bookingsList.filter((b: Booking) => {
      const matchesSearch =
        search === "" ||
        b.customer.toLowerCase().includes(search.toLowerCase()) ||
        b.service.toLowerCase().includes(search.toLowerCase()) ||
        b.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "All" || b.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookingsList, search, statusFilter]);

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3
            className="text-ink text-[17px] font-semibold"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Recent Bookings
          </h3>
          <p className="text-slate text-[13px] mt-0.5">
            {filtered.length} booking{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="flex items-center gap-2 bg-ivory rounded-[var(--radius-md)] px-3 py-2 border border-border w-48 focus-within:border-periwinkle/40 focus-within:ring-2 focus-within:ring-periwinkle/10 transition-all">
            <Search size={14} className="text-slate flex-shrink-0" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-[13px] text-ink placeholder:text-slate-light outline-none w-full"
            />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`
              p-2 rounded-[var(--radius-md)] transition-colors
              ${showFilters ? "bg-lavender text-indigo" : "text-slate hover:text-ink hover:bg-ivory"}
            `}
            aria-label="Toggle filters"
          >
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Status filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`
                px-3 py-1.5 text-[12px] font-medium rounded-[var(--radius-pill)] transition-all duration-200
                ${
                  statusFilter === s
                    ? "bg-ink text-white"
                    : "bg-ivory text-slate hover:text-ink border border-border"
                }
              `}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto -mx-5 md:-mx-6 px-5 md:px-6">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-border">
              {["Booking ID", "Customer", "Service", "Scheduled", "Amount", "Status"].map(
                (heading) => (
                  <th
                    key={heading}
                    className="text-left py-3 px-3 first:pl-0 last:pr-0 text-slate text-[12px] font-semibold uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <p className="text-slate text-sm">No bookings match your search.</p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("All");
                    }}
                    className="text-indigo text-sm font-medium mt-1 hover:underline"
                  >
                    Clear filters
                  </button>
                </td>
              </tr>
            ) : (
              filtered.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-border/50 last:border-0 hover:bg-ivory/60 transition-colors duration-150"
                >
                  <td className="py-3.5 px-3 first:pl-0">
                    <span
                      className="text-ink text-[13px] font-semibold tabular-nums"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {booking.id}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-ink text-[13.5px] font-medium">
                    {booking.customer}
                  </td>
                  <td className="py-3.5 px-3 text-slate text-[13.5px]">
                    {booking.service}
                  </td>
                  <td className="py-3.5 px-3 text-slate text-[13px] tabular-nums">
                    {formatDate(booking.scheduledDate)}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="text-ink text-[13px] font-medium tabular-nums">
                      {booking.amount}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 last:pr-0">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
