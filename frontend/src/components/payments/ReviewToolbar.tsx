"use client";

import React from "react";
import { Search, X, Star, ArrowUpDown } from "lucide-react";

export type ReviewSortOption = "newest" | "oldest" | "rating_desc" | "rating_asc";

interface ReviewToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  ratingFilter: number | "All";
  onRatingChange: (r: number | "All") => void;
  sortOption: ReviewSortOption;
  onSortChange: (s: ReviewSortOption) => void;
  totalMatching: number;
  totalCount: number;
  onClearFilters: () => void;
}

export default function ReviewToolbar({
  searchQuery,
  onSearchChange,
  ratingFilter,
  onRatingChange,
  sortOption,
  onSortChange,
  totalMatching,
  totalCount,
  onClearFilters,
}: ReviewToolbarProps) {
  const hasActiveFilters =
    searchQuery.trim() !== "" || ratingFilter !== "All" || sortOption !== "newest";

  return (
    <div className="bg-surface rounded-t-[var(--radius-lg)] border-b border-border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
          <input
            type="text"
            placeholder="Search by customer, booking ID, or comment..."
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

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
          <Star size={13} className="text-amber mr-2 flex-shrink-0" />
          <select
            aria-label="Filter by rating"
            value={ratingFilter === "All" ? "All" : String(ratingFilter)}
            onChange={(e) =>
              onRatingChange(e.target.value === "All" ? "All" : Number(e.target.value))
            }
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
          <ArrowUpDown size={13} className="text-slate mr-2 flex-shrink-0" />
          <select
            aria-label="Sort reviews"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as ReviewSortOption)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating_desc">Highest Rating</option>
            <option value="rating_asc">Lowest Rating</option>
          </select>
        </div>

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
