"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  User,
  Mail,
  Phone,
  Briefcase,
  Wrench,
  Calendar,
  MapPin,
  FileText,
} from "lucide-react";
import {
  EMPLOYEE_SPECIALIZATIONS,
  EMPLOYMENT_TYPES,
  type Employee,
  type EmployeeFormData,
  type EmployeeSpecialization,
  type EmploymentType,
} from "@/data/employee-data";
import EmployeeStatusSelector from "./EmployeeStatusSelector";

interface EmployeeFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Employee | null;
  onSave: (data: EmployeeFormData) => { success: boolean; error?: string };
}

function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

export default function EmployeeForm({
  isOpen,
  onClose,
  initialData,
  onSave,
}: EmployeeFormProps) {
  const isEditing = !!initialData;
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<EmployeeFormData>({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    jobTitle: "",
    employmentType: "",
    joiningDate: "",
    availability: "Available",
    address: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setFormData({
          name: initialData.name,
          email: initialData.email,
          phone: initialData.phone,
          specialization: initialData.specialization,
          jobTitle: initialData.jobTitle,
          employmentType: initialData.employmentType,
          joiningDate: initialData.joiningDate,
          availability: initialData.availability,
          address: initialData.address || "",
          notes: initialData.notes || "",
        });
      } else {
        setFormData({
          name: "",
          email: "",
          phone: "",
          specialization: "",
          jobTitle: "",
          employmentType: "",
          joiningDate: getTodayDateString(),
          availability: "Available",
          address: "",
          notes: "",
        });
      }
      setErrors({});
      setGlobalError(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [initialData, isOpen]);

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

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errs.email = "Please enter a valid email (e.g. name@flowops.example.pk)";
      }
    }

    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else {
      const digits = formData.phone.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) {
        errs.phone = "Please enter a valid phone number (e.g. +92 300 1234567)";
      }
    }

    if (!formData.specialization) {
      errs.specialization = "Please select a specialization";
    }

    if (!formData.jobTitle.trim()) {
      errs.jobTitle = "Job title is required";
    }

    if (!formData.employmentType) {
      errs.employmentType = "Please select an employment type";
    }

    if (!formData.joiningDate) {
      errs.joiningDate = "Joining date is required";
    } else {
      const joining = new Date(formData.joiningDate + "T00:00:00");
      const todayEnd = new Date();
      todayEnd.setHours(23, 59, 59, 999);
      if (Number.isNaN(joining.getTime())) {
        errs.joiningDate = "Please enter a valid date";
      } else if (joining > todayEnd) {
        errs.joiningDate = "Joining date cannot be in the future";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    if (!validate()) return;

    const result = onSave(formData);
    if (!result.success && result.error) {
      setGlobalError(result.error);
    }
  };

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
            aria-labelledby="employee-drawer-title"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50 sticky top-0 z-10">
              <div>
                <h3
                  id="employee-drawer-title"
                  className="text-ink text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {isEditing ? "Edit Employee Profile" : "Add New Employee"}
                </h3>
                <p className="text-slate text-xs mt-0.5">
                  {isEditing
                    ? `Updating workforce record for ${initialData?.id}`
                    : "Add a team member to your service workforce"}
                </p>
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

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-4">
              {globalError && (
                <div className="p-3.5 rounded-[var(--radius-md)] bg-coral-bg border border-coral/30 text-coral text-xs font-medium">
                  {globalError}
                </div>
              )}

              {/* Full Name */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Full Name <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <User size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g. Salman Tariq"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                      errors.name
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.name}</p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Email <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Mail size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                    <input
                      type="email"
                      placeholder="name@flowops.example.pk"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                        errors.email
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-coral text-[11px] mt-1 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Phone Number <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                    <input
                      type="text"
                      placeholder="+92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                        errors.phone
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-coral text-[11px] mt-1 font-medium">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Specialization & Job Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Specialization <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Wrench size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                    <select
                      value={formData.specialization}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          specialization: e.target.value as EmployeeSpecialization | "",
                        });
                        if (errors.specialization) {
                          setErrors({ ...errors, specialization: "" });
                        }
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3 py-2.5 border outline-none transition-all cursor-pointer ${
                        errors.specialization
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    >
                      <option value="">Select specialization</option>
                      {EMPLOYEE_SPECIALIZATIONS.map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.specialization && (
                    <p className="text-coral text-[11px] mt-1 font-medium">
                      {errors.specialization}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Job Title <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Briefcase
                      size={15}
                      className="absolute left-3.5 text-slate pointer-events-none"
                    />
                    <input
                      type="text"
                      placeholder="e.g. Senior HVAC Technician"
                      value={formData.jobTitle}
                      onChange={(e) => {
                        setFormData({ ...formData, jobTitle: e.target.value });
                        if (errors.jobTitle) setErrors({ ...errors, jobTitle: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                        errors.jobTitle
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.jobTitle && (
                    <p className="text-coral text-[11px] mt-1 font-medium">{errors.jobTitle}</p>
                  )}
                </div>
              </div>

              {/* Employment Type & Joining Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Employment Type <span className="text-coral">*</span>
                  </label>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        employmentType: e.target.value as EmploymentType | "",
                      });
                      if (errors.employmentType) {
                        setErrors({ ...errors, employmentType: "" });
                      }
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] px-3.5 py-2.5 border outline-none transition-all cursor-pointer ${
                      errors.employmentType
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  >
                    <option value="">Select type</option>
                    {EMPLOYMENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.employmentType && (
                    <p className="text-coral text-[11px] mt-1 font-medium">
                      {errors.employmentType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Joining Date <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Calendar
                      size={15}
                      className="absolute left-3.5 text-slate pointer-events-none"
                    />
                    <input
                      type="date"
                      max={getTodayDateString()}
                      value={formData.joiningDate}
                      onChange={(e) => {
                        setFormData({ ...formData, joiningDate: e.target.value });
                        if (errors.joiningDate) setErrors({ ...errors, joiningDate: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all ${
                        errors.joiningDate
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.joiningDate && (
                    <p className="text-coral text-[11px] mt-1 font-medium">
                      {errors.joiningDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Availability */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Availability <span className="text-coral">*</span>
                </label>
                <EmployeeStatusSelector
                  value={formData.availability}
                  onChange={(availability) => setFormData({ ...formData, availability })}
                />
              </div>

              {/* Address (Optional) */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Address <span className="text-slate-light font-normal">(Optional)</span>
                </label>
                <div className="relative flex items-center">
                  <MapPin size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g. Street 4, Cavalry Ground, Lahore"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Notes (Optional) */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Notes <span className="text-slate-light font-normal">(Optional)</span>
                </label>
                <div className="relative flex items-start">
                  <FileText
                    size={15}
                    className="absolute left-3.5 top-3 text-slate pointer-events-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Certifications, shift preferences, or equipment notes..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all resize-none"
                  />
                </div>
              </div>
            </form>

            {/* Footer Actions */}
            <div className="p-6 border-t border-border bg-ivory/50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] transition-colors border border-border cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo hover:bg-indigo-hover rounded-[var(--radius-md)] shadow-sm transition-all cursor-pointer"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isEditing ? "Save Changes" : "Add Employee"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
