// ============================================================
// FlowOps — Booking Data Model & Management Service
// Abstraction layer for relational appointment bookings & scheduling.
// ============================================================

import { getStoredCustomers, type Customer } from "./customer-data";
import { getStoredServices, type Service } from "./service-data";

export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export const VALID_STATUS_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

export interface BookingRecord {
  id: string; // e.g. "BK-1042"
  customerId: string; // references Customer.id
  serviceId: string; // references Service.id
  date: string; // "YYYY-MM-DD" e.g. "2026-10-22"
  time: string; // e.g. "10:00 AM"
  address: string;
  amount: number; // in PKR
  status: BookingStatus;
  specialInstructions?: string;
  createdAt: string; // YYYY-MM-DD
}

export interface ResolvedBooking extends BookingRecord {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceName: string;
  serviceCategory: string;
  serviceDuration: number;
  serviceDescription?: string;
  estimatedAmount: number;
}

export const initialBookings: BookingRecord[] = [
  {
    id: "BK-1042",
    customerId: "CUST-1001", // Ahmed Raza
    serviceId: "SRV-1001", // AC General Service
    date: "2026-10-22",
    time: "10:00 AM",
    address: "House 42-Y, Phase 3, DHA, Lahore",
    amount: 3500,
    status: "Confirmed",
    specialInstructions: "Ring bell at side gate. Inverter unit is on 1st floor terrace.",
    createdAt: "2026-10-18",
  },
  {
    id: "BK-1041",
    customerId: "CUST-1002", // Fatima Noor
    serviceId: "SRV-1009", // Deep Home Cleaning
    date: "2026-10-22",
    time: "09:30 AM",
    address: "Flat 18-B, Block C, Gulberg III, Lahore",
    amount: 12000,
    status: "Pending",
    specialInstructions: "Focus especially on kitchen grease cabinets and windows.",
    createdAt: "2026-10-19",
  },
  {
    id: "BK-1040",
    customerId: "CUST-1003", // Hassan Ali
    serviceId: "SRV-1005", // Bathroom Plumbing Inspection
    date: "2026-10-21",
    time: "11:00 AM",
    address: "105-K, Model Town, Lahore",
    amount: 2000,
    status: "In Progress",
    specialInstructions: "Main master bathroom leak near concealed cold water pipe.",
    createdAt: "2026-10-19",
  },
  {
    id: "BK-1039",
    customerId: "CUST-1004", // Ayesha Malik
    serviceId: "SRV-1007", // Electrical Wiring Repair
    date: "2026-10-21",
    time: "02:00 PM",
    address: "74-J, Johar Town, Phase 1, Lahore",
    amount: 3000,
    status: "Confirmed",
    specialInstructions: "Circuit breaker trips whenever AC and microwave run together.",
    createdAt: "2026-10-17",
  },
  {
    id: "BK-1038",
    customerId: "CUST-1005", // Usman Tariq
    serviceId: "SRV-1004", // Pipe Leakage Repair
    date: "2026-10-20",
    time: "03:30 PM",
    address: "12-Sector C, Bahria Town, Lahore",
    amount: 2500,
    status: "Completed",
    specialInstructions: "Replaced main brass ball valve in backyard pump line.",
    createdAt: "2026-10-16",
  },
  {
    id: "BK-1037",
    customerId: "CUST-1006", // Sana Javed
    serviceId: "SRV-1002", // AC Gas Refilling
    date: "2026-10-20",
    time: "01:00 PM",
    address: "12-A, Faisal Town, Lahore",
    amount: 6500,
    status: "Cancelled",
    specialInstructions: "Client had to travel out of city on short notice.",
    createdAt: "2026-10-15",
  },
  {
    id: "BK-1036",
    customerId: "CUST-1007", // Bilal Hussain
    serviceId: "SRV-1009", // Deep Home Cleaning
    date: "2026-10-19",
    time: "10:00 AM",
    address: "88-Main Boulevard, Garden Town, Lahore",
    amount: 12000,
    status: "Completed",
    specialInstructions: "Post-paint thorough sanitization and dust removal.",
    createdAt: "2026-10-14",
  },
  {
    id: "BK-1035",
    customerId: "CUST-1008", // Maryam Sheikh
    serviceId: "SRV-1004", // Pipe Leakage Repair
    date: "2026-10-19",
    time: "04:00 PM",
    address: "230-E, Wapda Town, Lahore",
    amount: 2500,
    status: "Completed",
    specialInstructions: "Unclogged kitchen sink drain line and resealed joints.",
    createdAt: "2026-10-15",
  },
  {
    id: "BK-1043",
    customerId: "CUST-1009", // Zainab Qureshi
    serviceId: "SRV-1008", // Ceiling Fan Installation
    date: "2026-10-23",
    time: "11:30 AM",
    address: "56-L, Phase 5, DHA, Lahore",
    amount: 1800,
    status: "Confirmed",
    specialInstructions: "Install two energy saver BLDC fans in upper floor bedrooms.",
    createdAt: "2026-10-19",
  },
  {
    id: "BK-1044",
    customerId: "CUST-1011", // Hina Farooq
    serviceId: "SRV-1006", // Water Tank Cleaning
    date: "2026-10-23",
    time: "02:30 PM",
    address: "19-Golf View, Sector J, Phase 6, DHA, Lahore",
    amount: 5000,
    status: "Pending",
    specialInstructions: "Underground concrete water reservoir needs vacuum desiltation.",
    createdAt: "2026-10-20",
  },
  {
    id: "BK-1045",
    customerId: "CUST-1012", // Kamran Akram
    serviceId: "SRV-1011", // Washing Machine Repair
    date: "2026-10-24",
    time: "10:00 AM",
    address: "82-Shadman 1, Jail Road, Lahore",
    amount: 4000,
    status: "Confirmed",
    specialInstructions: "Automatic front load washer drum vibrating excessively on spin cycle.",
    createdAt: "2026-10-20",
  },
  {
    id: "BK-1046",
    customerId: "CUST-1013", // Nadia Parveen
    serviceId: "SRV-1012", // Refrigerator Inspection
    date: "2026-10-24",
    time: "01:30 PM",
    address: "45-B, Canal View Housing Society, Lahore",
    amount: 2500,
    status: "Pending",
    specialInstructions: "Bottom refrigerator section not chilling properly; freezer working fine.",
    createdAt: "2026-10-20",
  },
  {
    id: "BK-1047",
    customerId: "CUST-1015", // Rabia Zubair
    serviceId: "SRV-1001", // AC General Service
    date: "2026-10-25",
    time: "10:30 AM",
    address: "67-Sector F, Phase 4, DHA, Lahore",
    amount: 3500,
    status: "Confirmed",
    specialInstructions: "Routine pre-winter AC servicing and coil washing.",
    createdAt: "2026-10-19",
  },
  {
    id: "BK-1048",
    customerId: "CUST-1016", // Saad Munir
    serviceId: "SRV-1007", // Electrical Wiring Repair
    date: "2026-10-25",
    time: "03:00 PM",
    address: "31-College Road, Township, Lahore",
    amount: 3000,
    status: "Confirmed",
    specialInstructions: "Fix neutral loop in ground floor electrical distribution board.",
    createdAt: "2026-10-18",
  },
  {
    id: "BK-1049",
    customerId: "CUST-1003", // Hassan Ali
    serviceId: "SRV-1006", // Water Tank Cleaning
    date: "2026-10-26",
    time: "09:00 AM",
    address: "105-K, Model Town, Lahore",
    amount: 5000,
    status: "Pending",
    specialInstructions: "Clean overhead fibreglass tank and inspect float ball valve.",
    createdAt: "2026-10-20",
  },
  {
    id: "BK-1050",
    customerId: "CUST-1001", // Ahmed Raza
    serviceId: "SRV-1005", // Bathroom Plumbing Inspection
    date: "2026-10-21",
    time: "04:30 PM",
    address: "House 42-Y, Phase 3, DHA, Lahore",
    amount: 2000,
    status: "Confirmed",
    specialInstructions: "Inspect terrace drain pipe blockage.",
    createdAt: "2026-10-19",
  },
  {
    id: "BK-1051",
    customerId: "CUST-1004", // Ayesha Malik
    serviceId: "SRV-1008", // Ceiling Fan Installation
    date: "2026-10-18",
    time: "11:00 AM",
    address: "74-J, Johar Town, Phase 1, Lahore",
    amount: 1800,
    status: "Completed",
    specialInstructions: "Dining room fan replaced.",
    createdAt: "2026-10-14",
  },
  {
    id: "BK-1052",
    customerId: "CUST-1005", // Usman Tariq
    serviceId: "SRV-1011", // Washing Machine Repair
    date: "2026-10-17",
    time: "02:00 PM",
    address: "12-Sector C, Bahria Town, Lahore",
    amount: 4000,
    status: "Completed",
    specialInstructions: "Drum bearing replaced and tested.",
    createdAt: "2026-10-13",
  },
];

const STORAGE_KEY = "flowops_bookings_v1";

/**
 * Safely retrieves bookings from localStorage with fallback to default dataset.
 */
export function getStoredBookings(): BookingRecord[] {
  if (typeof window === "undefined") {
    return initialBookings;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialBookings));
      return initialBookings;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return initialBookings;
  } catch (error) {
    console.warn("Failed to load bookings from localStorage, using fallback:", error);
    return initialBookings;
  }
}

/**
 * Saves bookings array to localStorage.
 */
export function saveStoredBookings(bookings: BookingRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch (error) {
    console.error("Failed to persist bookings to localStorage:", error);
  }
}

/**
 * Resolves a single booking by joining its customerId and serviceId with live records.
 */
export function resolveBooking(
  b: BookingRecord,
  customersList?: Customer[],
  servicesList?: Service[]
): ResolvedBooking {
  const customers = customersList || getStoredCustomers();
  const services = servicesList || getStoredServices();

  const customer = customers.find((c) => c.id === b.customerId);
  const service = services.find((s) => s.id === b.serviceId);

  return {
    ...b,
    customerName: customer ? customer.name : "Customer " + b.customerId,
    customerPhone: customer ? customer.phone : "N/A",
    customerEmail: customer ? customer.email : "N/A",
    serviceName: service ? service.name : "Service " + b.serviceId,
    serviceCategory: service ? service.category : "General Service",
    serviceDuration: service ? service.durationMinutes : 60,
    serviceDescription: service ? service.description : undefined,
    estimatedAmount: b.amount,
  };
}

/**
 * Resolves an array of bookings with live customer and service records.
 */
export function resolveAllBookings(
  bookings: BookingRecord[],
  customersList?: Customer[],
  servicesList?: Service[]
): ResolvedBooking[] {
  const customers = customersList || getStoredCustomers();
  const services = servicesList || getStoredServices();

  return bookings.map((b) => resolveBooking(b, customers, services));
}

/**
 * Adds a new booking record with automated ID generation and validation.
 */
export function addBookingRecord(
  bookings: BookingRecord[],
  formData: {
    customerId: string;
    serviceId: string;
    date: string;
    time: string;
    address: string;
    amount: number;
    status: BookingStatus;
    specialInstructions?: string;
  }
): { success: boolean; booking?: BookingRecord; error?: string; updatedList: BookingRecord[] } {
  if (!formData.customerId) {
    return { success: false, error: "Please select an existing customer", updatedList: bookings };
  }
  if (!formData.serviceId) {
    return { success: false, error: "Please select an active service", updatedList: bookings };
  }
  if (!formData.date) {
    return { success: false, error: "Booking date is required", updatedList: bookings };
  }

  // Prevent scheduling new bookings in the past (before today)
  const today = new Date().toISOString().split("T")[0];
  if (formData.date < today) {
    return { success: false, error: "New bookings cannot be scheduled on past dates", updatedList: bookings };
  }

  if (!formData.time.trim()) {
    return { success: false, error: "Appointment time is required", updatedList: bookings };
  }
  if (!formData.address.trim()) {
    return { success: false, error: "Service location address is required", updatedList: bookings };
  }
  if (isNaN(formData.amount) || formData.amount <= 0) {
    return { success: false, error: "Estimated amount must be greater than zero", updatedList: bookings };
  }

  // Warn on exact duplicate (same customer, service, date, and time)
  const isDuplicate = bookings.some(
    (b) =>
      b.customerId === formData.customerId &&
      b.serviceId === formData.serviceId &&
      b.date === formData.date &&
      b.time === formData.time &&
      b.status !== "Cancelled"
  );
  if (isDuplicate) {
    return {
      success: false,
      error: "An active booking already exists for this customer, service, date, and time slot.",
      updatedList: bookings,
    };
  }

  // Generate next unique booking ID
  const maxNumber = bookings.reduce((max, b) => {
    const match = b.id.match(/\d+/);
    if (match) {
      const num = parseInt(match[0], 10);
      return num > max ? num : max;
    }
    return max;
  }, 1000);

  const newId = `BK-${maxNumber + 1}`;

  const newBooking: BookingRecord = {
    id: newId,
    customerId: formData.customerId,
    serviceId: formData.serviceId,
    date: formData.date,
    time: formData.time.trim(),
    address: formData.address.trim(),
    amount: Number(formData.amount),
    status: formData.status || "Pending",
    specialInstructions: formData.specialInstructions?.trim() || undefined,
    createdAt: today,
  };

  const updatedList = [newBooking, ...bookings];
  saveStoredBookings(updatedList);

  return {
    success: true,
    booking: newBooking,
    updatedList,
  };
}

/**
 * Updates an existing booking record.
 */
export function updateBookingRecord(
  bookings: BookingRecord[],
  id: string,
  formData: {
    customerId: string;
    serviceId: string;
    date: string;
    time: string;
    address: string;
    amount: number;
    status: BookingStatus;
    specialInstructions?: string;
  }
): { success: boolean; booking?: BookingRecord; error?: string; updatedList: BookingRecord[] } {
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) {
    return { success: false, error: "Booking record not found", updatedList: bookings };
  }

  const existing = bookings[index];

  if (!formData.customerId) {
    return { success: false, error: "Please select an existing customer", updatedList: bookings };
  }
  if (!formData.serviceId) {
    return { success: false, error: "Please select an active service", updatedList: bookings };
  }
  if (!formData.date) {
    return { success: false, error: "Booking date is required", updatedList: bookings };
  }

  // If date was changed to a new date, cannot be before today
  const today = new Date().toISOString().split("T")[0];
  if (formData.date !== existing.date && formData.date < today) {
    return { success: false, error: "Cannot reschedule an appointment into the past", updatedList: bookings };
  }

  if (!formData.time.trim()) {
    return { success: false, error: "Appointment time is required", updatedList: bookings };
  }
  if (!formData.address.trim()) {
    return { success: false, error: "Service location address is required", updatedList: bookings };
  }

  const updatedBooking: BookingRecord = {
    ...existing,
    customerId: formData.customerId,
    serviceId: formData.serviceId,
    date: formData.date,
    time: formData.time.trim(),
    address: formData.address.trim(),
    amount: Number(formData.amount),
    status: formData.status,
    specialInstructions: formData.specialInstructions?.trim() || undefined,
  };

  const updatedList = [...bookings];
  updatedList[index] = updatedBooking;
  saveStoredBookings(updatedList);

  return {
    success: true,
    booking: updatedBooking,
    updatedList,
  };
}

/**
 * Transitions booking status according to valid lifecycle state rules.
 */
export function updateBookingStatus(
  bookings: BookingRecord[],
  id: string,
  nextStatus: BookingStatus
): { success: boolean; error?: string; updatedList: BookingRecord[] } {
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) {
    return { success: false, error: "Booking record not found", updatedList: bookings };
  }

  const current = bookings[index];
  if (current.status === nextStatus) {
    return { success: true, updatedList: bookings };
  }

  const validTransitions = VALID_STATUS_TRANSITIONS[current.status] || [];
  if (!validTransitions.includes(nextStatus)) {
    return {
      success: false,
      error: `Invalid status transition: "${current.status}" cannot transition to "${nextStatus}".`,
      updatedList: bookings,
    };
  }

  const updatedBooking: BookingRecord = {
    ...current,
    status: nextStatus,
  };

  const updatedList = [...bookings];
  updatedList[index] = updatedBooking;
  saveStoredBookings(updatedList);

  return {
    success: true,
    updatedList,
  };
}

/**
 * Cancels a booking record.
 */
export function cancelBookingRecord(
  bookings: BookingRecord[],
  id: string
): { success: boolean; error?: string; updatedList: BookingRecord[] } {
  return updateBookingStatus(bookings, id, "Cancelled");
}
