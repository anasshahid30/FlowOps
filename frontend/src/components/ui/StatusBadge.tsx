import React from "react";

export type BadgeVariant =
  | "Confirmed"
  | "Pending"
  | "Completed"
  | "Cancelled"
  | "In Progress"
  | "High"
  | "Medium"
  | "Low"
  | "Active"
  | "Inactive";

const variantStyles: Record<BadgeVariant, string> = {
  Confirmed: "bg-indigo-bg text-indigo",
  Pending: "bg-amber-bg text-amber",
  Completed: "bg-emerald-bg text-emerald",
  Cancelled: "bg-coral-bg text-coral",
  "In Progress": "bg-indigo-bg text-indigo",
  High: "bg-coral-bg text-coral",
  Medium: "bg-amber-bg text-amber",
  Low: "bg-emerald-bg text-emerald",
  Active: "bg-emerald-bg text-emerald",
  Inactive: "bg-slate-light/15 text-slate",
};

interface StatusBadgeProps {
  status: BadgeVariant;
  className?: string;
}

export default function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-pill)]
        text-[11.5px] font-semibold tracking-wide leading-snug
        ${variantStyles[status] || "bg-ivory text-slate"}
        ${className}
      `}
      style={{ fontFamily: "var(--font-heading)" }}
    >
      {status}
    </span>
  );
}
