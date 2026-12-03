import React from "react";
import type { EmployeeAvailability } from "@/data/employee-data";

const availabilityStyles: Record<
  EmployeeAvailability,
  { badge: string; dot: string }
> = {
  Available: {
    badge: "bg-emerald-bg text-emerald",
    dot: "bg-emerald",
  },
  Busy: {
    badge: "bg-amber-bg text-amber",
    dot: "bg-amber",
  },
  "On Leave": {
    badge: "bg-slate-light/15 text-slate",
    dot: "bg-slate",
  },
};

interface EmployeeStatusBadgeProps {
  availability: EmployeeAvailability;
  className?: string;
}

export default function EmployeeStatusBadge({
  availability,
  className = "",
}: EmployeeStatusBadgeProps) {
  const style = availabilityStyles[availability] || availabilityStyles["On Leave"];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[var(--radius-pill)]
        text-[11.5px] font-semibold tracking-wide leading-snug
        ${style.badge}
        ${className}
      `}
      style={{ fontFamily: "var(--font-heading)" }}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dot}`} />
      {availability}
    </span>
  );
}
