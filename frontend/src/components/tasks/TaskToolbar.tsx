"use client";

import React from "react";
import { Search, X, Filter, AlertTriangle } from "lucide-react";
import {
  TASK_PRIORITIES,
  type TaskPriority,
  type EmployeeOption,
} from "@/data/task-data";

export type PriorityFilterOption = "All" | TaskPriority;

interface TaskToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  priorityFilter: PriorityFilterOption;
  onPriorityChange: (p: PriorityFilterOption) => void;
  employeeFilter: string;
  onEmployeeChange: (empId: string) => void;
  overdueOnly: boolean;
  onOverdueOnlyChange: (val: boolean) => void;
  employees: EmployeeOption[];
  totalMatching: number;
  totalCount: number;
  onClearFilters: () => void;
}

export default function TaskToolbar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  employeeFilter,
  onEmployeeChange,
  overdueOnly,
  onOverdueOnlyChange,
  employees,
  totalMatching,
  totalCount,
  onClearFilters,
}: TaskToolbarProps) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    priorityFilter !== "All" ||
    employeeFilter !== "All" ||
    overdueOnly;

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-4 sm:p-5 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-card">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-slate pointer-events-none" />
          <input
            type="text"
            placeholder="Search by task title, booking ID, customer, employee..."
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
        {/* Priority */}
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
          <Filter size={13} className="text-slate mr-2 flex-shrink-0" />
          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value as PriorityFilterOption)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <option value="All">All Priorities</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>
        </div>

        {/* Employee */}
        <div className="relative flex items-center bg-ivory rounded-[var(--radius-md)] border border-border px-2.5 py-1.5">
          <select
            aria-label="Filter by employee"
            value={employeeFilter}
            onChange={(e) => onEmployeeChange(e.target.value)}
            className="bg-transparent text-[12.5px] font-medium text-ink outline-none cursor-pointer pr-1 max-w-[180px]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <option value="All">All Employees</option>
            <option value="unassigned">Unassigned Only</option>
            {employees.map((emp) => (
              <option key={emp.employee_id} value={String(emp.employee_id)}>
                {emp.full_name}
              </option>
            ))}
          </select>
        </div>

        {/* Overdue Toggle */}
        <button
          type="button"
          onClick={() => onOverdueOnlyChange(!overdueOnly)}
          className={`
            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] border text-[12.5px] font-semibold transition-all cursor-pointer
            ${
              overdueOnly
                ? "bg-coral-bg border-coral/40 text-coral"
                : "bg-ivory border-border text-slate hover:text-ink"
            }
          `}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <AlertTriangle size={13} />
          Overdue
        </button>

        {/* Count */}
        <div className="text-[12px] text-slate font-medium px-1.5 py-1 tabular-nums">
          <span className="text-ink font-semibold">{totalMatching}</span> of{" "}
          <span className="text-ink font-semibold">{totalCount}</span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-[12.5px] text-indigo hover:text-indigo-hover font-semibold px-2.5 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
