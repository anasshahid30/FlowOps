"use client";

import React from "react";
import { Star, Trash2, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import type { ReviewRecord } from "@/data/payment-review-data";

interface ReviewTableProps {
  reviews: ReviewRecord[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onDelete: (review: ReviewRecord) => void;
  isFiltered?: boolean;
  onClearFilters?: () => void;
}

function renderStars(rating: number) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          className={
            star <= rating ? "text-amber fill-amber" : "text-border fill-transparent"
          }
        />
      ))}
    </div>
  );
}

function formatDate(dateString: string): string {
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function ReviewTable({
  reviews,
  currentPage,
  pageSize,
  onPageChange,
  onDelete,
  isFiltered = false,
  onClearFilters,
}: ReviewTableProps) {
  const totalCount = reviews.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const displayed = reviews.slice(startIndex, endIndex);

  const emptyState = (
    <div className="py-16 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
        <MessageSquare size={22} />
      </div>
      <h4
        className="text-ink font-semibold text-base mb-1"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        No reviews found
      </h4>
      <p className="text-slate text-sm max-w-sm mx-auto mb-4">
        {isFiltered
          ? "No review matches your search or rating filter."
          : "No customer reviews have been submitted yet."}
      </p>
      {isFiltered && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="px-4 py-2 bg-ink text-white text-xs font-semibold rounded-[var(--radius-md)] hover:bg-ink-light transition-colors cursor-pointer"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-surface rounded-b-[var(--radius-lg)] shadow-card overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-ivory/50">
              {[
                "Review ID",
                "Customer Name",
                "Booking ID",
                "Rating",
                "Comment",
                "Review Date",
                "Actions",
              ].map((col, idx) => (
                <th
                  key={col}
                  className={`py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider ${
                    idx === 6 ? "text-right px-5" : ""
                  } ${idx === 0 ? "px-5" : ""}`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {displayed.length === 0 ? (
              <tr>
                <td colSpan={7}>{emptyState}</td>
              </tr>
            ) : (
              displayed.map((r) => (
                <tr key={r.review_id} className="hover:bg-ivory/60 transition-colors">
                  <td className="py-4 px-5">
                    <span
                      className="text-ink font-semibold text-[13px] tabular-nums"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      REV-{r.review_id}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-ink font-medium text-[13.5px]">
                      {r.customer_name || "N/A"}
                    </p>
                    {r.service_name && (
                      <p className="text-slate-light text-[11.5px] truncate max-w-[160px]">
                        {r.service_name}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-indigo font-semibold text-[13px] tabular-nums">
                      BK-{r.booking_id}
                    </span>
                  </td>
                  <td className="py-4 px-4">{renderStars(r.rating)}</td>
                  <td className="py-4 px-4">
                    <p
                      className="text-slate text-[13px] max-w-[280px] truncate"
                      title={r.comment || ""}
                    >
                      {r.comment || <span className="italic text-slate-light">No comment</span>}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-slate text-[12.5px] tabular-nums">
                    {formatDate(r.created_at)}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(r)}
                      className="p-1.5 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                      title="Delete review"
                      aria-label={`Delete REV-${r.review_id}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-border/70">
        {displayed.length === 0
          ? emptyState
          : displayed.map((r) => (
              <div key={r.review_id} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-ink font-semibold text-sm tabular-nums"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    REV-{r.review_id} • BK-{r.booking_id}
                  </span>
                  {renderStars(r.rating)}
                </div>
                <p className="text-ink text-xs font-medium">{r.customer_name || "N/A"}</p>
                {r.comment && <p className="text-slate text-xs leading-relaxed">{r.comment}</p>}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-light tabular-nums">
                    {formatDate(r.created_at)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDelete(r)}
                    className="p-1.5 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors"
                    aria-label={`Delete REV-${r.review_id}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <div className="px-5 py-3.5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 bg-ivory/30">
          <p className="text-[12.5px] text-slate">
            Showing <span className="font-semibold text-ink">{startIndex + 1}</span> to{" "}
            <span className="font-semibold text-ink">{endIndex}</span> of{" "}
            <span className="font-semibold text-ink">{totalCount}</span> reviews
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none border border-border cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="px-2.5 text-xs font-semibold text-ink tabular-nums">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none border border-border cursor-pointer"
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
