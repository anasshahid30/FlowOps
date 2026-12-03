"use client";

import React from "react";
import { Check } from "lucide-react";
import {
  EMPLOYEE_AVAILABILITIES,
  type EmployeeAvailability,
} from "@/data/employee-data";

interface EmployeeStatusSelectorProps {
  value: EmployeeAvailability;
  onChange: (status: EmployeeAvailability) => void;
  size?: "sm" | "md";
}

const activeStyles: Record<EmployeeAvailability, string> = {
  Available: "bg-emerald-bg border-emerald/40 text-emerald shadow-xs",
  Busy: "bg-amber-bg border-amber/40 text-amber shadow-xs",
  "On Leave": "bg-slate-light/15 border-slate/40 text-slate shadow-xs",
};

const dotColors: Record<EmployeeAvailability, string> = {
  Available: "bg-emerald",
  Busy: "bg-amber",
  "On Leave": "bg-slate",
};

export default function EmployeeStatusSelector({
  value,
  onChange,
  size = "md",
}: EmployeeStatusSelectorProps) {
  return (
    <div
      className="grid grid-cols-3 gap-2"
      role="radiogroup"
      aria-label="Employee availability"
    >
      {EMPLOYEE_AVAILABILITIES.map((status) => {
        const isSelected = value === status;
        return (
          <button
            key={status}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => {
              if (!isSelected) onChange(status);
            }}
            className={`
              flex items-center justify-center gap-1.5 rounded-[var(--radius-md)] border
              font-semibold transition-all duration-200 cursor-pointer
              ${size === "sm" ? "py-1.5 px-2.5 text-[11.5px]" : "py-2 px-3 text-xs"}
              ${
                isSelected
                  ? activeStyles[status]
                  : "bg-ivory border-border text-slate hover:text-ink hover:bg-surface"
              }
            `}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotColors[status]}`} />
            <span className="truncate">{status}</span>
            {isSelected && <Check size={12} className="flex-shrink-0" />}
          </button>
        );
      })}
    </div>
  );
}
