"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import CustomerSummaryCards from "@/components/customers/CustomerSummaryCards";
import CustomerToolbar, {
  type StatusFilterOption,
  type SortOption,
} from "@/components/customers/CustomerToolbar";
import CustomerTable from "@/components/customers/CustomerTable";
import CustomerFormDrawer, {
  type CustomerFormData,
} from "@/components/customers/CustomerFormDrawer";
import CustomerDetailsDrawer from "@/components/customers/CustomerDetailsDrawer";
import DeleteCustomerDialog from "@/components/customers/DeleteCustomerDialog";
import Toast, { type ToastMessage } from "@/components/ui/Toast";
import {
  initialCustomers,
  getStoredCustomers,
  addCustomerRecord,
  updateCustomerRecord,
  deleteCustomerRecord,
  type Customer,
} from "@/data/customer-data";

export default function CustomersPage() {
  // Customer list state (initialized with initialCustomers for SSR consistency, synced on mount)
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

  // Sync with localStorage on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = getStoredCustomers();
      setCustomers(stored);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilterOption>("All");
  const [sortOption, setSortOption] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Drawer & Dialog states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null);

  // Toast state
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Reset page when filters change
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (s: StatusFilterOption) => {
    setStatusFilter(s);
    setCurrentPage(1);
  };

  const handleSortOptionChange = (sort: SortOption) => {
    setSortOption(sort);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setSortOption("newest");
    setCurrentPage(1);
  };

  // Filter & sort logic
  const filteredCustomers = useMemo(() => {
    return customers
      .filter((customer) => {
        // Status filter
        if (statusFilter !== "All" && customer.status !== statusFilter) {
          return false;
        }

        // Search query filter (name, email, phone, address, city)
        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            customer.name.toLowerCase().includes(q) ||
            customer.email.toLowerCase().includes(q) ||
            customer.phone.toLowerCase().includes(q) ||
            customer.address.toLowerCase().includes(q) ||
            customer.city.toLowerCase().includes(q) ||
            customer.id.toLowerCase().includes(q);
          if (!matches) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === "newest") {
          return new Date(b.customerSince).getTime() - new Date(a.customerSince).getTime();
        }
        if (sortOption === "oldest") {
          return new Date(a.customerSince).getTime() - new Date(b.customerSince).getTime();
        }
        if (sortOption === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        if (sortOption === "name-desc") {
          return b.name.localeCompare(a.name);
        }
        return 0;
      });
  }, [customers, searchQuery, statusFilter, sortOption]);

  // Actions
  const handleOpenAddForm = () => {
    setEditingCustomer(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
    // If details drawer is open, close it
    setIsDetailsOpen(false);
  };

  const handleSaveCustomer = (formData: CustomerFormData) => {
    if (editingCustomer) {
      // Edit existing
      const result = updateCustomerRecord(customers, editingCustomer.id, formData);
      if (result.success && result.customer) {
        setCustomers(result.updatedList);
        setIsFormOpen(false);
        setEditingCustomer(null);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Customer profile for ${result.customer.name} updated successfully.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    } else {
      // Add new
      const result = addCustomerRecord(customers, formData);
      if (result.success && result.customer) {
        setCustomers(result.updatedList);
        setIsFormOpen(false);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Customer ${result.customer.name} (${result.customer.id}) created successfully.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    }
  };

  const handleOpenViewDetails = (customer: Customer) => {
    setViewingCustomer(customer);
    setIsDetailsOpen(true);
  };

  const handleOpenDeleteDialog = (customer: Customer) => {
    setDeletingCustomer(customer);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = (customerId: string) => {
    const target = customers.find((c) => c.id === customerId);
    const result = deleteCustomerRecord(customers, customerId);
    if (result.success) {
      setCustomers(result.updatedList);
      setToast({
        id: String(Date.now()),
        type: "success",
        message: target
          ? `Customer ${target.name} removed from customer directory.`
          : "Customer record deleted.",
      });
    } else {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: result.error || "Failed to delete customer.",
      });
    }
  };

  const isFiltered = searchQuery.trim() !== "" || statusFilter !== "All" || sortOption !== "newest";

  return (
    <>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2
            className="text-ink text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Customers
          </h2>
          <p className="text-slate text-sm mt-1">
            Manage your customers and keep every relationship organized.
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
          Add Customer
        </button>
      </div>

      {/* Overview Cards */}
      <CustomerSummaryCards customers={customers} />

      {/* Directory Section */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border overflow-hidden">
        {/* Search & Filter Toolbar */}
        <CustomerToolbar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          statusFilter={statusFilter}
          onStatusFilterChange={handleStatusFilterChange}
          sortOption={sortOption}
          onSortOptionChange={handleSortOptionChange}
          totalMatching={filteredCustomers.length}
          totalCount={customers.length}
          onClearFilters={handleClearFilters}
        />

        {/* Directory Table */}
        <CustomerTable
          customers={filteredCustomers}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onView={handleOpenViewDetails}
          onEdit={handleOpenEditForm}
          onDelete={handleOpenDeleteDialog}
          onClearFilters={handleClearFilters}
          isFiltered={isFiltered}
        />
      </div>

      {/* Customer Add/Edit Drawer */}
      <CustomerFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCustomer(null);
        }}
        initialData={editingCustomer}
        onSave={handleSaveCustomer}
      />

      {/* Customer Details Drawer */}
      <CustomerDetailsDrawer
        customer={viewingCustomer}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingCustomer(null);
        }}
        onEdit={(cust) => {
          setIsDetailsOpen(false);
          handleOpenEditForm(cust);
        }}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteCustomerDialog
        customer={deletingCustomer}
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeletingCustomer(null);
        }}
        onConfirmDelete={handleConfirmDelete}
      />

      {/* Global Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
