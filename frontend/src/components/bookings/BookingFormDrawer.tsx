"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  MapPin,
  User,
  Wrench,
  AlertCircle,
  AlertTriangle,
} from "lucide-react";
import {
  BookingRecord,
  ResolvedBooking,
  BookingStatus,
  VALID_STATUS_TRANSITIONS,
} from "@/data/booking-data";
import { getStoredCustomers, Customer } from "@/data/customer-data";
import { getStoredServices, Service } from "@/data/service-data";

export interface BookingFormData {
  customerId: string;
  serviceId: string;
  date: string;
  time: string;
  address: string;
  specialInstructions?: string;
  status: BookingStatus;
  estimatedAmount: number;
}

interface BookingFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: ResolvedBooking | null;
  preselectedDate?: string | null;
  existingBookings?: BookingRecord[];
  onSave: (data: BookingFormData) => { success: boolean; error?: string };
}

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "11:30 AM",
  "01:00 PM",
  "02:00 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
  "05:00 PM",
  "06:00 PM",
];

const TODAY_STR = "2026-10-21";

export default function BookingFormDrawer({
  isOpen,
  onClose,
  initialData,
  preselectedDate,
  existingBookings = [],
  onSave,
}: BookingFormDrawerProps) {
  const isEditing = !!initialData;

  // Customers & Services state
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  // Search queries for dropdowns
  const [customerSearch, setCustomerSearch] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);

  // Form fields
  const [customerId, setCustomerId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [address, setAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [status, setStatus] = useState<BookingStatus>("Pending");
  const [estimatedAmount, setEstimatedAmount] = useState<number>(0);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load active customers and services on open
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      const allCust = getStoredCustomers();
      const allSrv = getStoredServices().filter((s) => s.status === "Active");
      setCustomers(allCust);
      setServices(allSrv);
    }, 0);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Sync initialData or preselectedDate
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      if (initialData) {
        setCustomerId(initialData.customerId);
        setServiceId(initialData.serviceId);
        setDate(initialData.date);
        setTime(initialData.time);
        setAddress(initialData.address);
        setSpecialInstructions(initialData.specialInstructions || "");
        setStatus(initialData.status);
        setEstimatedAmount(initialData.estimatedAmount);
      } else {
        setCustomerId("");
        setServiceId("");
        setDate(preselectedDate || TODAY_STR);
        setTime("10:00 AM");
        setAddress("");
        setSpecialInstructions("");
        setStatus("Pending");
        setEstimatedAmount(0);
      }
      setCustomerSearch("");
      setServiceSearch("");
      setShowCustomerDropdown(false);
      setShowServiceDropdown(false);
      setErrors({});
    }, 0);

    return () => clearTimeout(timer);
  }, [initialData, preselectedDate, isOpen]);

  // Escape key handler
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

  // Selected customer & service objects
  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === customerId) || null,
    [customers, customerId]
  );

  const selectedService = useMemo(
    () => services.find((s) => s.id === serviceId) || null,
    [services, serviceId]
  );

  // Filtered dropdown lists
  const filteredCustomers = useMemo(() => {
    if (!customerSearch.trim()) return customers;
    const q = customerSearch.toLowerCase();
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [customers, customerSearch]);

  const filteredServices = useMemo(() => {
    if (!serviceSearch.trim()) return services;
    const q = serviceSearch.toLowerCase();
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
    );
  }, [services, serviceSearch]);

  // Auto-fill address on customer selection if address is empty
  const handleSelectCustomer = (c: Customer) => {
    setCustomerId(c.id);
    setShowCustomerDropdown(false);
    setCustomerSearch("");
    if (!address.trim() && c.address) {
      setAddress(`${c.address}, ${c.city || "Lahore"}`);
    }
    if (errors.customerId) {
      setErrors((prev) => ({ ...prev, customerId: "" }));
    }
  };

  // Auto-populate price when service is chosen
  const handleSelectService = (s: Service) => {
    setServiceId(s.id);
    setEstimatedAmount(s.price);
    setShowServiceDropdown(false);
    setServiceSearch("");
    if (errors.serviceId) {
      setErrors((prev) => ({ ...prev, serviceId: "" }));
    }
  };

  // Check for duplicate booking warning
  const duplicateWarning = useMemo(() => {
    if (!customerId || !serviceId || !date || !time) return null;
    const isDup = existingBookings.some((b) => {
      if (isEditing && initialData && b.id === initialData.id) return false;
      return (
        b.customerId === customerId &&
        b.serviceId === serviceId &&
        b.date === date &&
        b.time === time &&
        b.status !== "Cancelled"
      );
    });

    return isDup
      ? "Notice: An active booking already exists for this customer, service, date, and time slot."
      : null;
  }, [customerId, serviceId, date, time, existingBookings, isEditing, initialData]);

  // Allowed statuses based on transitions
  const allowedStatuses: BookingStatus[] = useMemo(() => {
    if (!isEditing || !initialData) {
      return ["Pending", "Confirmed"];
    }
    const current = initialData.status;
    const transitions = VALID_STATUS_TRANSITIONS[current] || [];
    return [current, ...transitions];
  }, [isEditing, initialData]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!customerId) {
      errs.customerId = "Please select a valid customer";
    }

    if (!serviceId) {
      errs.serviceId = "Please select an active service";
    }

    if (!date) {
      errs.date = "Appointment date is required";
    } else if (!isEditing && date < TODAY_STR) {
      errs.date = "Booking date cannot be in the past";
    } else if (isEditing && initialData && date !== initialData.date && date < TODAY_STR) {
      errs.date = "Rescheduled date cannot be in the past";
    }

    if (!time) {
      errs.time = "Please select an appointment time";
    }

    if (!address.trim()) {
      errs.address = "Service address cannot be empty";
    }

    if (estimatedAmount <= 0) {
      errs.estimatedAmount = "Estimated amount must be a positive value";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const res = onSave({
      customerId,
      serviceId,
      date,
      time,
      address: address.trim(),
      specialInstructions: specialInstructions.trim() || undefined,
      status,
      estimatedAmount,
    });

    if (res.success) {
      onClose();
    } else if (res.error) {
      setErrors((prev) => ({ ...prev, global: res.error || "Failed to save booking" }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xl bg-white z-50 shadow-2xl flex flex-col border-l border-border"
          >
            {/* Header */}
            <div className="p-5 md:p-6 border-b border-border flex items-center justify-between bg-white flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lavender flex items-center justify-center text-indigo flex-shrink-0">
                  <Calendar size={20} />
                </div>
                <div>
                  <h2
                    className="text-ink text-lg font-bold tracking-tight"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {isEditing ? `Edit Booking ${initialData?.id}` : "Schedule New Booking"}
                  </h2>
                  <p className="text-slate text-xs mt-0.5">
                    {isEditing
                      ? "Update appointment details and scheduling parameters"
                      : "Create a verified service booking for your customer"}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-slate hover:text-ink hover:bg-ivory rounded-lg transition-colors"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 md:p-6 space-y-5">
              {/* Global Error Banner */}
              {errors.global && (
                <div className="p-3.5 rounded-xl bg-coral/10 border border-coral/30 flex items-start gap-2.5 text-xs text-coral">
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                  <span>{errors.global}</span>
                </div>
              )}

              {/* Duplicate Warning */}
              {duplicateWarning && (
                <div className="p-3.5 rounded-xl bg-amber/10 border border-amber/30 flex items-start gap-2.5 text-xs text-amber-dark">
                  <AlertTriangle size={16} className="flex-shrink-0 mt-0.5 text-amber" />
                  <span>{duplicateWarning}</span>
                </div>
              )}

              {/* 1. Customer Selection */}
              <div className="space-y-1.5 relative">
                <label
                  className="block text-xs font-bold text-ink uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Customer <span className="text-coral">*</span>
                </label>

                {selectedCustomer ? (
                  <div className="p-3 rounded-xl border border-border bg-ivory/50 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-periwinkle/20 text-indigo flex items-center justify-center text-xs font-bold">
                        <User size={14} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink leading-tight">
                          {selectedCustomer.name}
                        </p>
                        <p className="text-xs text-slate">{selectedCustomer.phone}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomerId("");
                        setShowCustomerDropdown(true);
                      }}
                      className="text-xs font-semibold text-indigo hover:underline"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="text"
                      placeholder="Search customer by name or phone..."
                      value={customerSearch}
                      onFocus={() => setShowCustomerDropdown(true)}
                      onChange={(e) => {
                        setCustomerSearch(e.target.value);
                        setShowCustomerDropdown(true);
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-ink placeholder:text-slate-light outline-none transition-all ${
                        errors.customerId
                          ? "border-coral focus:ring-2 focus:ring-coral/20"
                          : "border-border focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                      }`}
                    />
                    {showCustomerDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-1 max-h-52 overflow-y-auto bg-white border border-border rounded-xl shadow-xl z-20 divide-y divide-border/60">
                        {filteredCustomers.length === 0 ? (
                          <div className="p-3 text-center text-xs text-slate">
                            No customers found.
                          </div>
                        ) : (
                          filteredCustomers.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => handleSelectCustomer(c)}
                              className="w-full text-left p-2.5 hover:bg-lavender/30 flex items-center justify-between transition-colors"
                            >
                              <div>
                                <p className="text-xs font-bold text-ink">{c.name}</p>
                                <p className="text-[11px] text-slate">{c.phone}</p>
                              </div>
                              <span className="text-[10px] text-slate font-mono">{c.id}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
                {errors.customerId && (
                  <p className="text-[11px] text-coral mt-1">{errors.customerId}</p>
                )}
              </div>

              {/* 2. Service Selection */}
              <div className="space-y-1.5 relative">
                <label
                  className="block text-xs font-bold text-ink uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Service <span className="text-coral">*</span>
                </label>

                {selectedService ? (
                  <div className="p-3 rounded-xl border border-border bg-ivory/50 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-lavender text-indigo flex items-center justify-center text-xs font-bold">
                        <Wrench size={14} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink leading-tight">
                          {selectedService.name}
                        </p>
                        <p className="text-xs text-slate">
                          {selectedService.category} • {selectedService.durationMinutes} mins • PKR{" "}
                          {selectedService.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceId("");
                        setShowServiceDropdown(true);
                      }}
                      className="text-xs font-semibold text-indigo hover:underline"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="text"
                      placeholder="Search active services..."
                      value={serviceSearch}
                      onFocus={() => setShowServiceDropdown(true)}
                      onChange={(e) => {
                        setServiceSearch(e.target.value);
                        setShowServiceDropdown(true);
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-ink placeholder:text-slate-light outline-none transition-all ${
                        errors.serviceId
                          ? "border-coral focus:ring-2 focus:ring-coral/20"
                          : "border-border focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                      }`}
                    />
                    {showServiceDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-1 max-h-52 overflow-y-auto bg-white border border-border rounded-xl shadow-xl z-20 divide-y divide-border/60">
                        {filteredServices.length === 0 ? (
                          <div className="p-3 text-center text-xs text-slate">
                            No active services found.
                          </div>
                        ) : (
                          filteredServices.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => handleSelectService(s)}
                              className="w-full text-left p-2.5 hover:bg-lavender/30 flex items-center justify-between transition-colors"
                            >
                              <div>
                                <p className="text-xs font-bold text-ink">{s.name}</p>
                                <p className="text-[11px] text-slate">
                                  {s.category} • {s.durationMinutes} mins
                                </p>
                              </div>
                              <span className="text-xs font-bold text-indigo">
                                PKR {s.price.toLocaleString()}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
                {errors.serviceId && (
                  <p className="text-[11px] text-coral mt-1">{errors.serviceId}</p>
                )}
              </div>

              {/* 3. Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    className="block text-xs font-bold text-ink uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Booking Date <span className="text-coral">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={date}
                      min={isEditing ? undefined : TODAY_STR}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: "" }));
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-ink outline-none transition-all ${
                        errors.date
                          ? "border-coral focus:ring-2 focus:ring-coral/20"
                          : "border-border focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                      }`}
                    />
                  </div>
                  {errors.date && <p className="text-[11px] text-coral mt-1">{errors.date}</p>}
                </div>

                <div className="space-y-1.5">
                  <label
                    className="block text-xs font-bold text-ink uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Appointment Time <span className="text-coral">*</span>
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border text-sm text-ink bg-white outline-none focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4. Service Address */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="block text-xs font-bold text-ink uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Service Address <span className="text-coral">*</span>
                  </label>
                  {selectedCustomer?.address && (
                    <button
                      type="button"
                      onClick={() =>
                        setAddress(`${selectedCustomer.address}, ${selectedCustomer.city || "Lahore"}`)
                      }
                      className="text-[11px] font-semibold text-indigo hover:underline"
                    >
                      Prefill Customer Address
                    </button>
                  )}
                </div>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-3 text-slate-light" />
                  <input
                    type="text"
                    placeholder="e.g. House 42, Street 8, DHA Phase 5, Lahore"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((prev) => ({ ...prev, address: "" }));
                    }}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-ink outline-none transition-all ${
                      errors.address
                        ? "border-coral focus:ring-2 focus:ring-coral/20"
                        : "border-border focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="text-[11px] text-coral mt-1">{errors.address}</p>
                )}
              </div>

              {/* 5. Special Instructions */}
              <div className="space-y-1.5">
                <label
                  className="block text-xs font-bold text-ink uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Special Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Ring the bell twice; bring an extension ladder; check master bedroom unit"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-border text-sm text-ink placeholder:text-slate-light outline-none focus:border-indigo focus:ring-2 focus:ring-indigo/10 resize-none"
                />
              </div>

              {/* 6. Status & Estimated Amount */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
                <div className="space-y-1.5">
                  <label
                    className="block text-xs font-bold text-ink uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as BookingStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border text-sm font-semibold text-ink bg-white outline-none focus:border-indigo focus:ring-2 focus:ring-indigo/10"
                  >
                    {allowedStatuses.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    className="block text-xs font-bold text-ink uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Estimated Amount (PKR)
                  </label>
                  <div className="px-3.5 py-2.5 rounded-xl border border-border bg-ivory text-ink font-bold text-sm tabular-nums flex items-center justify-between">
                    <span>PKR {estimatedAmount.toLocaleString()}</span>
                    <span className="text-[10px] text-slate font-medium">Auto-calculated</span>
                  </div>
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="p-4 md:p-6 border-t border-border bg-white flex items-center justify-end gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold rounded-xl text-slate hover:text-ink hover:bg-ivory border border-border transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-5 py-2.5 text-xs font-bold rounded-xl text-white bg-indigo hover:bg-indigo-dark shadow-sm transition-all hover:shadow"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {isEditing ? "Save Changes" : "Confirm Booking"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
