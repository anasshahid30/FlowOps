"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit3,
  Briefcase,
  Wrench,
  FileText,
  ClipboardList,
} from "lucide-react";
import type { Employee, EmployeeAvailability } from "@/data/employee-data";
import EmployeeStatusBadge from "./EmployeeStatusBadge";
import EmployeeStatusSelector from "./EmployeeStatusSelector";

interface EmployeeDetailsDrawerProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (employee: Employee) => void;
  onAvailabilityChange: (employeeId: string, availability: EmployeeAvailability) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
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

export default function EmployeeDetailsDrawer({
  employee,
  isOpen,
  onClose,
  onEdit,
  onAvailabilityChange,
}: EmployeeDetailsDrawerProps) {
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

  if (!employee) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.26,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="relative w-full max-w-lg bg-surface shadow-modal h-full flex flex-col z-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Employee Profile Details"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50 sticky top-0 z-10">
              <span
                className="text-slate text-xs font-semibold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Employee Profile
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Profile Overview */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-14 h-14 rounded-full bg-indigo-bg text-indigo flex items-center justify-center font-bold text-lg flex-shrink-0"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {getInitials(employee.name)}
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="text-ink text-xl font-bold truncate"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {employee.name}
                    </h3>
                    <p className="text-slate text-xs mt-0.5 truncate">
                      {employee.jobTitle} •{" "}
                      <span className="tabular-nums font-medium">{employee.id}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <EmployeeStatusBadge availability={employee.availability} />
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-pill)] bg-ivory text-slate text-[11.5px] font-medium border border-border"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {employee.specialization}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onEdit(employee)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory hover:bg-lavender/50 text-indigo hover:text-indigo-hover text-xs font-semibold rounded-[var(--radius-md)] border border-border transition-colors flex-shrink-0 cursor-pointer"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <Edit3 size={13} />
                  Edit Employee
                </button>
              </div>
            </div>

            {/* Content Details */}
            <div className="flex-1 p-6 space-y-6">
              {/* Availability Management */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-2.5 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Availability Status
                </h4>
                <EmployeeStatusSelector
                  value={employee.availability}
                  onChange={(status) => onAvailabilityChange(employee.id, status)}
                />
              </div>

              {/* Contact & Role Details */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Workforce Details
                </h4>
                <div className="space-y-3 bg-ivory/60 rounded-[var(--radius-lg)] p-4 border border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-slate flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-light">Email</p>
                      <a
                        href={`mailto:${employee.email}`}
                        className="text-ink font-medium hover:text-indigo transition-colors break-all"
                      >
                        {employee.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Phone</p>
                      <p className="text-ink font-medium tabular-nums">{employee.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Wrench size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Specialization</p>
                      <p className="text-ink font-medium">{employee.specialization}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Briefcase size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Employment Type</p>
                      <p className="text-ink font-medium">{employee.employmentType}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-slate flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-light">Joining Date</p>
                      <p className="text-ink font-medium tabular-nums">
                        {formatDate(employee.joiningDate)}
                      </p>
                    </div>
                  </div>

                  {employee.address && (
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin size={16} className="text-slate flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] text-slate-light">Address</p>
                        <p className="text-ink font-medium">{employee.address}</p>
                      </div>
                    </div>
                  )}

                  {employee.notes && (
                    <div className="flex items-start gap-3 text-sm">
                      <FileText size={16} className="text-slate flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] text-slate-light">Notes</p>
                        <p className="text-ink font-normal text-[13px] leading-relaxed">
                          {employee.notes}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Assigned Tasks */}
              <div>
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-3 text-slate-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Assigned Tasks
                </h4>
                <div className="p-6 rounded-[var(--radius-md)] bg-ivory/40 border border-border text-center">
                  <ClipboardList size={24} className="text-slate-light mx-auto mb-2" />
                  <p className="text-slate text-xs font-medium">No tasks assigned yet.</p>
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
