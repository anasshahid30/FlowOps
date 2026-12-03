"use client";

import React from "react";
import { Search, X, Calendar } from "lucide-react";
import { PAYMENT_STATUSES, type PaymentStatus } from "@/data/payment-review-data";

export type PaymentStatusFilter = "All" | PaymentStatus;

interface PaymentToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: PaymentStatusFilter;
  onStatusChange: (s: PaymentStatusFilter) => void;
  dateFilter: string;
  onDateChange: (d: string) => void;
  totalMatching: number;
  totalCount: number;
  onClearFilters: () => void;
}

export default function PaymentToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  dateFilter,
  onDateChange,
  totalMatching,
  totalCount,
  onClearFilters,
}: PaymentToolbarProps) {
  const hasActiveFilters =
    searchQuery.trim() !== "" || statusFilter !== "All" || dateFilter !== "";

  return (
    <div className="bg-surface rounded-t-[var(--radius-lg)] border-b border-border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
          <input
            type="text"
            placeholder="Search by customer name or booking ID..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-ivory text-ink placeholder:text-slate-light text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-9 py-2 border border-border focus:border-periwinkle/40 focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 p-0.5 text-slate hover:text-ink rounded-full transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Status tabs */}
        <div className="flex items-center bg-ivory rounded-[var(--radius-md)] p-1 border border-border overflow-x-auto">
          {(["All", ...PAYMENT_STATUSES] as PaymentStatusFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onStatusChange(tab)}
              className={`
                px-3 py-1 text-[12px] font-medium rounded-[var(--radius-sm)] transition-all whitespace-nowrap cursor-pointer
                ${
                  statusFilter === tab
                    ? "bg-surface text-ink shadow-xs font-semibold"
                    : "text-slate hover:text-ink"
                }
              `}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Date Filter */}
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
          <Calendar size={13} className="text-slate mr-2 flex-shrink-0" />
          <input
            type="date"
            aria-label="Filter by payment date"
            value={dateFilter}
            onChange={(e) => onDateChange(e.target.value)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          />
        </div>

        {/* Count */}
        <div className="text-[12px] text-slate font-medium px-1.5 py-1 tabular-nums">
          <span className="text-ink font-semibold">{totalMatching}</span> of{" "}
          <span className="text-ink font-semibold">{totalCount}</span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-[12.5px] text-indigo hover:text-indigo-hover font-semibold px-2 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
