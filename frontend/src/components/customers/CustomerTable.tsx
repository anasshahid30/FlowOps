"use client";

import React from "react";
import { Eye, Edit3, Trash2, ChevronLeft, ChevronRight, UserX } from "lucide-react";
import type { Customer } from "@/data/customer-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface CustomerTableProps {
  customers: Customer[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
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

// Deterministic pastel avatar background colors
const avatarColors = [
  "bg-indigo-bg text-indigo",
  "bg-lavender text-periwinkle",
  "bg-emerald-bg text-emerald",
  "bg-amber-bg text-amber",
  "bg-coral-bg text-coral",
];

export default function CustomerTable({
  customers,
  currentPage,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  onClearFilters,
  isFiltered = false,
}: CustomerTableProps) {
  const totalCount = customers.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const displayedCustomers = customers.slice(startIndex, endIndex);

  return (
    <div className="bg-surface rounded-b-[var(--radius-lg)] border-t-0 shadow-card overflow-hidden">
      {/* Table responsive container */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-ivory/50">
              <th
                className="py-3.5 px-5 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Customer
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Contact
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Location
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider text-center"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Bookings
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Since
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
            {displayedCustomers.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
                    <UserX size={24} />
                  </div>
                  <h4
                    className="text-ink font-semibold text-base mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    No customers found
                  </h4>
                  <p className="text-slate text-sm max-w-sm mx-auto mb-4">
                    {isFiltered
                      ? "No customer matches your search or filter criteria. Try adjusting or clearing your filters."
                      : "No customer records have been created yet."}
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
              displayedCustomers.map((customer, idx) => {
                const colorClass = avatarColors[idx % avatarColors.length];

                return (
                  <tr
                    key={customer.id}
                    onClick={() => onView(customer)}
                    className="group hover:bg-ivory/60 transition-colors cursor-pointer"
                  >
                    {/* Customer Info */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${colorClass}`}
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {getInitials(customer.name)}
                        </div>
                        <div>
                          <p
                            className="text-ink font-semibold text-[13.5px] group-hover:text-indigo transition-colors"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {customer.name}
                          </p>
                          <p className="text-slate-light text-[11.5px] tabular-nums">
                            {customer.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-4 px-4">
                      <p className="text-ink text-[13px]">{customer.email}</p>
                      <p className="text-slate text-[12px] tabular-nums mt-0.5">
                        {customer.phone}
                      </p>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4">
                      <p className="text-ink text-[13px] max-w-[200px] truncate" title={customer.address}>
                        {customer.address}
                      </p>
                      <p className="text-slate text-[11.5px] font-medium">{customer.city}</p>
                    </td>

                    {/* Total Bookings */}
                    <td className="py-4 px-4 text-center">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-md bg-ivory text-ink text-[12.5px] font-semibold tabular-nums border border-border"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {customer.totalBookings}
                      </span>
                    </td>

                    {/* Customer Since */}
                    <td className="py-4 px-4 text-slate text-[12.5px] tabular-nums">
                      {formatDate(customer.customerSince)}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <StatusBadge status={customer.status} />
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1 justify-end">
                        <button
                          onClick={() => onView(customer)}
                          className="p-1.5 text-slate hover:text-indigo hover:bg-lavender/60 rounded-[var(--radius-sm)] transition-colors"
                          title="View customer profile"
                          aria-label={`View ${customer.name}`}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => onEdit(customer)}
                          className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
                          title="Edit customer"
                          aria-label={`Edit ${customer.name}`}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(customer)}
                          className="p-1.5 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors"
                          title="Delete customer"
                          aria-label={`Delete ${customer.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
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
            <span className="font-semibold text-ink">{totalCount}</span> customers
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
