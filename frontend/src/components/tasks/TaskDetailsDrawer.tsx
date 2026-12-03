"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  Calendar,
  Hash,
  User,
  Wrench,
  MapPin,
  Edit3,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import {
  TASK_STATUSES,
  isTaskOverdue,
  type TaskRecord,
  type TaskStatus,
  type EmployeeOption,
} from "@/data/task-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface TaskDetailsDrawerProps {
  task: TaskRecord | null;
  isOpen: boolean;
  employees: EmployeeOption[];
  onClose: () => void;
  onEdit: (task: TaskRecord) => void;
  onDelete: (task: TaskRecord) => void;
  onStatusChange: (taskId: number, status: TaskStatus) => void;
  onAssignEmployee: (taskId: number, employeeId: number | null) => void;
}

function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function TaskDetailsDrawer({
  task,
  isOpen,
  employees,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
  onAssignEmployee,
}: TaskDetailsDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!task) return null;

  const overdue = isTaskOverdue(task);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-lg bg-surface shadow-modal h-full flex flex-col z-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Task Details"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50 sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <span
                  className="text-slate text-xs font-semibold uppercase tracking-wider tabular-nums"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Task TSK-{task.task_id}
                </span>
                {overdue && (
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-pill)] bg-coral-bg text-coral text-[11px] font-semibold"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <AlertTriangle size={11} />
                    Overdue
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 p-6 space-y-6">
              {/* Title & Actions */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <StatusBadge status={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
                <h3
                  className="text-ink text-xl font-bold leading-snug"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {task.title}
                </h3>
                <p className="text-slate text-sm mt-2 leading-relaxed">
                  {task.description}
                </p>

                <div className="flex items-center gap-2 mt-4">
                  <button
                    type="button"
                    onClick={() => onEdit(task)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-lavender/50 text-indigo hover:text-indigo-hover text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors cursor-pointer"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Edit3 size={13} />
                    Edit Task
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(task)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-coral-bg text-slate hover:text-coral text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors cursor-pointer"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>

              {/* Status Switcher */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-2.5 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Task Status
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {TASK_STATUSES.map((s) => {
                    const isSelected = task.status === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          if (!isSelected) onStatusChange(task.task_id, s);
                        }}
                        className={`
                          py-2 px-3 rounded-[var(--radius-md)] border text-xs font-semibold transition-all cursor-pointer
                          ${
                            isSelected
                              ? "bg-indigo-bg border-indigo/40 text-indigo shadow-xs"
                              : "bg-ivory border-border text-slate hover:text-ink hover:bg-surface"
                          }
                        `}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Employee Assignment */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-2.5 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Assigned Employee
                </h4>
                <div className="relative flex items-center">
                  <User size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <select
                    aria-label="Assign employee"
                    value={task.employee_id === null ? "" : String(task.employee_id)}
                    onChange={(e) => {
                      const val = e.target.value ? Number(e.target.value) : null;
                      onAssignEmployee(task.task_id, val);
                    }}
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all cursor-pointer"
                  >
                    <option value="">Unassigned</option>
                    {employees.map((emp) => (
                      <option key={emp.employee_id} value={emp.employee_id}>
                        {emp.full_name} — {emp.specialization} ({emp.availability})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Related Booking & Schedule */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Related Booking & Schedule
                </h4>
                <div className="space-y-3 bg-ivory/60 rounded-[var(--radius-lg)] p-4 border border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <Hash size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Booking ID</p>
                      <p className="text-ink font-semibold tabular-nums">
                        BK-{task.booking_id}
                      </p>
                    </div>
                  </div>

                  {task.customer_name && (
                    <div className="flex items-center gap-3 text-sm">
                      <User size={16} className="text-slate flex-shrink-0" />
                      <div>
                        <p className="text-[11px] text-slate-light">Customer</p>
                        <p className="text-ink font-medium">{task.customer_name}</p>
                      </div>
                    </div>
                  )}

                  {task.service_name && (
                    <div className="flex items-center gap-3 text-sm">
                      <Wrench size={16} className="text-slate flex-shrink-0" />
                      <div>
                        <p className="text-[11px] text-slate-light">Service</p>
                        <p className="text-ink font-medium">{task.service_name}</p>
                      </div>
                    </div>
                  )}

                  {task.service_address && (
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin size={16} className="text-slate flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] text-slate-light">Service Address</p>
                        <p className="text-ink font-medium">{task.service_address}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Due Date</p>
                      <p
                        className={`font-medium tabular-nums ${
                          overdue ? "text-coral font-semibold" : "text-ink"
                        }`}
                      >
                        {formatDate(task.due_date)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border bg-ivory/50 flex items-center justify-end sticky bottom-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] transition-colors border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
