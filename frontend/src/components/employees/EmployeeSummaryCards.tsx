"use client";

import React from "react";
import { Users, UserCheck, Clock, CalendarOff } from "lucide-react";
import type { Employee } from "@/data/employee-data";

interface EmployeeSummaryCardsProps {
  employees: Employee[];
}

export default function EmployeeSummaryCards({ employees }: EmployeeSummaryCardsProps) {
  const totalCount = employees.length;
  const availableCount = employees.filter((e) => e.availability === "Available").length;
  const busyCount = employees.filter((e) => e.availability === "Busy").length;
  const onLeaveCount = employees.filter((e) => e.availability === "On Leave").length;

  const cards = [
    {
      label: "Total Employees",
      value: totalCount,
      subtitle: "Active workforce directory",
      icon: Users,
      iconBg: "bg-indigo-bg text-indigo",
      accentText: "text-indigo",
    },
    {
      label: "Available",
      value: availableCount,
      subtitle:
        totalCount > 0
          ? `${Math.round((availableCount / totalCount) * 100)}% ready for dispatch`
          : "Ready for dispatch",
      icon: UserCheck,
      iconBg: "bg-emerald-bg text-emerald",
      accentText: "text-emerald",
    },
    {
      label: "Busy",
      value: busyCount,
      subtitle: "Currently on active jobs",
      icon: Clock,
      iconBg: "bg-amber-bg text-amber",
      accentText: "text-amber",
    },
    {
      label: "On Leave",
      value: onLeaveCount,
      subtitle: "Scheduled time off",
      icon: CalendarOff,
      iconBg: "bg-slate-light/15 text-slate",
      accentText: "text-slate",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border/80 hover:shadow-card-hover transition-all duration-200 shadow-card"
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-slate text-[13px] font-medium"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {card.label}
              </span>
              <div
                className={`w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center ${card.iconBg}`}
              >
                <Icon size={16} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {card.value}
              </span>
            </div>
            <p className="mt-2 text-[12px] text-slate-light">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
