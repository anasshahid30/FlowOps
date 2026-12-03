"use client";

import React from "react";
import {
  Eye,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  UserX,
  Phone,
  Mail,
} from "lucide-react";
import type { Employee } from "@/data/employee-data";
import EmployeeStatusBadge from "./EmployeeStatusBadge";

interface EmployeeTableProps {
  employees: Employee[];
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onClearFilters?: () => void;
  isFiltered?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

const avatarColors = [
  "bg-indigo-bg text-indigo",
  "bg-lavender text-periwinkle",
  "bg-emerald-bg text-emerald",
  "bg-amber-bg text-amber",
  "bg-coral-bg text-coral",
];

const employmentBadgeStyles: Record<Employee["employmentType"], string> = {
  "Full-Time": "bg-indigo-bg text-indigo border-indigo/15",
  "Part-Time": "bg-lavender text-periwinkle border-periwinkle/15",
  Contract: "bg-ivory text-slate border-border",
};

export default function EmployeeTable({
  employees,
  currentPage,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  onClearFilters,
  isFiltered = false,
}: EmployeeTableProps) {
  const totalCount = employees.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const displayedEmployees = employees.slice(startIndex, endIndex);

  const emptyState = (
    <div className="py-16 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
        <UserX size={24} />
      </div>
      <h4
        className="text-ink font-semibold text-base mb-1"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        No employees found
      </h4>
      <p className="text-slate text-sm max-w-sm mx-auto mb-4">
        {isFiltered
          ? "No employee matches your search or filter criteria. Try adjusting or clearing your filters."
          : "No employee records have been added to your workforce yet."}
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
      {/* Desktop / Tablet Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full min-w-[860px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-ivory/50">
              <th
                className="py-3.5 px-5 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Employee
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Employee ID
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Specialization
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
                Employment Type
              </th>
              <th
                className="py-3.5 px-4 text-slate text-[11.5px] font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Availability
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
            {displayedEmployees.length === 0 ? (
              <tr>
                <td colSpan={7}>{emptyState}</td>
              </tr>
            ) : (
              displayedEmployees.map((employee, idx) => {
                const colorClass = avatarColors[idx % avatarColors.length];
                return (
                  <tr
                    key={employee.id}
                    onClick={() => onView(employee)}
                    className="group hover:bg-ivory/60 transition-colors duration-150 cursor-pointer"
                  >
                    {/* Employee: Avatar + Name + Job Title */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${colorClass}`}
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {getInitials(employee.name)}
                        </div>
                        <div className="min-w-0">
                          <p
                            className="text-ink font-semibold text-[13.5px] group-hover:text-indigo transition-colors duration-150 truncate"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {employee.name}
                          </p>
                          <p className="text-slate text-[12px] truncate">
                            {employee.jobTitle}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Employee ID */}
                    <td className="py-4 px-4">
                      <span
                        className="text-ink text-[12.5px] font-semibold tabular-nums"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {employee.id}
                      </span>
                    </td>

                    {/* Specialization */}
                    <td className="py-4 px-4">
                      <span className="text-ink text-[13px] font-medium">
                        {employee.specialization}
                      </span>
                    </td>

                    {/* Contact */}
                    <td className="py-4 px-4">
                      <p className="text-ink text-[13px] tabular-nums">{employee.phone}</p>
                      <p className="text-slate text-[12px] truncate max-w-[210px]">
                        {employee.email}
                      </p>
                    </td>

                    {/* Employment Type */}
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-sm)] text-[11.5px] font-semibold border ${
                          employmentBadgeStyles[employee.employmentType]
                        }`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {employee.employmentType}
                      </span>
                    </td>

                    {/* Availability */}
                    <td className="py-4 px-4">
                      <EmployeeStatusBadge availability={employee.availability} />
                    </td>

                    {/* Actions */}
                    <td
                      className="py-4 px-5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1 justify-end">
                        <button
                          type="button"
                          onClick={() => onView(employee)}
                          className="p-1.5 text-slate hover:text-indigo hover:bg-lavender/60 rounded-[var(--radius-sm)] transition-colors duration-150 cursor-pointer"
                          title="View employee details"
                          aria-label={`View ${employee.name}`}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit(employee)}
                          className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors duration-150 cursor-pointer"
                          title="Edit employee"
                          aria-label={`Edit ${employee.name}`}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(employee)}
                          className="p-1.5 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors duration-150 cursor-pointer"
                          title="Delete employee"
                          aria-label={`Delete ${employee.name}`}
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

      {/* Mobile Card List View */}
      <div className="md:hidden divide-y divide-border/70">
        {displayedEmployees.length === 0
          ? emptyState
          : displayedEmployees.map((employee, idx) => {
              const colorClass = avatarColors[idx % avatarColors.length];
              return (
                <div
                  key={employee.id}
                  onClick={() => onView(employee)}
                  className="p-4 hover:bg-ivory/50 transition-colors cursor-pointer space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${colorClass}`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {getInitials(employee.name)}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-ink font-semibold text-sm truncate"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {employee.name}
                        </p>
                        <p className="text-slate text-xs truncate">{employee.jobTitle}</p>
                        <p className="text-slate-light text-[11px] tabular-nums mt-0.5">
                          {employee.id} • {employee.specialization}
                        </p>
                      </div>
                    </div>
                    <EmployeeStatusBadge availability={employee.availability} />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Phone size={12} className="text-slate-light" />
                      {employee.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Mail size={12} className="text-slate-light flex-shrink-0" />
                      <span className="truncate">{employee.email}</span>
                    </span>
                  </div>

                  <div
                    className="flex items-center justify-between pt-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-sm)] text-[11px] font-semibold border ${
                        employmentBadgeStyles[employee.employmentType]
                      }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {employee.employmentType}
                    </span>

                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(employee)}
                        className="p-2 text-slate hover:text-indigo hover:bg-lavender/60 rounded-[var(--radius-sm)] transition-colors"
                        aria-label={`View ${employee.name}`}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(employee)}
                        className="p-2 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
                        aria-label={`Edit ${employee.name}`}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(employee)}
                        className="p-2 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors"
                        aria-label={`Delete ${employee.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
      </div>

      {/* Pagination Footer */}
      {totalCount > 0 && (
        <div className="px-5 py-3.5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 bg-ivory/30">
          <p className="text-[12.5px] text-slate" style={{ fontFamily: "var(--font-body)" }}>
            Showing <span className="font-semibold text-ink">{startIndex + 1}</span> to{" "}
            <span className="font-semibold text-ink">{endIndex}</span> of{" "}
            <span className="font-semibold text-ink">{totalCount}</span> employees
          </p>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none transition-colors border border-border cursor-pointer"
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
                  type="button"
                  onClick={() => onPageChange(p)}
                  className={`
                    w-7 h-7 text-xs font-semibold rounded-[var(--radius-sm)] transition-all cursor-pointer
                    ${
                      isCurrent
                        ? "bg-ink text-white shadow-xs"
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
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-[var(--radius-sm)] text-slate hover:text-ink hover:bg-ivory disabled:opacity-40 disabled:pointer-events-none transition-colors border border-border cursor-pointer"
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
