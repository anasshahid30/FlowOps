"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import EmployeeSummaryCards from "@/components/employees/EmployeeSummaryCards";
import EmployeeToolbar, {
  type SpecializationFilterOption,
  type AvailabilityFilterOption,
  type EmploymentTypeFilterOption,
  type EmployeeSortOption,
} from "@/components/employees/EmployeeToolbar";
import EmployeeTable from "@/components/employees/EmployeeTable";
import EmployeeForm from "@/components/employees/EmployeeForm";
import EmployeeDetailsDrawer from "@/components/employees/EmployeeDetailsDrawer";
import DeleteEmployeeDialog from "@/components/employees/DeleteEmployeeDialog";
import Toast, { type ToastMessage } from "@/components/ui/Toast";
import {
  initialEmployees,
  getStoredEmployees,
  addEmployeeRecord,
  updateEmployeeRecord,
  updateEmployeeAvailability,
  deleteEmployeeRecord,
  type Employee,
  type EmployeeFormData,
  type EmployeeAvailability,
} from "@/data/employee-data";

export default function EmployeesPage() {
  const shouldReduceMotion = useReducedMotion();

  // Employee list state (initialized with initialEmployees for SSR consistency, synced on mount)
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  // Sync with localStorage on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = getStoredEmployees();
      setEmployees(stored);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Filter, Search & Sort states
  const [searchQuery, setSearchQuery] = useState("");
  const [specializationFilter, setSpecializationFilter] =
    useState<SpecializationFilterOption>("All");
  const [availabilityFilter, setAvailabilityFilter] =
    useState<AvailabilityFilterOption>("All");
  const [employmentTypeFilter, setEmploymentTypeFilter] =
    useState<EmploymentTypeFilterOption>("All");
  const [sortOption, setSortOption] = useState<EmployeeSortOption>("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Drawer & Dialog states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);

  // Toast state
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Filter handlers (reset to page 1 on change)
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleSpecializationChange = (s: SpecializationFilterOption) => {
    setSpecializationFilter(s);
    setCurrentPage(1);
  };

  const handleAvailabilityChange = (a: AvailabilityFilterOption) => {
    setAvailabilityFilter(a);
    setCurrentPage(1);
  };

  const handleEmploymentTypeChange = (t: EmploymentTypeFilterOption) => {
    setEmploymentTypeFilter(t);
    setCurrentPage(1);
  };

  const handleSortOptionChange = (sort: EmployeeSortOption) => {
    setSortOption(sort);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSpecializationFilter("All");
    setAvailabilityFilter("All");
    setEmploymentTypeFilter("All");
    setSortOption("name-asc");
    setCurrentPage(1);
  };

  // Filter & sort logic
  const filteredEmployees = useMemo(() => {
    return employees
      .filter((emp) => {
        if (specializationFilter !== "All" && emp.specialization !== specializationFilter) {
          return false;
        }
        if (availabilityFilter !== "All" && emp.availability !== availabilityFilter) {
          return false;
        }
        if (employmentTypeFilter !== "All" && emp.employmentType !== employmentTypeFilter) {
          return false;
        }

        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            emp.name.toLowerCase().includes(q) ||
            emp.id.toLowerCase().includes(q) ||
            emp.email.toLowerCase().includes(q) ||
            emp.phone.toLowerCase().includes(q) ||
            emp.specialization.toLowerCase().includes(q);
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
        if (sortOption === "newest") {
          return (
            new Date(b.createdAt || b.joiningDate).getTime() -
            new Date(a.createdAt || a.joiningDate).getTime()
          );
        }
        if (sortOption === "oldest") {
          return (
            new Date(a.createdAt || a.joiningDate).getTime() -
            new Date(b.createdAt || b.joiningDate).getTime()
          );
        }
        return 0;
      });
  }, [
    employees,
    searchQuery,
    specializationFilter,
    availabilityFilter,
    employmentTypeFilter,
    sortOption,
  ]);

  // CRUD Actions
  const handleOpenAddForm = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
    setIsDetailsOpen(false);
  };

  const handleSaveEmployee = (formData: EmployeeFormData) => {
    if (editingEmployee) {
      const result = updateEmployeeRecord(employees, editingEmployee.id, formData);
      if (result.success && result.employee) {
        setEmployees(result.updatedList);
        if (viewingEmployee?.id === result.employee.id) {
          setViewingEmployee(result.employee);
        }
        setIsFormOpen(false);
        setEditingEmployee(null);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Employee profile for ${result.employee.name} updated successfully.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    } else {
      const result = addEmployeeRecord(employees, formData);
      if (result.success && result.employee) {
        setEmployees(result.updatedList);
        setIsFormOpen(false);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `${result.employee.name} (${result.employee.id}) added to workforce.`,
        });
        return { success: true };
      }
      return { success: false, error: result.error };
    }
  };

  const handleOpenViewDetails = (employee: Employee) => {
    setViewingEmployee(employee);
    setIsDetailsOpen(true);
  };

  const handleUpdateAvailability = (
    employeeId: string,
    availability: EmployeeAvailability
  ) => {
    const result = updateEmployeeAvailability(employees, employeeId, availability);
    if (result.success && result.employee) {
      setEmployees(result.updatedList);
      if (viewingEmployee?.id === employeeId) {
        setViewingEmployee(result.employee);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `${result.employee.name} is now marked as ${availability}.`,
      });
    } else if (result.error) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: result.error,
      });
    }
  };

  const handleOpenDeleteDialog = (employee: Employee) => {
    setDeletingEmployee(employee);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = (employeeId: string) => {
    const target = employees.find((e) => e.id === employeeId);
    const result = deleteEmployeeRecord(employees, employeeId);
    if (result.success) {
      setEmployees(result.updatedList);
      if (viewingEmployee?.id === employeeId) {
        setIsDetailsOpen(false);
        setViewingEmployee(null);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: target
          ? `${target.name} removed from employee directory.`
          : "Employee record deleted.",
      });
    } else {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: result.error || "Failed to delete employee.",
      });
    }
  };

  const isFiltered =
    searchQuery.trim() !== "" ||
    specializationFilter !== "All" ||
    availabilityFilter !== "All" ||
    employmentTypeFilter !== "All" ||
    sortOption !== "name-asc";

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2
            className="text-ink text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Employees
          </h2>
          <p className="text-slate text-sm mt-1">
            Manage your team, organize specializations, and keep your workforce ready.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddForm}
          className="
            inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white
            text-sm font-semibold rounded-[var(--radius-md)]
            hover:bg-indigo-hover active:scale-[0.98] transition-all duration-150
            shadow-sm hover:shadow-md self-start sm:self-auto cursor-pointer
          "
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Plus size={18} strokeWidth={2.5} />
          Add Employee
        </button>
      </div>

      {/* Overview Cards */}
      <EmployeeSummaryCards employees={employees} />

      {/* Workforce Directory Section */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border overflow-hidden">
        <EmployeeToolbar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          specializationFilter={specializationFilter}
          onSpecializationChange={handleSpecializationChange}
          availabilityFilter={availabilityFilter}
          onAvailabilityChange={handleAvailabilityChange}
          employmentTypeFilter={employmentTypeFilter}
          onEmploymentTypeChange={handleEmploymentTypeChange}
          sortOption={sortOption}
          onSortOptionChange={handleSortOptionChange}
          totalMatching={filteredEmployees.length}
          totalCount={employees.length}
          onClearFilters={handleClearFilters}
        />

        <EmployeeTable
          employees={filteredEmployees}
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

      {/* Add / Edit Employee Drawer */}
      <EmployeeForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingEmployee(null);
        }}
        initialData={editingEmployee}
        onSave={handleSaveEmployee}
      />

      {/* Employee Details Drawer */}
      <EmployeeDetailsDrawer
        employee={viewingEmployee}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingEmployee(null);
        }}
        onEdit={(emp) => {
          setIsDetailsOpen(false);
          handleOpenEditForm(emp);
        }}
        onAvailabilityChange={handleUpdateAvailability}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteEmployeeDialog
        employee={deletingEmployee}
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeletingEmployee(null);
        }}
        onConfirmDelete={handleConfirmDelete}
      />

      {/* Global Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </motion.div>
  );
}
