"use client";

import React from "react";
import {
  Search,
  X,
  Calendar as CalendarIcon,
  List,
  Filter,
} from "lucide-react";
import type { BookingStatus } from "@/data/booking-data";

export type BookingStatusFilter = "All" | BookingStatus;
export type BookingDateFilter = "All Dates" | "Today" | "This Week" | "This Month";
export type BookingViewMode = "list" | "calendar";

interface BookingToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: BookingStatusFilter;
  onStatusFilterChange: (s: BookingStatusFilter) => void;
  dateFilter: BookingDateFilter;
  onDateFilterChange: (d: BookingDateFilter) => void;
  viewMode: BookingViewMode;
  onViewModeChange: (v: BookingViewMode) => void;
  totalMatching: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export default function BookingToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  dateFilter,
  onDateFilterChange,
  viewMode,
  onViewModeChange,
  totalMatching,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: BookingToolbarProps) {
  const statusOptions: BookingStatusFilter[] = [
    "All",
    "Pending",
    "Confirmed",
    "In Progress",
    "Completed",
    "Cancelled",
  ];

  const dateOptions: BookingDateFilter[] = [
    "All Dates",
    "Today",
    "This Week",
    "This Month",
  ];

  return (
    <div className="bg-surface rounded-t-[var(--radius-lg)] border-b border-border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Left: Search input */}
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
          <input
            type="text"
            placeholder="Search by ID, customer, service, address..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-ivory text-ink placeholder:text-slate-light text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-9 py-2 border border-border focus:border-periwinkle/40 focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all"
            style={{ fontFamily: "var(--font-body)" }}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 p-0.5 text-slate hover:text-ink rounded-full transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Right: Filters & View Switcher */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-between lg:justify-end">
        {/* Date Filter Select */}
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1">
          <Filter size={13} className="text-slate mr-1.5 flex-shrink-0" />
          <select
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value as BookingDateFilter)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {dateOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter Tabs (Scrollable on small screens) */}
        <div className="hidden sm:flex items-center bg-ivory rounded-[var(--radius-md)] p-1 border border-border overflow-x-auto">
          {statusOptions.map((tab) => (
            <button
              key={tab}
              onClick={() => onStatusFilterChange(tab)}
              className={`
                px-2.5 py-1 text-[12px] font-medium rounded-[var(--radius-sm)] transition-all whitespace-nowrap cursor-pointer
                ${
                  statusFilter === tab
                    ? "bg-surface text-ink shadow-sm font-semibold"
                    : "text-slate hover:text-ink"
                }
              `}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Status Filter Dropdown on mobile */}
        <div className="sm:hidden relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as BookingStatusFilter)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>
        </div>

        {/* View Toggle (List vs Calendar) */}
        <div className="flex items-center bg-ivory rounded-[var(--radius-md)] p-1 border border-border">
          <button
            onClick={() => onViewModeChange("list")}
            className={`
              flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-semibold rounded-[var(--radius-sm)] transition-all cursor-pointer
              ${
                viewMode === "list"
                  ? "bg-surface text-ink shadow-sm"
                  : "text-slate hover:text-ink"
              }
            `}
            style={{ fontFamily: "var(--font-heading)" }}
            title="List Table View"
          >
            <List size={14} />
            <span className="hidden md:inline">List</span>
          </button>
          <button
            onClick={() => onViewModeChange("calendar")}
            className={`
              flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-semibold rounded-[var(--radius-sm)] transition-all cursor-pointer
              ${
                viewMode === "calendar"
                  ? "bg-surface text-ink shadow-sm"
                  : "text-slate hover:text-ink"
              }
            `}
            style={{ fontFamily: "var(--font-heading)" }}
            title="Calendar View"
          >
            <CalendarIcon size={14} />
            <span className="hidden md:inline">Calendar</span>
          </button>
        </div>

        {/* Results Count */}
        <div className="text-[12px] text-slate font-medium px-1.5 py-1 tabular-nums hidden xl:block">
          Showing <span className="text-ink font-semibold">{totalMatching}</span> of{" "}
          <span className="text-ink font-semibold">{totalCount}</span>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-[12px] text-indigo hover:text-indigo-hover font-semibold px-2 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
