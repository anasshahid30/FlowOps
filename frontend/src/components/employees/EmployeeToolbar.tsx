"use client";

import React from "react";
import { Search, X, ArrowUpDown, Filter } from "lucide-react";
import {
  EMPLOYEE_SPECIALIZATIONS,
  EMPLOYMENT_TYPES,
  type EmployeeSpecialization,
  type EmployeeAvailability,
  type EmploymentType,
} from "@/data/employee-data";

export type SpecializationFilterOption = "All" | EmployeeSpecialization;
export type AvailabilityFilterOption = "All" | EmployeeAvailability;
export type EmploymentTypeFilterOption = "All" | EmploymentType;
export type EmployeeSortOption = "name-asc" | "name-desc" | "newest" | "oldest";

interface EmployeeToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  specializationFilter: SpecializationFilterOption;
  onSpecializationChange: (s: SpecializationFilterOption) => void;
  availabilityFilter: AvailabilityFilterOption;
  onAvailabilityChange: (a: AvailabilityFilterOption) => void;
  employmentTypeFilter: EmploymentTypeFilterOption;
  onEmploymentTypeChange: (t: EmploymentTypeFilterOption) => void;
  sortOption: EmployeeSortOption;
  onSortOptionChange: (sort: EmployeeSortOption) => void;
  totalMatching: number;
  totalCount: number;
  onClearFilters: () => void;
}

export default function EmployeeToolbar({
  searchQuery,
  onSearchChange,
  specializationFilter,
  onSpecializationChange,
  availabilityFilter,
  onAvailabilityChange,
  employmentTypeFilter,
  onEmploymentTypeChange,
  sortOption,
  onSortOptionChange,
  totalMatching,
  totalCount,
  onClearFilters,
}: EmployeeToolbarProps) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    specializationFilter !== "All" ||
    availabilityFilter !== "All" ||
    employmentTypeFilter !== "All" ||
    sortOption !== "name-asc";

  return (
    <div className="bg-surface rounded-t-[var(--radius-lg)] border-b border-border p-4 sm:p-5 space-y-3.5">
      {/* Top row: Search + Results count + Clear */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <div className="relative flex items-center">
            <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
            <input
              type="text"
              placeholder="Search by name, ID, email, phone, specialization..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-ivory text-ink placeholder:text-slate-light text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-9 py-2 border border-border focus:border-periwinkle/40 focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all duration-150"
              style={{ fontFamily: "var(--font-body)" }}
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

        {/* Availability Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-ivory rounded-[var(--radius-md)] p-1 border border-border overflow-x-auto">
            {(["All", "Available", "Busy", "On Leave"] as AvailabilityFilterOption[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onAvailabilityChange(tab)}
                  className={`
                    px-3 py-1 text-[12.5px] font-medium rounded-[var(--radius-sm)] transition-all duration-150 whitespace-nowrap cursor-pointer
                    ${
                      availabilityFilter === tab
                        ? "bg-surface text-ink shadow-xs font-semibold"
                        : "text-slate hover:text-ink"
                    }
                  `}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* Results Count */}
          <div className="text-[12px] text-slate font-medium px-1.5 py-1 tabular-nums">
            Showing <span className="text-ink font-semibold">{totalMatching}</span> of{" "}
            <span className="text-ink font-semibold">{totalCount}</span>
          </div>
        </div>
      </div>

      {/* Second row: Specialization + Employment Type + Sort + Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Specialization Filter */}
          <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
            <Filter size={13} className="text-slate mr-2 flex-shrink-0" />
            <select
              aria-label="Filter by specialization"
              value={specializationFilter}
              onChange={(e) =>
                onSpecializationChange(e.target.value as SpecializationFilterOption)
              }
              className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <option value="All">All Specializations</option>
              {EMPLOYEE_SPECIALIZATIONS.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          {/* Employment Type Filter */}
          <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
            <select
              aria-label="Filter by employment type"
              value={employmentTypeFilter}
              onChange={(e) =>
                onEmploymentTypeChange(e.target.value as EmploymentTypeFilterOption)
              }
              className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <option value="All">All Employment Types</option>
              {EMPLOYMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
            <ArrowUpDown size={13} className="text-slate mr-2 flex-shrink-0" />
            <select
              aria-label="Sort employees"
              value={sortOption}
              onChange={(e) => onSortOptionChange(e.target.value as EmployeeSortOption)}
              className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-[12.5px] text-indigo hover:text-indigo-hover font-semibold px-2.5 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
