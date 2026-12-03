"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Wrench } from "lucide-react";
import ServiceSummaryCards from "@/components/services/ServiceSummaryCards";
import ServiceCategoryFilter, {
  type CategoryFilterOption,
} from "@/components/services/ServiceCategoryFilter";
import ServiceToolbar, {
  type ServiceStatusFilter,
  type ServiceSortOption,
} from "@/components/services/ServiceToolbar";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceFormDrawer, {
  type ServiceFormData,
} from "@/components/services/ServiceFormDrawer";
import ServiceDetailsDrawer from "@/components/services/ServiceDetailsDrawer";
import DeleteServiceDialog from "@/components/services/DeleteServiceDialog";
import Toast, { type ToastMessage } from "@/components/ui/Toast";
import {
  initialServices,
  getStoredServices,
  addServiceRecord,
  updateServiceRecord,
  deleteServiceRecord,
  type Service,
} from "@/data/service-data";

export default function ServicesPage() {
  // Service catalog state (initialized with initialServices for SSR consistency, synced on mount)
  const [services, setServices] = useState<Service[]>(initialServices);

  // Sync with localStorage on client mount (deferred to avoid synchronous effect setState)
  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = getStoredServices();
      setServices(stored);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilterOption>("All Services");
  const [statusFilter, setStatusFilter] = useState<ServiceStatusFilter>("All");
  const [sortOption, setSortOption] = useState<ServiceSortOption>("name-asc");

  // Drawer & Dialog states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingService, setViewingService] = useState<Service | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingService, setDeletingService] = useState<Service | null>(null);

  // Toast state
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Dynamic category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "All Services": services.length,
    };
    services.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, [services]);

  // Clear filters
  const handleClearFilters = () => {
    setSearchQuery("");
    setCategoryFilter("All Services");
    setStatusFilter("All");
    setSortOption("name-asc");
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    categoryFilter !== "All Services" ||
    statusFilter !== "All" ||
    sortOption !== "name-asc";

  // Filter & sort logic
  const filteredServices = useMemo(() => {
    return services
      .filter((service) => {
        // Category filter
        if (categoryFilter !== "All Services" && service.category !== categoryFilter) {
          return false;
        }

        // Status filter
        if (statusFilter !== "All" && service.status !== statusFilter) {
          return false;
        }

        // Search filter (name, description, category, ID)
        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            service.name.toLowerCase().includes(q) ||
            service.description.toLowerCase().includes(q) ||
            service.category.toLowerCase().includes(q) ||
            service.id.toLowerCase().includes(q);
          if (!matches) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        if (sortOption === "name-desc") {
          return b.name.localeCompare(a.name);
        }
        if (sortOption === "price-asc") {
          return a.price - b.price;
        }
        if (sortOption === "price-desc") {
          return b.price - a.price;
        }
        if (sortOption === "duration-asc") {
          return a.durationMinutes - b.durationMinutes;
        }
        if (sortOption === "duration-desc") {
          return b.durationMinutes - a.durationMinutes;
        }
        return 0;
      });
  }, [services, categoryFilter, statusFilter, searchQuery, sortOption]);

  // Handlers
  const handleOpenAddForm = () => {
    setEditingService(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (service: Service) => {
    setEditingService(service);
    setIsFormOpen(true);
    setIsDetailsOpen(false);
  };

  const handleSaveService = (formData: ServiceFormData) => {
    if (editingService) {
      // Edit existing
      const result = updateServiceRecord(services, editingService.id, formData);
      if (result.success && result.service) {
        setServices(result.updatedList);
        setIsFormOpen(false);
        setEditingService(null);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Service "${result.service.name}" updated successfully.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    } else {
      // Add new
      const result = addServiceRecord(services, formData);
      if (result.success && result.service) {
        setServices(result.updatedList);
        setIsFormOpen(false);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Service "${result.service.name}" (${result.service.id}) added to catalog.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    }
  };

  const handleOpenViewDetails = (service: Service) => {
    setViewingService(service);
    setIsDetailsOpen(true);
  };

  const handleOpenDeleteDialog = (service: Service) => {
    setDeletingService(service);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = (serviceId: string) => {
    const target = services.find((s) => s.id === serviceId);
    const result = deleteServiceRecord(services, serviceId);
    if (result.success) {
      setServices(result.updatedList);
      setToast({
        id: String(Date.now()),
        type: "success",
        message: target
          ? `Service "${target.name}" removed from catalog.`
          : "Service removed from catalog.",
      });
    } else {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: result.error || "Failed to delete service.",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2
            className="text-ink text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Services
          </h2>
          <p className="text-slate text-sm mt-1">
            Organize your services, manage pricing, and keep your offerings up to date.
          </p>
        </div>

        <button
          onClick={handleOpenAddForm}
          className="
            inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white
            text-sm font-semibold rounded-[var(--radius-md)]
            hover:bg-indigo-hover active:scale-[0.98] transition-all duration-200
            shadow-sm hover:shadow-md self-start sm:self-auto cursor-pointer
          "
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Plus size={18} strokeWidth={2.5} />
          Add Service
        </button>
      </div>

      {/* Summary Cards */}
      <ServiceSummaryCards services={services} />

      {/* Category Filter Chips */}
      <ServiceCategoryFilter
        selectedCategory={categoryFilter}
        onSelectCategory={setCategoryFilter}
        categoryCounts={categoryCounts}
      />

      {/* Search & Sort Toolbar */}
      <ServiceToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortOption={sortOption}
        onSortOptionChange={setSortOption}
        totalMatching={filteredServices.length}
        totalCount={services.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Service Catalog Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-12 text-center shadow-card">
          <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto mb-3 text-slate">
            <Wrench size={24} />
          </div>
          <h4
            className="text-ink font-semibold text-base mb-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            No services found
          </h4>
          <p className="text-slate text-sm max-w-sm mx-auto mb-4">
            {hasActiveFilters
              ? "No service matches your selected category, search, or status filter. Try clearing filters."
              : "No service offerings currently exist in the catalog."}
          </p>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-ink text-white text-xs font-semibold rounded-[var(--radius-md)] hover:bg-ink-light transition-colors"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onView={handleOpenViewDetails}
              onEdit={handleOpenEditForm}
              onDelete={handleOpenDeleteDialog}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Form Drawer */}
      <ServiceFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingService(null);
        }}
        initialData={editingService}
        onSave={handleSaveService}
      />

      {/* Service Details Drawer */}
      <ServiceDetailsDrawer
        service={viewingService}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingService(null);
        }}
        onEdit={(srv) => {
          setIsDetailsOpen(false);
          handleOpenEditForm(srv);
        }}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteServiceDialog
        service={deletingService}
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeletingService(null);
        }}
        onConfirmDelete={handleConfirmDelete}
      />

      {/* Global Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </motion.div>
  );
}
