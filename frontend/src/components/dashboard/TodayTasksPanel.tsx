"use client";

import React, { useState, useMemo } from "react";
import { Clock, User } from "lucide-react";
import { todayTasks, type Task } from "@/data/mock-data";
import StatusBadge from "@/components/ui/StatusBadge";

type TaskFilter = "All" | "Pending" | "In Progress";

const taskFilters: TaskFilter[] = ["All", "Pending", "In Progress"];

export default function TodayTasksPanel() {
  const [filter, setFilter] = useState<TaskFilter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return todayTasks;
    return todayTasks.filter((t: Task) => t.status === filter);
  }, [filter]);

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 md:p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3
            className="text-ink text-[17px] font-semibold"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Today&apos;s Tasks
          </h3>
          <p className="text-slate text-[13px] mt-0.5">
            {filtered.length} task{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-ivory rounded-[var(--radius-md)] p-1 mb-4">
        {taskFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`
              flex-1 px-2.5 py-1.5 text-[12px] font-medium rounded-[var(--radius-sm)] transition-all duration-200
              ${
                filter === f
                  ? "bg-surface text-ink shadow-sm"
                  : "text-slate hover:text-ink"
              }
            `}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="flex-1 space-y-3 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-slate text-sm">No tasks match this filter.</p>
          </div>
        ) : (
          filtered.map((task) => (
            <div
              key={task.id}
              className="p-3.5 rounded-[var(--radius-md)] border border-border/60 hover:border-border hover:bg-ivory/40 transition-all duration-150"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-ink text-[13.5px] font-medium leading-snug" style={{ fontFamily: "var(--font-heading)" }}>
                  {task.name}
                </p>
                <StatusBadge status={task.priority} />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1.5 text-slate text-[12px]">
                  <User size={13} className="flex-shrink-0" />
                  <span>{task.assignee}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate text-[12px]">
                  <Clock size={13} className="flex-shrink-0" />
                  <span>{task.time}</span>
                </div>
              </div>

              <div className="mt-2">
                <StatusBadge status={task.status} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
