"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className={`
              pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-[var(--radius-lg)]
              shadow-dropdown border text-[13.5px] font-medium max-w-md
              ${
                toast.type === "success"
                  ? "bg-surface border-emerald/30 text-ink"
                  : toast.type === "error"
                  ? "bg-surface border-coral/30 text-ink"
                  : "bg-surface border-border text-ink"
              }
            `}
          >
            {toast.type === "success" && (
              <CheckCircle2 size={18} className="text-emerald flex-shrink-0" />
            )}
            {toast.type === "error" && (
              <AlertCircle size={18} className="text-coral flex-shrink-0" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              onClick={onDismiss}
              className="p-1 text-slate hover:text-ink rounded-[var(--radius-sm)] transition-colors -mr-1"
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
