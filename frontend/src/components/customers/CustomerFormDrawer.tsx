"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, MapPin, Building, ShieldCheck } from "lucide-react";
import type { Customer } from "@/data/customer-data";

export interface CustomerFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  status: "Active" | "Inactive";
}

interface CustomerFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Customer | null;
  onSave: (data: CustomerFormData) => { success: boolean; error?: string };
}

export default function CustomerFormDrawer({
  isOpen,
  onClose,
  initialData,
  onSave,
}: CustomerFormDrawerProps) {
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<CustomerFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "Lahore",
    status: "Active",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Sync form data on open/initialData change
  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setFormData({
          name: initialData.name,
          email: initialData.email,
          phone: initialData.phone,
          address: initialData.address,
          city: initialData.city || "Lahore",
          status: initialData.status,
        });
      } else {
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "Lahore",
          status: "Active",
        });
      }
      setErrors({});
      setGlobalError(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [initialData, isOpen]);

  // Handle escape key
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
        errs.email = "Please enter a valid email (e.g. name@example.pk)";
      }
    }

    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else {
      // Basic phone format check: must contain at least 7 digits
      const digits = formData.phone.replace(/\D/g, "");
      if (digits.length < 8) {
        errs.phone = "Please enter a valid phone number (e.g. +92 300 1234567)";
      }
    }

    if (!formData.address.trim()) {
      errs.address = "Street address or area is required";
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-lg bg-surface shadow-modal h-full flex flex-col z-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-drawer-title"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50">
              <div>
                <h3
                  id="customer-drawer-title"
                  className="text-ink text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {isEditing ? "Edit Customer Profile" : "Add New Customer"}
                </h3>
                <p className="text-slate text-xs mt-0.5">
                  {isEditing
                    ? `Updating details for ${initialData?.id}`
                    : "Fill in contact details to create a customer record"}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate hover:text-ink rounded-[var(--radius-sm)] hover:bg-surface transition-colors"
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
                    placeholder="e.g. Zaid Khan"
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

              {/* Email */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Email Address <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <Mail size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <input
                    type="email"
                    placeholder="e.g. zaid.khan@example.pk"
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

              {/* Phone Number */}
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
                    placeholder="e.g. +92 300 7654321"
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

              {/* Address */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Address / Area <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-start">
                  <MapPin size={15} className="absolute left-3.5 top-3 text-slate pointer-events-none" />
                  <textarea
                    rows={2}
                    placeholder="e.g. House 14-B, Sector H, Phase 5, DHA"
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: "" });
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2 border outline-none transition-all resize-none ${
                      errors.address
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.address}</p>
                )}
              </div>

              {/* City */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  City
                </label>
                <div className="relative flex items-center">
                  <Building size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Lahore"
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Customer Status
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "Active" })}
                    className={`py-2 px-3 text-xs font-semibold rounded-[var(--radius-md)] border flex items-center justify-center gap-1.5 transition-all ${
                      formData.status === "Active"
                        ? "bg-emerald-bg border-emerald text-emerald shadow-xs"
                        : "bg-ivory border-border text-slate hover:text-ink"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <ShieldCheck size={14} />
                    Active
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "Inactive" })}
                    className={`py-2 px-3 text-xs font-semibold rounded-[var(--radius-md)] border flex items-center justify-center gap-1.5 transition-all ${
                      formData.status === "Inactive"
                        ? "bg-slate-light/15 border-slate text-slate shadow-xs"
                        : "bg-ivory border-border text-slate hover:text-ink"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </form>

            {/* Footer Actions */}
            <div className="p-6 border-t border-border bg-ivory/50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate hover:text-ink hover:bg-surface rounded-[var(--radius-md)] transition-colors border border-border"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo hover:bg-indigo-hover rounded-[var(--radius-md)] shadow-sm transition-all"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isEditing ? "Save Changes" : "Create Customer"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
