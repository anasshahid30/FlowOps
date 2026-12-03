"use client";

import React from "react";
import { Search, X, ArrowUpDown } from "lucide-react";

export type ServiceStatusFilter = "All" | "Active" | "Inactive";
export type ServiceSortOption =
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc"
  | "duration-asc"
  | "duration-desc";

interface ServiceToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: ServiceStatusFilter;
  onStatusFilterChange: (s: ServiceStatusFilter) => void;
  sortOption: ServiceSortOption;
  onSortOptionChange: (sort: ServiceSortOption) => void;
  totalMatching: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export default function ServiceToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortOption,
  onSortOptionChange,
  totalMatching,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: ServiceToolbarProps) {
  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-4 mb-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Search Input */}
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
          <input
            type="text"
            placeholder="Search services by name, description, category..."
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

      {/* Filter & Sort Controls */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Status Filter Tabs */}
        <div className="flex items-center bg-ivory rounded-[var(--radius-md)] p-1 border border-border">
          {(["All", "Active", "Inactive"] as ServiceStatusFilter[]).map((tab) => (
            <button
              key={tab}
              onClick={() => onStatusFilterChange(tab)}
              className={`
                px-3 py-1 text-[12.5px] font-medium rounded-[var(--radius-sm)] transition-all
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

        {/* Sort Select */}
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1">
          <ArrowUpDown size={14} className="text-slate mr-2 flex-shrink-0" />
          <select
            value={sortOption}
            onChange={(e) => onSortOptionChange(e.target.value as ServiceSortOption)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="duration-asc">Duration (Shortest First)</option>
            <option value="duration-desc">Duration (Longest First)</option>
          </select>
        </div>

        {/* Results Count */}
        <div className="text-[12px] text-slate font-medium px-2 py-1 tabular-nums hidden lg:block">
          Showing <span className="text-ink font-semibold">{totalMatching}</span> of{" "}
          <span className="text-ink font-semibold">{totalCount}</span>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-[12.5px] text-indigo hover:text-indigo-hover font-semibold px-2 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
