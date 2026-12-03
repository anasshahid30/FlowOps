"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ClipboardList, Calendar, User, Hash } from "lucide-react";
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskRecord,
  type TaskFormData,
  type TaskPriority,
  type TaskStatus,
  type BookingOption,
  type EmployeeOption,
} from "@/data/task-data";

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: TaskRecord | null;
  bookings: BookingOption[];
  employees: EmployeeOption[];
  onSave: (data: TaskFormData) => Promise<{ success: boolean; error?: string }>;
}

export default function TaskFormModal({
  isOpen,
  onClose,
  initialData,
  bookings,
  employees,
  onSave,
}: TaskFormModalProps) {
  const isEditing = !!initialData;
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<TaskFormData>({
    booking_id: "",
    employee_id: null,
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    due_date: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setFormData({
          booking_id: initialData.booking_id,
          employee_id: initialData.employee_id,
          title: initialData.title,
          description: initialData.description,
          priority: initialData.priority,
          status: initialData.status,
          due_date: initialData.due_date,
        });
      } else {
        setFormData({
          booking_id: bookings[0]?.booking_id ?? "",
          employee_id: null,
          title: "",
          description: "",
          priority: "Medium",
          status: "Pending",
          due_date:
            bookings[0]?.booking_date || new Date().toISOString().split("T")[0],
        });
      }
      setErrors({});
      setGlobalError(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [initialData, isOpen, bookings]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    },
    [onClose, isSubmitting]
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

  const selectedBooking = bookings.find(
    (b) => b.booking_id === Number(formData.booking_id)
  );

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.title.trim() || formData.title.trim().length < 2) {
      errs.title = "Task title must be at least 2 characters";
    }
    if (!formData.description.trim()) {
      errs.description = "Description is required";
    }
    if (!formData.booking_id) {
      errs.booking_id = "Please select a related booking";
    }
    if (!formData.due_date) {
      errs.due_date = "Due date is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await onSave(formData);
      if (!result.success && result.error) {
        setGlobalError(result.error);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={() => !isSubmitting && onClose()}
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-xl bg-surface rounded-[var(--radius-xl)] shadow-modal border border-border z-10 overflow-hidden my-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="task-modal-title"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-ivory/50">
              <div>
                <h3
                  id="task-modal-title"
                  className="text-ink text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {isEditing ? "Edit Task" : "Add New Task"}
                </h3>
                <p className="text-slate text-xs mt-0.5">
                  {isEditing
                    ? `Updating task TSK-${initialData?.task_id}`
                    : "Create a task linked to an existing booking in MySQL"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {globalError && (
                <div className="p-3.5 rounded-[var(--radius-md)] bg-coral-bg border border-coral/30 text-coral text-xs font-medium">
                  {globalError}
                </div>
              )}

              {/* Task Title */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Task Title <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <ClipboardList
                    size={15}
                    className="absolute left-3.5 text-slate pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="e.g. Inspect AC compressor and refill refrigerant"
                    value={formData.title}
                    onChange={(e) => {
                      setFormData({ ...formData, title: e.target.value });
                      if (errors.title) setErrors({ ...errors, title: "" });
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                      errors.title
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  />
                </div>
                {errors.title && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.title}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Description <span className="text-coral">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the work scope, tools required, or customer instructions..."
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: "" });
                  }}
                  className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border outline-none transition-all resize-none ${
                    errors.description
                      ? "border-coral focus:ring-1 focus:ring-coral"
                      : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                  }`}
                />
                {errors.description && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.description}</p>
                )}
              </div>

              {/* Related Booking */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Related Booking <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <Hash size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <select
                    value={formData.booking_id}
                    onChange={(e) => {
                      const val = e.target.value ? Number(e.target.value) : "";
                      const matched = bookings.find((b) => b.booking_id === val);
                      setFormData({
                        ...formData,
                        booking_id: val,
                        due_date:
                          !isEditing && matched?.booking_date
                            ? matched.booking_date
                            : formData.due_date,
                      });
                      if (errors.booking_id) setErrors({ ...errors, booking_id: "" });
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3 py-2.5 border outline-none transition-all cursor-pointer ${
                      errors.booking_id
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  >
                    <option value="">Select a booking</option>
                    {bookings.map((b) => (
                      <option key={b.booking_id} value={b.booking_id}>
                        BK-{b.booking_id} — {b.customer_name} ({b.service_name})
                      </option>
                    ))}
                  </select>
                </div>
                {selectedBooking && (
                  <p className="text-[11.5px] text-slate mt-1.5">
                    Customer: <strong className="text-ink">{selectedBooking.customer_name}</strong>{" "}
                    • Service: <strong className="text-ink">{selectedBooking.service_name}</strong>{" "}
                    • Scheduled: <span className="tabular-nums">{selectedBooking.booking_date}</span>
                  </p>
                )}
                {errors.booking_id && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.booking_id}</p>
                )}
              </div>

              {/* Assigned Employee */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Assigned Employee{" "}
                  <span className="text-slate-light font-normal">(Optional)</span>
                </label>
                <div className="relative flex items-center">
                  <User size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <select
                    value={formData.employee_id === null ? "" : String(formData.employee_id)}
                    onChange={(e) => {
                      const val = e.target.value ? Number(e.target.value) : null;
                      setFormData({ ...formData, employee_id: val });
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

              {/* Priority, Status, Due Date */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value as TaskPriority })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all cursor-pointer"
                  >
                    {TASK_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as TaskStatus })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all cursor-pointer"
                  >
                    {TASK_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Due Date <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Calendar
                      size={14}
                      className="absolute left-3 text-slate pointer-events-none"
                    />
                    <input
                      type="date"
                      value={formData.due_date}
                      onChange={(e) => {
                        setFormData({ ...formData, due_date: e.target.value });
                        if (errors.due_date) setErrors({ ...errors, due_date: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13px] rounded-[var(--radius-md)] pl-8 pr-2.5 py-2.5 border outline-none transition-all ${
                        errors.due_date
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.due_date && (
                    <p className="text-coral text-[11px] mt-1 font-medium">{errors.due_date}</p>
                  )}
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border bg-ivory/50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] transition-colors border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo hover:bg-indigo-hover disabled:opacity-60 rounded-[var(--radius-md)] shadow-sm transition-all cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
