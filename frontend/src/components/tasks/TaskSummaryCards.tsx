"use client";

import React from "react";
import {
  ClipboardList,
  Clock,
  Loader2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { isTaskOverdue, type TaskRecord } from "@/data/task-data";

interface TaskSummaryCardsProps {
  tasks: TaskRecord[];
}

export default function TaskSummaryCards({ tasks }: TaskSummaryCardsProps) {
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "In Progress").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const overdueCount = tasks.filter((t) => isTaskOverdue(t)).length;

  const cards = [
    {
      label: "Total Tasks",
      value: totalCount,
      subtitle: "All operational tasks",
      icon: ClipboardList,
      iconBg: "bg-indigo-bg text-indigo",
    },
    {
      label: "Pending",
      value: pendingCount,
      subtitle: "Awaiting start",
      icon: Clock,
      iconBg: "bg-amber-bg text-amber",
    },
    {
      label: "In Progress",
      value: inProgressCount,
      subtitle: "Currently active",
      icon: Loader2,
      iconBg: "bg-lavender text-periwinkle",
    },
    {
      label: "Completed",
      value: completedCount,
      subtitle:
        totalCount > 0
          ? `${Math.round((completedCount / totalCount) * 100)}% completion rate`
          : "Finished jobs",
      icon: CheckCircle2,
      iconBg: "bg-emerald-bg text-emerald",
    },
    {
      label: "Overdue",
      value: overdueCount,
      subtitle: overdueCount > 0 ? "Past due date" : "All on schedule",
      icon: AlertTriangle,
      iconBg: "bg-coral-bg text-coral",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-surface rounded-[var(--radius-lg)] border border-border p-4 sm:p-5 hover:shadow-card-hover transition-all duration-200 shadow-card"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span
                className="text-slate text-[12.5px] font-medium"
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
            <div
              className="text-ink text-2xl font-bold tracking-tight tabular-nums"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {card.value}
            </div>
            <p className="mt-1.5 text-[11.5px] text-slate-light truncate">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
