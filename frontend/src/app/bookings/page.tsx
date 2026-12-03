"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Plus, CalendarDays } from "lucide-react";
import BookingSummaryCards from "@/components/bookings/BookingSummaryCards";
import BookingToolbar, {
  BookingStatusFilter,
  BookingDateFilter,
  BookingViewMode,
} from "@/components/bookings/BookingToolbar";
import BookingTable from "@/components/bookings/BookingTable";
import BookingCalendar from "@/components/bookings/BookingCalendar";
import BookingFormDrawer, {
  BookingFormData,
} from "@/components/bookings/BookingFormDrawer";
import BookingDetailsDrawer from "@/components/bookings/BookingDetailsDrawer";
import CancelBookingDialog from "@/components/bookings/CancelBookingDialog";
import Toast, { ToastMessage } from "@/components/ui/Toast";
import {
  BookingRecord,
  ResolvedBooking,
  BookingStatus,
  initialBookings,
  getStoredBookings,
  resolveAllBookings,
  addBookingRecord,
  updateBookingRecord,
  updateBookingStatus,
  cancelBookingRecord,
} from "@/data/booking-data";

export default function BookingsPage() {
  // Booking records state (initialized with initialBookings for SSR, synced from localStorage)
  const [rawBookings, setRawBookings] = useState<BookingRecord[]>(initialBookings);

  // Sync from localStorage on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = getStoredBookings();
      setRawBookings(stored);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Dynamically resolve customer and service foreign keys
  const resolvedBookings = useMemo(() => {
    return resolveAllBookings(rawBookings);
  }, [rawBookings]);

  // Filters & View State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<BookingStatusFilter>("All");
  const [dateFilter, setDateFilter] = useState<BookingDateFilter>("All Dates");
  const [viewMode, setViewMode] = useState<BookingViewMode>("list");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Drawer & Dialog State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<ResolvedBooking | null>(null);
  const [preselectedDate, setPreselectedDate] = useState<string | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingBooking, setViewingBooking] = useState<ResolvedBooking | null>(null);

  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [cancellingBooking, setCancellingBooking] = useState<ResolvedBooking | null>(null);

  // Toast notification state
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (type: "success" | "error" | "info", message: string) => {
      setToast({
        id: `toast-${Date.now()}`,
        type,
        message,
      });
    },
    []
  );

  // Filter Bookings
  const filteredBookings = useMemo(() => {
    return resolvedBookings.filter((b) => {
      // 1. Status Filter
      if (statusFilter !== "All" && b.status !== statusFilter) {
        return false;
      }

      // 2. Date Filter
      // Baseline today is 2026-10-21 (Wednesday of Week Oct 18 - Oct 24, 2026)
      if (dateFilter === "Today") {
        if (b.date !== "2026-10-21") return false;
      } else if (dateFilter === "This Week") {
        if (b.date < "2026-10-18" || b.date > "2026-10-24") return false;
      } else if (dateFilter === "This Month") {
        if (!b.date.startsWith("2026-10")) return false;
      }

      // 3. Search Query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesId = b.id.toLowerCase().includes(q);
        const matchesCustomer =
          b.customerName.toLowerCase().includes(q) ||
          b.customerPhone.toLowerCase().includes(q);
        const matchesService =
          b.serviceName.toLowerCase().includes(q) ||
          b.serviceCategory.toLowerCase().includes(q);
        const matchesLocation = b.address.toLowerCase().includes(q);

        if (!matchesId && !matchesCustomer && !matchesService && !matchesLocation) {
          return false;
        }
      }

      return true;
    });
  }, [resolvedBookings, statusFilter, dateFilter, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || statusFilter !== "All" || dateFilter !== "All Dates";

  // Handlers
  const handleClearFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setDateFilter("All Dates");
    setCurrentPage(1);
  };

  const handleOpenNewBooking = (dateStr?: string) => {
    setEditingBooking(null);
    setPreselectedDate(dateStr || null);
    setIsFormOpen(true);
  };

  const handleOpenEditBooking = (booking: ResolvedBooking) => {
    setEditingBooking(booking);
    setPreselectedDate(null);
    setIsFormOpen(true);
  };

  const handleOpenDetails = (booking: ResolvedBooking) => {
    setViewingBooking(booking);
    setIsDetailsOpen(true);
  };

  const handlePromptCancel = (booking: ResolvedBooking) => {
    setCancellingBooking(booking);
    setIsCancelOpen(true);
  };

  // Status transition handler
  const handleChangeStatus = (bookingId: string, newStatus: BookingStatus) => {
    const res = updateBookingStatus(rawBookings, bookingId, newStatus);
    if (res.success) {
      setRawBookings(res.updatedList);

      // If drawer is currently open for this booking, update viewingBooking
      if (viewingBooking && viewingBooking.id === bookingId) {
        setViewingBooking({
          ...viewingBooking,
          status: newStatus,
        });
      }

      showToast("success", `Booking ${bookingId} status updated to ${newStatus}.`);
    } else {
      showToast("error", res.error || "Failed to update booking status.");
    }
  };

  // Confirm cancel handler
  const handleConfirmCancel = (bookingId: string) => {
    const res = cancelBookingRecord(rawBookings, bookingId);
    if (res.success) {
      setRawBookings(res.updatedList);
      showToast("info", `Booking ${bookingId} has been cancelled.`);
    } else {
      showToast("error", res.error || "Failed to cancel booking.");
    }
  };

  // Save form handler (New or Edit)
  const handleSaveForm = (formData: BookingFormData): { success: boolean; error?: string } => {
    if (editingBooking) {
      // Edit existing
      const res = updateBookingRecord(rawBookings, editingBooking.id, {
        customerId: formData.customerId,
        serviceId: formData.serviceId,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        amount: formData.estimatedAmount,
        status: formData.status,
        specialInstructions: formData.specialInstructions,
      });

      if (res.success && res.booking) {
        setRawBookings(res.updatedList);
        showToast("success", `Booking ${editingBooking.id} updated successfully.`);
        return { success: true };
      }
      return { success: false, error: res.error };
    } else {
      // Create new
      const res = addBookingRecord(rawBookings, {
        customerId: formData.customerId,
        serviceId: formData.serviceId,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        amount: formData.estimatedAmount,
        status: formData.status,
        specialInstructions: formData.specialInstructions,
      });

      if (res.success && res.booking) {
        setRawBookings(res.updatedList);
        showToast("success", `Booking ${res.booking.id} scheduled successfully.`);
        return { success: true };
      }
      return { success: false, error: res.error };
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1
              className="text-2xl sm:text-3xl font-bold text-ink tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Bookings
            </h1>
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-lavender text-indigo border border-periwinkle/30">
              <CalendarDays size={13} /> Today: Oct 21, 2026
            </span>
          </div>
          <p className="text-slate text-sm mt-1">
            Schedule appointments, manage requests, and keep your services on track.
          </p>
        </div>

        <button
          onClick={() => handleOpenNewBooking()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-indigo hover:bg-indigo-dark shadow-sm hover:shadow transition-all active:scale-[0.98] self-start sm:self-auto cursor-pointer"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Plus size={18} />
          <span>New Booking</span>
        </button>
      </div>

      {/* 2. Dynamic Booking Overview Summary Cards */}
      <BookingSummaryCards bookings={resolvedBookings} />

      {/* 3. Filter & Search Toolbar */}
      <BookingToolbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilterChange={(s) => {
          setStatusFilter(s);
          setCurrentPage(1);
        }}
        dateFilter={dateFilter}
        onDateFilterChange={(d) => {
          setDateFilter(d);
          setCurrentPage(1);
        }}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        totalMatching={filteredBookings.length}
        totalCount={resolvedBookings.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {/* 4. Main View: List View vs Calendar View */}
      {viewMode === "list" ? (
        <BookingTable
          bookings={filteredBookings}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onView={handleOpenDetails}
          onEdit={handleOpenEditBooking}
          onStatusChange={handleChangeStatus}
          onCancel={handlePromptCancel}
          onClearFilters={handleClearFilters}
          isFiltered={hasActiveFilters}
        />
      ) : (
        <BookingCalendar
          bookings={filteredBookings}
          onSelectBooking={handleOpenDetails}
          onDateClick={handleOpenNewBooking}
        />
      )}

      {/* 5. Drawers and Modals */}
      <BookingFormDrawer
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        initialData={editingBooking}
        preselectedDate={preselectedDate}
        existingBookings={rawBookings}
        onSave={handleSaveForm}
      />

      <BookingDetailsDrawer
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        booking={viewingBooking}
        onEdit={handleOpenEditBooking}
        onCancel={handlePromptCancel}
        onChangeStatus={(b, nextSt) => handleChangeStatus(b.id, nextSt)}
      />

      <CancelBookingDialog
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        booking={cancellingBooking}
        onConfirmCancel={handleConfirmCancel}
      />

      {/* 6. Toast Notification */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
