"use client";

import React from "react";
import {
  Eye,
  Edit3,
  ChevronLeft,
  ChevronRight,
  CreditCard,
} from "lucide-react";
import {
  formatPKR,
  type PaymentRecord,
  type PaymentStatus,
} from "@/data/payment-review-data";

interface PaymentTableProps {
  payments: PaymentRecord[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onView: (payment: PaymentRecord) => void;
  onEdit: (payment: PaymentRecord) => void;
  isFiltered?: boolean;
  onClearFilters?: () => void;
}

const statusStyles: Record<PaymentStatus, string> = {
  Paid: "bg-emerald-bg text-emerald",
  Pending: "bg-amber-bg text-amber",
  Failed: "bg-coral-bg text-coral",
  Refunded: "bg-slate-light/15 text-slate",
};

function formatDate(dateString: string | null): string {
  if (!dateString) return "—";
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function PaymentTable({
  payments,
  currentPage,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  isFiltered = false,
  onClearFilters,
}: PaymentTableProps) {
  const totalCount = payments.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const displayed = payments.slice(startIndex, endIndex);

  const emptyState = (
    <div className="py-16 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
        <CreditCard size={22} />
      </div>
      <h4
        className="text-ink font-semibold text-base mb-1"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        No payments found
      </h4>
      <p className="text-slate text-sm max-w-sm mx-auto mb-4">
        {isFiltered
          ? "No payment matches your search or filter criteria."
          : "No payment records exist in the database yet."}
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
        <table className="w-full min-w-[820px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-ivory/50">
              {[
                "Payment ID",
                "Booking ID",
                "Customer Name",
                "Amount",
                "Method",
                "Payment Date",
                "Status",
                "Actions",
              ].map((col, idx) => (
                <th
                  key={col}
                  className={`py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider ${
                    idx === 7 ? "text-right px-5" : ""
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
                <td colSpan={8}>{emptyState}</td>
              </tr>
            ) : (
              displayed.map((p) => (
                <tr
                  key={p.payment_id}
                  onClick={() => onView(p)}
                  className="group hover:bg-ivory/60 transition-colors cursor-pointer"
                >
                  <td className="py-4 px-5">
                    <span
                      className="text-ink font-semibold text-[13px] tabular-nums"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      PAY-{p.payment_id}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-indigo font-semibold text-[13px] tabular-nums">
                      BK-{p.booking_id}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-ink font-medium text-[13.5px]">
                      {p.customer_name || "N/A"}
                    </p>
                    {p.service_name && (
                      <p className="text-slate-light text-[11.5px] truncate max-w-[180px]">
                        {p.service_name}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className="text-ink font-bold text-[13.5px] tabular-nums"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {formatPKR(p.amount)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate text-[13px] font-medium">
                    {p.payment_method}
                  </td>
                  <td className="py-4 px-4 text-slate text-[12.5px] tabular-nums">
                    {formatDate(p.payment_date || p.created_at)}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-pill)] text-[11.5px] font-semibold ${
                        statusStyles[p.payment_status]
                      }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {p.payment_status}
                    </span>
                  </td>
                  <td
                    className="py-4 px-5 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-1 justify-end">
                      <button
                        type="button"
                        onClick={() => onView(p)}
                        className="p-1.5 text-slate hover:text-indigo hover:bg-lavender/60 rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                        title="View payment details"
                        aria-label={`View PAY-${p.payment_id}`}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(p)}
                        className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                        title="Edit payment"
                        aria-label={`Edit PAY-${p.payment_id}`}
                      >
                        <Edit3 size={16} />
                      </button>
                    </div>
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
          : displayed.map((p) => (
              <div
                key={p.payment_id}
                onClick={() => onView(p)}
                className="p-4 hover:bg-ivory/50 transition-colors cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-ink font-semibold text-sm tabular-nums"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    PAY-{p.payment_id} • BK-{p.booking_id}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-pill)] text-[11px] font-semibold ${
                      statusStyles[p.payment_status]
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {p.payment_status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink font-medium">{p.customer_name || "N/A"}</span>
                  <span className="text-ink font-bold tabular-nums">
                    {formatPKR(p.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11.5px] text-slate">
                  <span>{p.payment_method}</span>
                  <span className="tabular-nums">
                    {formatDate(p.payment_date || p.created_at)}
                  </span>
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
            <span className="font-semibold text-ink">{totalCount}</span> payments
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
