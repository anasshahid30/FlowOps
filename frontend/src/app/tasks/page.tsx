"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, RefreshCw, AlertCircle } from "lucide-react";
import TaskSummaryCards from "@/components/tasks/TaskSummaryCards";
import TaskToolbar, {
  type PriorityFilterOption,
} from "@/components/tasks/TaskToolbar";
import TaskKanbanBoard from "@/components/tasks/TaskKanbanBoard";
import TaskFormModal from "@/components/tasks/TaskFormModal";
import TaskDetailsDrawer from "@/components/tasks/TaskDetailsDrawer";
import DeleteTaskDialog from "@/components/tasks/DeleteTaskDialog";
import Toast, { type ToastMessage } from "@/components/ui/Toast";
import {
  fetchTasks,
  fetchBookingOptions,
  fetchEmployeeOptions,
  createTaskRecord,
  updateTaskRecord,
  updateTaskStatusRecord,
  deleteTaskRecord,
  isTaskOverdue,
  type TaskRecord,
  type TaskFormData,
  type TaskStatus,
  type BookingOption,
  type EmployeeOption,
} from "@/data/task-data";

export default function TasksPage() {
  const shouldReduceMotion = useReducedMotion();

  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [bookings, setBookings] = useState<BookingOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilterOption>("All");
  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [overdueOnly, setOverdueOnly] = useState(false);

  // Modals & Drawers
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskRecord | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingTask, setViewingTask] = useState<TaskRecord | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingTask, setDeletingTask] = useState<TaskRecord | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [taskList, bookingList, employeeList] = await Promise.all([
        fetchTasks(),
        fetchBookingOptions(),
        fetchEmployeeOptions(),
      ]);
      setTasks(taskList);
      setBookings(bookingList);
      setEmployees(employeeList);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the FlowOps backend API."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchTasks(),
      fetchBookingOptions(),
      fetchEmployeeOptions(),
    ])
      .then(([taskList, bookingList, employeeList]) => {
        if (cancelled) return;
        setTasks(taskList);
        setBookings(bookingList);
        setEmployees(employeeList);
        setLoadError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(
          err instanceof Error
            ? err.message
            : "Unable to connect to the FlowOps backend API."
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (priorityFilter !== "All" && task.priority !== priorityFilter) {
        return false;
      }
      if (employeeFilter === "unassigned" && task.employee_id !== null) {
        return false;
      }
      if (
        employeeFilter !== "All" &&
        employeeFilter !== "unassigned" &&
        String(task.employee_id) !== employeeFilter
      ) {
        return false;
      }
      if (overdueOnly && !isTaskOverdue(task)) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          task.title.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q) ||
          `bk-${task.booking_id}`.includes(q) ||
          `tsk-${task.task_id}`.includes(q) ||
          (task.customer_name || "").toLowerCase().includes(q) ||
          (task.employee_name || "").toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [tasks, searchQuery, priorityFilter, employeeFilter, overdueOnly]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setPriorityFilter("All");
    setEmployeeFilter("All");
    setOverdueOnly(false);
  };

  const handleSaveTask = async (
    formData: TaskFormData
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (editingTask) {
        const updated = await updateTaskRecord(editingTask.task_id, {
          booking_id: Number(formData.booking_id),
          employee_id: formData.employee_id,
          title: formData.title,
          description: formData.description,
          priority: formData.priority,
          status: formData.status,
          due_date: formData.due_date,
        });
        setTasks((prev) =>
          prev.map((t) => (t.task_id === updated.task_id ? updated : t))
        );
        if (viewingTask?.task_id === updated.task_id) {
          setViewingTask(updated);
        }
        setIsFormOpen(false);
        setEditingTask(null);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Task TSK-${updated.task_id} updated in database.`,
        });
        return { success: true };
      } else {
        const created = await createTaskRecord({
          booking_id: Number(formData.booking_id),
          employee_id: formData.employee_id,
          title: formData.title,
          description: formData.description,
          priority: formData.priority,
          status: formData.status,
          due_date: formData.due_date,
        });
        setTasks((prev) => [created, ...prev]);
        setIsFormOpen(false);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Task TSK-${created.task_id} created successfully.`,
        });
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Failed to save task.",
      };
    }
  };

  const handleMoveStatus = async (taskId: number, newStatus: TaskStatus) => {
    try {
      const updated = await updateTaskStatusRecord(taskId, newStatus);
      setTasks((prev) =>
        prev.map((t) => (t.task_id === updated.task_id ? updated : t))
      );
      if (viewingTask?.task_id === updated.task_id) {
        setViewingTask(updated);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `Task TSK-${taskId} moved to ${newStatus}.`,
      });
    } catch (err) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: err instanceof Error ? err.message : "Failed to update task status.",
      });
    }
  };

  const handleAssignEmployee = async (
    taskId: number,
    employeeId: number | null
  ) => {
    try {
      const updated = await updateTaskRecord(taskId, { employee_id: employeeId });
      setTasks((prev) =>
        prev.map((t) => (t.task_id === updated.task_id ? updated : t))
      );
      if (viewingTask?.task_id === updated.task_id) {
        setViewingTask(updated);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: employeeId
          ? `Assigned to ${updated.employee_name}.`
          : `Task TSK-${taskId} marked as Unassigned.`,
      });
    } catch (err) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: err instanceof Error ? err.message : "Failed to reassign employee.",
      });
    }
  };

  const handleConfirmDelete = async (taskId: number) => {
    try {
      await deleteTaskRecord(taskId);
      setTasks((prev) => prev.filter((t) => t.task_id !== taskId));
      if (viewingTask?.task_id === taskId) {
        setIsDetailsOpen(false);
        setViewingTask(null);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `Task TSK-${taskId} deleted.`,
      });
    } catch (err) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: err instanceof Error ? err.message : "Failed to delete task.",
      });
    }
  };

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
            Tasks
          </h2>
          <p className="text-slate text-sm mt-1">
            Assign field tasks to technicians, track progress, and monitor due dates.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={loadData}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-surface text-slate hover:text-ink border border-border text-xs font-semibold rounded-[var(--radius-md)] hover:bg-ivory transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
            title="Refresh tasks from database"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingTask(null);
              setIsFormOpen(true);
            }}
            className="
              inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white
              text-sm font-semibold rounded-[var(--radius-md)]
              hover:bg-indigo-hover active:scale-[0.98] transition-all duration-150
              shadow-sm hover:shadow-md cursor-pointer
            "
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <Plus size={18} strokeWidth={2.5} />
            Add Task
          </button>
        </div>
      </div>

      {/* Error State if Backend/MySQL is unreachable */}
      {loadError && (
        <div className="mb-6 p-4 rounded-[var(--radius-lg)] bg-coral-bg border border-coral/30 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={18} className="text-coral flex-shrink-0 mt-0.5" />
            <div>
              <p
                className="text-ink text-sm font-semibold"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Database Connection Error
              </p>
              <p className="text-slate text-xs mt-0.5">{loadError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadData}
            className="px-3 py-1.5 bg-surface text-ink text-xs font-semibold rounded-[var(--radius-md)] border border-border hover:bg-ivory transition-colors flex-shrink-0 cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <TaskSummaryCards tasks={tasks} />

      {/* Search & Filters */}
      <TaskToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        employeeFilter={employeeFilter}
        onEmployeeChange={setEmployeeFilter}
        overdueOnly={overdueOnly}
        onOverdueOnlyChange={setOverdueOnly}
        employees={employees}
        totalMatching={filteredTasks.length}
        totalCount={tasks.length}
        onClearFilters={handleClearFilters}
      />

      {/* Kanban Board */}
      {isLoading && tasks.length === 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              className="bg-surface rounded-[var(--radius-lg)] border border-border p-4 h-72 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <TaskKanbanBoard
          tasks={filteredTasks}
          onViewTask={(task) => {
            setViewingTask(task);
            setIsDetailsOpen(true);
          }}
          onMoveStatus={handleMoveStatus}
        />
      )}

      {/* Add / Edit Task Modal */}
      <TaskFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        initialData={editingTask}
        bookings={bookings}
        employees={employees}
        onSave={handleSaveTask}
      />

      {/* Task Details Drawer */}
      <TaskDetailsDrawer
        task={viewingTask}
        isOpen={isDetailsOpen}
        employees={employees}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingTask(null);
        }}
        onEdit={(t) => {
          setIsDetailsOpen(false);
          setEditingTask(t);
          setIsFormOpen(true);
        }}
        onDelete={(t) => {
          setDeletingTask(t);
          setIsDeleteOpen(true);
        }}
        onStatusChange={handleMoveStatus}
        onAssignEmployee={handleAssignEmployee}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteTaskDialog
        task={deletingTask}
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeletingTask(null);
        }}
        onConfirmDelete={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </motion.div>
  );
}
