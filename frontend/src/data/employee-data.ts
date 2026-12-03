// ============================================================
// FlowOps — Employee Data Model & Management Service
// Abstraction layer for employee data persistence and operations.
// Prepared for future FastAPI integration and Tasks module linking.
// ============================================================

export type EmployeeSpecialization =
  | "AC Technician"
  | "Plumber"
  | "Electrician"
  | "Cleaning Specialist"
  | "Appliance Technician"
  | "General Maintenance";

export type EmploymentType = "Full-Time" | "Part-Time" | "Contract";

export type EmployeeAvailability = "Available" | "Busy" | "On Leave";

export const EMPLOYEE_SPECIALIZATIONS: EmployeeSpecialization[] = [
  "AC Technician",
  "Plumber",
  "Electrician",
  "Cleaning Specialist",
  "Appliance Technician",
  "General Maintenance",
];

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Full-Time",
  "Part-Time",
  "Contract",
];

export const EMPLOYEE_AVAILABILITIES: EmployeeAvailability[] = [
  "Available",
  "Busy",
  "On Leave",
];

export interface Employee {
  id: string; // Stable unique ID, e.g. "EMP-1001"
  name: string;
  email: string;
  phone: string;
  specialization: EmployeeSpecialization;
  jobTitle: string;
  employmentType: EmploymentType;
  joiningDate: string; // ISO date format YYYY-MM-DD
  availability: EmployeeAvailability;
  address?: string;
  notes?: string;
  createdAt: string; // ISO timestamp
}

export interface EmployeeFormData {
  name: string;
  email: string;
  phone: string;
  specialization: EmployeeSpecialization | "";
  jobTitle: string;
  employmentType: EmploymentType | "";
  joiningDate: string;
  availability: EmployeeAvailability;
  address: string;
  notes: string;
}

export const initialEmployees: Employee[] = [
  {
    id: "EMP-1001",
    name: "Hamza Malik",
    email: "hamza.malik@flowops.example.pk",
    phone: "+92 300 4112233",
    specialization: "AC Technician",
    jobTitle: "Senior HVAC & AC Technician",
    employmentType: "Full-Time",
    joiningDate: "2024-03-15",
    availability: "Available",
    address: "House 18, Street 4, Cavalry Ground, Lahore",
    notes: "Certified in inverter split AC diagnostics and compressor overhauls.",
    createdAt: "2024-03-15T09:00:00.000Z",
  },
  {
    id: "EMP-1002",
    name: "Ali Hassan",
    email: "ali.hassan@flowops.example.pk",
    phone: "+92 321 5223344",
    specialization: "Plumber",
    jobTitle: "Lead Plumbing Specialist",
    employmentType: "Full-Time",
    joiningDate: "2024-05-02",
    availability: "Busy",
    address: "Flat 7-B, Gulberg III, Lahore",
    notes: "Handles concealed piping, pressure pumps, and commercial leak detection.",
    createdAt: "2024-05-02T09:30:00.000Z",
  },
  {
    id: "EMP-1003",
    name: "Zara Iqbal",
    email: "zara.iqbal@flowops.example.pk",
    phone: "+92 333 6334455",
    specialization: "Cleaning Specialist",
    jobTitle: "Deep Cleaning Supervisor",
    employmentType: "Full-Time",
    joiningDate: "2024-07-10",
    availability: "Busy",
    address: "Block K, Model Town, Lahore",
    notes: "Leads post-renovation and residential deep sanitization teams.",
    createdAt: "2024-07-10T10:00:00.000Z",
  },
  {
    id: "EMP-1004",
    name: "Farhan Ahmed",
    email: "farhan.ahmed@flowops.example.pk",
    phone: "+92 301 7445566",
    specialization: "Electrician",
    jobTitle: "Master Electrician",
    employmentType: "Full-Time",
    joiningDate: "2024-02-20",
    availability: "Available",
    address: "Street 11, Johar Town Phase 1, Lahore",
    notes: "Three-phase distribution boards, UPS wiring, and smart home panels.",
    createdAt: "2024-02-20T08:45:00.000Z",
  },
  {
    id: "EMP-1005",
    name: "Usman Khan",
    email: "usman.khan@flowops.example.pk",
    phone: "+92 345 8556677",
    specialization: "Appliance Technician",
    jobTitle: "Home Appliance Engineer",
    employmentType: "Full-Time",
    joiningDate: "2024-09-01",
    availability: "Available",
    address: "Sector C, Bahria Town, Lahore",
    notes: "Specializes in front-load washing machines, refrigerators, and water heaters.",
    createdAt: "2024-09-01T09:15:00.000Z",
  },
  {
    id: "EMP-1006",
    name: "Sanaullah Sheikh",
    email: "sanaullah.sheikh@flowops.example.pk",
    phone: "+92 312 9667788",
    specialization: "General Maintenance",
    jobTitle: "Facility Maintenance Technician",
    employmentType: "Full-Time",
    joiningDate: "2024-11-12",
    availability: "On Leave",
    address: "Block D, Faisal Town, Lahore",
    notes: "Scheduled annual leave until next Monday.",
    createdAt: "2024-11-12T10:00:00.000Z",
  },
  {
    id: "EMP-1007",
    name: "Bilal Qureshi",
    email: "bilal.qureshi@flowops.example.pk",
    phone: "+92 322 1778899",
    specialization: "AC Technician",
    jobTitle: "HVAC Field Technician",
    employmentType: "Part-Time",
    joiningDate: "2025-01-18",
    availability: "Available",
    address: "24-A, Garden Town, Lahore",
    notes: "Available morning and afternoon slots for routine AC servicing.",
    createdAt: "2025-01-18T11:00:00.000Z",
  },
  {
    id: "EMP-1008",
    name: "Mariam Tariq",
    email: "mariam.tariq@flowops.example.pk",
    phone: "+92 304 2889900",
    specialization: "Cleaning Specialist",
    jobTitle: "Residential Hygiene Specialist",
    employmentType: "Part-Time",
    joiningDate: "2025-03-04",
    availability: "Available",
    address: "Block E, Wapda Town, Lahore",
    notes: "Upholstery, carpet steam cleaning, and kitchen degreasing.",
    createdAt: "2025-03-04T09:30:00.000Z",
  },
  {
    id: "EMP-1009",
    name: "Kashif Mehmood",
    email: "kashif.mehmood@flowops.example.pk",
    phone: "+92 331 3990011",
    specialization: "Electrician",
    jobTitle: "Solar & Electrical Technician",
    employmentType: "Contract",
    joiningDate: "2025-04-22",
    availability: "Busy",
    address: "Phase 5, DHA, Lahore",
    notes: "Contracted for hybrid solar inverter installations and earthing audits.",
    createdAt: "2025-04-22T08:00:00.000Z",
  },
  {
    id: "EMP-1010",
    name: "Noman Siddiqui",
    email: "noman.siddiqui@flowops.example.pk",
    phone: "+92 300 4001122",
    specialization: "Plumber",
    jobTitle: "Sanitary & Pipework Technician",
    employmentType: "Full-Time",
    joiningDate: "2025-06-14",
    availability: "Available",
    address: "Shadman 1, Jail Road, Lahore",
    notes: "Experienced in bathroom fittings, geyser lines, and tank automation.",
    createdAt: "2025-06-14T10:15:00.000Z",
  },
  {
    id: "EMP-1011",
    name: "Rizwan Butt",
    email: "rizwan.butt@flowops.example.pk",
    phone: "+92 323 5112233",
    specialization: "Appliance Technician",
    jobTitle: "Cooling & Kitchen Appliance Tech",
    employmentType: "Contract",
    joiningDate: "2025-08-09",
    availability: "On Leave",
    address: "Canal View Housing Society, Lahore",
    notes: "Microwave, built-in oven, and commercial chiller repair specialist.",
    createdAt: "2025-08-09T09:45:00.000Z",
  },
  {
    id: "EMP-1012",
    name: "Amina Nawaz",
    email: "amina.nawaz@flowops.example.pk",
    phone: "+92 334 6223344",
    specialization: "Cleaning Specialist",
    jobTitle: "Commercial Cleaning Coordinator",
    employmentType: "Full-Time",
    joiningDate: "2025-09-25",
    availability: "Available",
    address: "Sector F, Phase 4, DHA, Lahore",
    notes: "Coordinates office and clinic sanitization schedules.",
    createdAt: "2025-09-25T11:20:00.000Z",
  },
  {
    id: "EMP-1013",
    name: "Junaid Akram",
    email: "junaid.akram@flowops.example.pk",
    phone: "+92 305 7334455",
    specialization: "General Maintenance",
    jobTitle: "Handyman & Carpentry Specialist",
    employmentType: "Part-Time",
    joiningDate: "2025-11-03",
    availability: "Busy",
    address: "College Road, Township, Lahore",
    notes: "Door hardware, cabinet alignment, waterproofing, and minor masonry.",
    createdAt: "2025-11-03T12:00:00.000Z",
  },
  {
    id: "EMP-1014",
    name: "Taimoor Raza",
    email: "taimoor.raza@flowops.example.pk",
    phone: "+92 313 8445566",
    specialization: "AC Technician",
    jobTitle: "Junior HVAC Technician",
    employmentType: "Full-Time",
    joiningDate: "2026-01-12",
    availability: "Available",
    address: "Pine Avenue, Lake City, Lahore",
    notes: "Supports seasonal AC tune-ups, coil washing, and refrigerant top-ups.",
    createdAt: "2026-01-12T09:00:00.000Z",
  },
];

const STORAGE_KEY = "flowops_employees_v1";

/**
 * Validates that a parsed item from localStorage has the minimum required Employee shape.
 */
function isValidEmployeeRecord(item: unknown): item is Employee {
  if (!item || typeof item !== "object") return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    record.id.trim().length > 0 &&
    typeof record.name === "string" &&
    record.name.trim().length > 0 &&
    typeof record.email === "string" &&
    typeof record.phone === "string" &&
    EMPLOYEE_SPECIALIZATIONS.includes(record.specialization as EmployeeSpecialization) &&
    typeof record.jobTitle === "string" &&
    EMPLOYMENT_TYPES.includes(record.employmentType as EmploymentType) &&
    typeof record.joiningDate === "string" &&
    EMPLOYEE_AVAILABILITIES.includes(record.availability as EmployeeAvailability)
  );
}

/**
 * Safely retrieves employees from localStorage with fallback to default dataset.
 */
export function getStoredEmployees(): Employee[] {
  if (typeof window === "undefined") {
    return initialEmployees;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
      return initialEmployees;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(isValidEmployeeRecord);
      if (valid.length > 0 || parsed.length === 0) {
        return valid;
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
    return initialEmployees;
  } catch (error) {
    console.warn("Failed to load employees from localStorage, using fallback:", error);
    return initialEmployees;
  }
}

/**
 * Saves employees array to localStorage.
 */
export function saveStoredEmployees(employees: Employee[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  } catch (error) {
    console.error("Failed to persist employees to localStorage:", error);
  }
}

/**
 * Checks whether an employee is referenced by existing task records.
 * Prepared for Task 6 integration: checks stored tasks if present without inventing assignments.
 */
export function checkEmployeeDeletionSafety(
  employee: Employee
): { canDelete: boolean; taskRef?: string; reason?: string } {
  if (typeof window !== "undefined") {
    try {
      const rawTasks = localStorage.getItem("flowops_tasks_v1");
      if (rawTasks) {
        const parsed = JSON.parse(rawTasks);
        if (Array.isArray(parsed)) {
          const linkedTask = parsed.find(
            (t: Record<string, unknown>) =>
              t &&
              (t.employeeId === employee.id ||
                t.assigneeId === employee.id ||
                (typeof t.assignee === "string" &&
                  t.assignee.toLowerCase().trim() === employee.name.toLowerCase().trim()))
          );
          if (linkedTask) {
            return {
              canDelete: false,
              taskRef: typeof linkedTask.id === "string" ? linkedTask.id : "Active Task",
              reason: `Assigned to task ${typeof linkedTask.id === "string" ? linkedTask.id : ""}`.trim(),
            };
          }
        }
      }
    } catch {
      // Ignore malformed task storage
    }
  }
  return { canDelete: true };
}

/**
 * Validates employee form fields shared between add and update operations.
 */
function validateEmployeeInput(
  employees: Employee[],
  formData: EmployeeFormData,
  excludeId?: string
): { valid: true } | { valid: false; error: string } {
  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim().toLowerCase();
  const trimmedPhone = formData.phone.trim();
  const trimmedJobTitle = formData.jobTitle.trim();

  if (!trimmedName) {
    return { valid: false, error: "Full name is required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const emailTaken = employees.some(
    (e) => e.id !== excludeId && e.email.toLowerCase().trim() === trimmedEmail
  );
  if (emailTaken) {
    return {
      valid: false,
      error: `An employee with email "${trimmedEmail}" already exists.`,
    };
  }

  if (!trimmedPhone) {
    return { valid: false, error: "Phone number is required." };
  }
  const phoneDigits = trimmedPhone.replace(/\D/g, "");
  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    return {
      valid: false,
      error: "Please enter a valid phone number (e.g. +92 300 1234567).",
    };
  }

  if (!formData.specialization || !EMPLOYEE_SPECIALIZATIONS.includes(formData.specialization)) {
    return { valid: false, error: "Please select a specialization." };
  }

  if (!trimmedJobTitle) {
    return { valid: false, error: "Job title is required." };
  }

  if (!formData.employmentType || !EMPLOYMENT_TYPES.includes(formData.employmentType)) {
    return { valid: false, error: "Please select an employment type." };
  }

  if (!formData.joiningDate) {
    return { valid: false, error: "Joining date is required." };
  }
  const joining = new Date(formData.joiningDate + "T00:00:00");
  if (Number.isNaN(joining.getTime())) {
    return { valid: false, error: "Please enter a valid joining date." };
  }
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);
  if (joining > todayEnd) {
    return { valid: false, error: "Joining date cannot be in the future." };
  }

  if (!EMPLOYEE_AVAILABILITIES.includes(formData.availability)) {
    return { valid: false, error: "Please select a valid availability status." };
  }

  return { valid: true };
}

/**
 * Adds a new employee with automatic stable ID generation and validation.
 */
export function addEmployeeRecord(
  employees: Employee[],
  formData: EmployeeFormData
): { success: boolean; employee?: Employee; error?: string; updatedList: Employee[] } {
  const validation = validateEmployeeInput(employees, formData);
  if (!validation.valid) {
    return { success: false, error: validation.error, updatedList: employees };
  }

  const maxNumber = employees.reduce((max, emp) => {
    const match = emp.id.match(/\d+/);
    if (match) {
      const num = parseInt(match[0], 10);
      return num > max ? num : max;
    }
    return max;
  }, 1000);

  const newEmployee: Employee = {
    id: `EMP-${maxNumber + 1}`,
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    phone: formData.phone.trim(),
    specialization: formData.specialization as EmployeeSpecialization,
    jobTitle: formData.jobTitle.trim(),
    employmentType: formData.employmentType as EmploymentType,
    joiningDate: formData.joiningDate,
    availability: formData.availability,
    address: formData.address.trim() || undefined,
    notes: formData.notes.trim() || undefined,
    createdAt: new Date().toISOString(),
  };

  const updatedList = [newEmployee, ...employees];
  saveStoredEmployees(updatedList);

  return {
    success: true,
    employee: newEmployee,
    updatedList,
  };
}

/**
 * Updates an existing employee record with validation.
 */
export function updateEmployeeRecord(
  employees: Employee[],
  id: string,
  formData: EmployeeFormData
): { success: boolean; employee?: Employee; error?: string; updatedList: Employee[] } {
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) {
    return { success: false, error: "Employee not found.", updatedList: employees };
  }

  const validation = validateEmployeeInput(employees, formData, id);
  if (!validation.valid) {
    return { success: false, error: validation.error, updatedList: employees };
  }

  const existing = employees[index];
  const updatedEmployee: Employee = {
    ...existing,
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    phone: formData.phone.trim(),
    specialization: formData.specialization as EmployeeSpecialization,
    jobTitle: formData.jobTitle.trim(),
    employmentType: formData.employmentType as EmploymentType,
    joiningDate: formData.joiningDate,
    availability: formData.availability,
    address: formData.address.trim() || undefined,
    notes: formData.notes.trim() || undefined,
  };

  const updatedList = [...employees];
  updatedList[index] = updatedEmployee;
  saveStoredEmployees(updatedList);

  return {
    success: true,
    employee: updatedEmployee,
    updatedList,
  };
}

/**
 * Updates only an employee's availability status and persists to localStorage.
 */
export function updateEmployeeAvailability(
  employees: Employee[],
  id: string,
  availability: EmployeeAvailability
): { success: boolean; employee?: Employee; error?: string; updatedList: Employee[] } {
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) {
    return { success: false, error: "Employee not found.", updatedList: employees };
  }

  const updatedEmployee: Employee = {
    ...employees[index],
    availability,
  };

  const updatedList = [...employees];
  updatedList[index] = updatedEmployee;
  saveStoredEmployees(updatedList);

  return {
    success: true,
    employee: updatedEmployee,
    updatedList,
  };
}

/**
 * Deletes an employee record if not referenced by existing tasks.
 */
export function deleteEmployeeRecord(
  employees: Employee[],
  id: string
): { success: boolean; error?: string; updatedList: Employee[] } {
  const target = employees.find((e) => e.id === id);
  if (!target) {
    return { success: false, error: "Employee not found.", updatedList: employees };
  }

  const safety = checkEmployeeDeletionSafety(target);
  if (!safety.canDelete) {
    return {
      success: false,
      error: `Cannot delete ${target.name}: Referenced by ${safety.taskRef || "existing tasks"}. Reassign tasks before removing this employee.`,
      updatedList: employees,
    };
  }

  const updatedList = employees.filter((e) => e.id !== id);
  saveStoredEmployees(updatedList);

  return {
    success: true,
    updatedList,
  };
}
