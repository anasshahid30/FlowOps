"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wrench, Layers, FileText, Banknote, Clock, ShieldCheck } from "lucide-react";
import type { Service, ServiceCategory } from "@/data/service-data";
import { SERVICE_CATEGORIES } from "@/data/service-data";

export interface ServiceFormData {
  name: string;
  category: ServiceCategory;
  description: string;
  price: number;
  durationMinutes: number;
  status: "Active" | "Inactive";
}

interface ServiceFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Service | null;
  onSave: (data: ServiceFormData) => { success: boolean; error?: string };
}

export default function ServiceFormDrawer({
  isOpen,
  onClose,
  initialData,
  onSave,
}: ServiceFormDrawerProps) {
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<ServiceFormData>({
    name: "",
    category: "Air Conditioning",
    description: "",
    price: 3500,
    durationMinutes: 60,
    status: "Active",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Sync form data on open or initialData change
  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setFormData({
          name: initialData.name,
          category: initialData.category,
          description: initialData.description,
          price: initialData.price,
          durationMinutes: initialData.durationMinutes,
          status: initialData.status,
        });
      } else {
        setFormData({
          name: "",
          category: "Air Conditioning",
          description: "",
          price: 3500,
          durationMinutes: 60,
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
      errs.name = "Service name is required";
    }

    if (!formData.category) {
      errs.category = "Please select a category";
    }

    if (!formData.description.trim()) {
      errs.description = "Short description is required";
    }

    if (isNaN(formData.price) || formData.price <= 0) {
      errs.price = "Starting price must be greater than PKR 0";
    }

    if (isNaN(formData.durationMinutes) || formData.durationMinutes <= 0) {
      errs.durationMinutes = "Estimated duration must be a positive number";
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
            aria-labelledby="service-drawer-title"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-ivory/50">
              <div>
                <h3
                  id="service-drawer-title"
                  className="text-ink text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {isEditing ? "Edit Service Offering" : "Add New Service"}
                </h3>
                <p className="text-slate text-xs mt-0.5">
                  {isEditing
                    ? `Updating parameters for ${initialData?.id}`
                    : "Configure service details, pricing, and timing"}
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

              {/* Service Name */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Service Name <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <Wrench size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g. Inverter AC Circuit Board Repair"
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

              {/* Category */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Category <span className="text-coral">*</span>
                </label>
                <div className="relative flex items-center">
                  <Layers size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value as ServiceCategory,
                      })
                    }
                    className="w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10 outline-none transition-all cursor-pointer"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.category && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.category}</p>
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
                <div className="relative flex items-start">
                  <FileText size={15} className="absolute left-3.5 top-3 text-slate pointer-events-none" />
                  <textarea
                    rows={3}
                    placeholder="Describe what is included in this service offering..."
                    value={formData.description}
                    onChange={(e) => {
                      setFormData({ ...formData, description: e.target.value });
                      if (errors.description) setErrors({ ...errors, description: "" });
                    }}
                    className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2 border outline-none transition-all resize-none ${
                      errors.description
                        ? "border-coral focus:ring-1 focus:ring-coral"
                        : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                    }`}
                  />
                </div>
                {errors.description && (
                  <p className="text-coral text-[11px] mt-1 font-medium">{errors.description}</p>
                )}
              </div>

              {/* Price & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Starting Price */}
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Starting Price (PKR) <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Banknote size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                    <input
                      type="number"
                      min="100"
                      step="100"
                      placeholder="e.g. 3500"
                      value={formData.price || ""}
                      onChange={(e) => {
                        setFormData({ ...formData, price: Number(e.target.value) });
                        if (errors.price) setErrors({ ...errors, price: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all tabular-nums ${
                        errors.price
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.price && (
                    <p className="text-coral text-[11px] mt-1 font-medium">{errors.price}</p>
                  )}
                </div>

                {/* Duration */}
                <div>
                  <label
                    className="block text-ink text-xs font-semibold mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Duration (Minutes) <span className="text-coral">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Clock size={15} className="absolute left-3.5 text-slate pointer-events-none" />
                    <input
                      type="number"
                      min="15"
                      step="15"
                      placeholder="e.g. 90"
                      value={formData.durationMinutes || ""}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          durationMinutes: Number(e.target.value),
                        });
                        if (errors.durationMinutes) setErrors({ ...errors, durationMinutes: "" });
                      }}
                      className={`w-full bg-ivory text-ink text-[13.5px] rounded-[var(--radius-md)] pl-9 pr-3.5 py-2.5 border outline-none transition-all tabular-nums ${
                        errors.durationMinutes
                          ? "border-coral focus:ring-1 focus:ring-coral"
                          : "border-border focus:border-periwinkle focus:ring-2 focus:ring-periwinkle/10"
                      }`}
                    />
                  </div>
                  {errors.durationMinutes && (
                    <p className="text-coral text-[11px] mt-1 font-medium">
                      {errors.durationMinutes}
                    </p>
                  )}
                </div>
              </div>

              {/* Status */}
              <div>
                <label
                  className="block text-ink text-xs font-semibold mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Catalog Status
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
                {isEditing ? "Save Changes" : "Create Service"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
