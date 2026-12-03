"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import type { TaskRecord } from "@/data/task-data";

interface DeleteTaskDialogProps {
  task: TaskRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmDelete: (taskId: number) => void;
}

export default function DeleteTaskDialog({
  task,
  isOpen,
  onClose,
  onConfirmDelete,
}: DeleteTaskDialogProps) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-md bg-surface rounded-[var(--radius-xl)] shadow-modal border border-border p-6 z-10 overflow-hidden"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-task-title"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-ivory transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={16} />
            </button>

            <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-coral-bg text-coral flex items-center justify-center mb-4">
              <Trash2 size={24} />
            </div>

            <h3
              id="delete-task-title"
              className="text-ink text-lg font-bold mb-1.5"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Delete this task?
            </h3>

            <p className="text-slate text-sm leading-relaxed mb-2">
              This will permanently remove{" "}
              <strong className="text-ink font-semibold">{task.title}</strong> (
              <span className="tabular-nums">TSK-{task.task_id}</span>) from the database.
            </p>

            <p className="text-slate-light text-xs mb-6">
              The linked booking (BK-{task.booking_id}) will remain intact.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-md)] transition-colors border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  onConfirmDelete(task.task_id);
                  onClose();
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-coral hover:bg-coral/90 rounded-[var(--radius-md)] transition-colors shadow-xs cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Delete Task
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
