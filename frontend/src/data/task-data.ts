// ============================================================
// FlowOps — Task Management API Client & Types
// Connects directly to FastAPI + MySQL backend (/api/v1/tasks).
// ============================================================

export type TaskPriority = "Low" | "Medium" | "High";
export type TaskStatus = "Pending" | "In Progress" | "Completed";

export const TASK_PRIORITIES: TaskPriority[] = ["Low", "Medium", "High"];
export const TASK_STATUSES: TaskStatus[] = ["Pending", "In Progress", "Completed"];

export interface TaskRecord {
  task_id: number;
  booking_id: number;
  employee_id: number | null;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string; // YYYY-MM-DD
  created_at: string;
  updated_at: string;
  employee_name: string | null;
  customer_name: string | null;
  service_name: string | null;
  booking_date: string | null;
  service_address: string | null;
}

export interface TaskSummary {
  total_tasks: number;
  pending_tasks: number;
  in_progress_tasks: number;
  completed_tasks: number;
  overdue_tasks: number;
}

export interface TaskFormData {
  booking_id: number | "";
  employee_id: number | null;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string;
}

export interface BookingOption {
  booking_id: number;
  customer_name: string;
  service_name: string;
  booking_date: string;
  status: string;
}

export interface EmployeeOption {
  employee_id: number;
  full_name: string;
  specialization: string;
  availability: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

async function parseError(res: Response, fallback: string): Promise<string> {
  try {
    const body = await res.json();
    if (typeof body?.detail === "string") return body.detail;
    if (Array.isArray(body?.detail) && body.detail[0]?.msg) {
      return body.detail[0].msg;
    }
  } catch {
    // ignore
  }
  return fallback;
}

export function isTaskOverdue(task: Pick<TaskRecord, "due_date" | "status">): boolean {
  if (task.status === "Completed") return false;
  const todayStr = new Date().toISOString().split("T")[0];
  return task.due_date < todayStr;
}

export async function fetchTasks(): Promise<TaskRecord[]> {
  const res = await fetch(`${API_BASE}/tasks?page=1&page_size=200`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load tasks from server."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function fetchTaskSummary(): Promise<TaskSummary> {
  const res = await fetch(`${API_BASE}/tasks/summary`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load task summary."));
  }
  return res.json();
}

export async function fetchBookingOptions(): Promise<BookingOption[]> {
  const res = await fetch(`${API_BASE}/bookings?page=1&page_size=100`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load bookings."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function fetchEmployeeOptions(): Promise<EmployeeOption[]> {
  const res = await fetch(`${API_BASE}/employees?page=1&page_size=100`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load employees."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function createTaskRecord(payload: {
  booking_id: number;
  employee_id: number | null;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string;
}): Promise<TaskRecord> {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to create task."));
  }
  return res.json();
}

export async function updateTaskRecord(
  taskId: number,
  payload: Partial<{
    booking_id: number;
    employee_id: number | null;
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    due_date: string;
  }>
): Promise<TaskRecord> {
  const res = await fetch(`${API_BASE}/tasks/${taskId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to update task."));
  }
  return res.json();
}

export async function updateTaskStatusRecord(
  taskId: number,
  status: TaskStatus
): Promise<TaskRecord> {
  const res = await fetch(`${API_BASE}/tasks/${taskId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to update task status."));
  }
  return res.json();
}

export async function deleteTaskRecord(taskId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/tasks/${taskId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to delete task."));
  }
}
