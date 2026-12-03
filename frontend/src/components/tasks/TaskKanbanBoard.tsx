"use client";

import React, { useState } from "react";
import {
  Calendar,
  User,
  Hash,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";
import {
  TASK_STATUSES,
  isTaskOverdue,
  type TaskRecord,
  type TaskStatus,
  type TaskPriority,
} from "@/data/task-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface TaskKanbanBoardProps {
  tasks: TaskRecord[];
  onViewTask: (task: TaskRecord) => void;
  onMoveStatus: (taskId: number, newStatus: TaskStatus) => void;
}

const columnMeta: Record<
  TaskStatus,
  { accent: string; dot: string; bg: string }
> = {
  Pending: {
    accent: "border-t-amber",
    dot: "bg-amber",
    bg: "bg-amber-bg/50",
  },
  "In Progress": {
    accent: "border-t-periwinkle",
    dot: "bg-periwinkle",
    bg: "bg-indigo-bg/50",
  },
  Completed: {
    accent: "border-t-emerald",
    dot: "bg-emerald",
    bg: "bg-emerald-bg/50",
  },
};

const priorityStyles: Record<TaskPriority, string> = {
  High: "bg-coral-bg text-coral",
  Medium: "bg-amber-bg text-amber",
  Low: "bg-emerald-bg text-emerald",
};

function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function TaskKanbanBoard({
  tasks,
  onViewTask,
  onMoveStatus,
}: TaskKanbanBoardProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<number | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
      {TASK_STATUSES.map((columnStatus) => {
        const columnTasks = tasks.filter((t) => t.status === columnStatus);
        const meta = columnMeta[columnStatus];
        const isDragTarget = dragOverColumn === columnStatus;

        return (
          <div
            key={columnStatus}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverColumn(columnStatus);
            }}
            onDragLeave={() => setDragOverColumn(null)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOverColumn(null);
              if (draggedTaskId !== null) {
                const task = tasks.find((t) => t.task_id === draggedTaskId);
                if (task && task.status !== columnStatus) {
                  onMoveStatus(draggedTaskId, columnStatus);
                }
                setDraggedTaskId(null);
              }
            }}
            className={`
              bg-surface rounded-[var(--radius-lg)] border border-border border-t-[3px]
              ${meta.accent} shadow-card transition-all duration-150
              ${isDragTarget ? "ring-2 ring-periwinkle/40 bg-lavender/20" : ""}
            `}
          >
            {/* Column Header */}
            <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                <h3
                  className="text-ink text-sm font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {columnStatus}
                </h3>
              </div>
              <span
                className="px-2 py-0.5 rounded-[var(--radius-pill)] bg-ivory border border-border text-ink text-xs font-semibold tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {columnTasks.length}
              </span>
            </div>

            {/* Column Cards */}
            <div className="p-3 space-y-3 min-h-[260px] max-h-[680px] overflow-y-auto">
              {columnTasks.length === 0 ? (
                <div className="py-12 px-4 text-center">
                  <ClipboardList size={22} className="text-slate-light mx-auto mb-2" />
                  <p className="text-slate text-xs font-medium">
                    No {columnStatus.toLowerCase()} tasks
                  </p>
                </div>
              ) : (
                columnTasks.map((task) => {
                  const overdue = isTaskOverdue(task);
                  const statusIdx = TASK_STATUSES.indexOf(task.status);
                  const prevStatus = statusIdx > 0 ? TASK_STATUSES[statusIdx - 1] : null;
                  const nextStatus =
                    statusIdx < TASK_STATUSES.length - 1
                      ? TASK_STATUSES[statusIdx + 1]
                      : null;

                  return (
                    <div
                      key={task.task_id}
                      draggable
                      onDragStart={() => setDraggedTaskId(task.task_id)}
                      onDragEnd={() => {
                        setDraggedTaskId(null);
                        setDragOverColumn(null);
                      }}
                      onClick={() => onViewTask(task)}
                      className="group bg-ivory/60 hover:bg-surface rounded-[var(--radius-md)] border border-border hover:border-periwinkle/40 p-3.5 transition-all duration-150 cursor-pointer shadow-xs hover:shadow-card"
                    >
                      {/* Top row: Priority + Status + Overdue */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-[var(--radius-pill)] text-[11px] font-semibold ${
                              priorityStyles[task.priority]
                            }`}
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {task.priority}
                          </span>
                          {overdue && (
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-pill)] bg-coral-bg text-coral text-[10.5px] font-semibold"
                              style={{ fontFamily: "var(--font-heading)" }}
                            >
                              <AlertTriangle size={10} />
                              Overdue
                            </span>
                          )}
                        </div>
                        <StatusBadge status={task.status} />
                      </div>

                      {/* Title */}
                      <h4
                        className="text-ink font-semibold text-[13.5px] leading-snug group-hover:text-indigo transition-colors line-clamp-2 mb-2.5"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {task.title}
                      </h4>

                      {/* Booking & Customer */}
                      <div className="space-y-1 text-[12px] text-slate mb-3">
                        <div className="flex items-center gap-1.5">
                          <Hash size={12} className="text-slate-light flex-shrink-0" />
                          <span className="font-semibold text-ink tabular-nums">
                            BK-{task.booking_id}
                          </span>
                          {task.customer_name && (
                            <span className="truncate">• {task.customer_name}</span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <User size={12} className="text-slate-light flex-shrink-0" />
                            <span
                              className={`truncate ${
                                task.employee_id ? "text-ink font-medium" : "text-slate-light italic"
                              }`}
                            >
                              {task.employee_name || "Unassigned"}
                            </span>
                          </span>

                          <span
                            className={`inline-flex items-center gap-1 tabular-nums flex-shrink-0 ${
                              overdue ? "text-coral font-semibold" : "text-slate"
                            }`}
                          >
                            <Calendar size={12} />
                            {formatDate(task.due_date)}
                          </span>
                        </div>
                      </div>

                      {/* Quick Status Move Controls */}
                      <div
                        className="pt-2.5 border-t border-border/70 flex items-center justify-between gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {prevStatus ? (
                          <button
                            type="button"
                            onClick={() => onMoveStatus(task.task_id, prevStatus)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate hover:text-ink px-2 py-1 rounded-[var(--radius-sm)] hover:bg-ivory transition-colors cursor-pointer"
                            style={{ fontFamily: "var(--font-heading)" }}
                            title={`Move to ${prevStatus}`}
                          >
                            <ArrowLeft size={11} />
                            {prevStatus}
                          </button>
                        ) : (
                          <span />
                        )}

                        {nextStatus && (
                          <button
                            type="button"
                            onClick={() => onMoveStatus(task.task_id, nextStatus)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo hover:text-indigo-hover px-2 py-1 rounded-[var(--radius-sm)] hover:bg-lavender/50 transition-colors cursor-pointer"
                            style={{ fontFamily: "var(--font-heading)" }}
                            title={`Move to ${nextStatus}`}
                          >
                            {nextStatus}
                            <ArrowRight size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
