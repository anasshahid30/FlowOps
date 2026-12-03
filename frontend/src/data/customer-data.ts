// ============================================================
// FlowOps — Customer Data Model & Management Service
// Abstraction layer for customer data persistence and operations.
// ============================================================

import { recentBookings, type Booking } from "./mock-data";

export interface Customer {
  id: string; // e.g. "CUST-1001"
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalBookings: number;
  customerSince: string; // ISO date format YYYY-MM-DD
  status: "Active" | "Inactive";
}

export const initialCustomers: Customer[] = [
  {
    id: "CUST-1001",
    name: "Ahmed Raza",
    email: "ahmed.raza@example.pk",
    phone: "+92 300 4567890",
    address: "House 42-Y, Phase 3, DHA",
    city: "Lahore",
    totalBookings: 4,
    customerSince: "2025-08-12",
    status: "Active",
  },
  {
    id: "CUST-1002",
    name: "Fatima Noor",
    email: "fatima.noor@example.pk",
    phone: "+92 321 8765432",
    address: "Flat 18-B, Block C, Gulberg III",
    city: "Lahore",
    totalBookings: 3,
    customerSince: "2025-09-20",
    status: "Active",
  },
  {
    id: "CUST-1003",
    name: "Hassan Ali",
    email: "hassan.ali@example.pk",
    phone: "+92 333 1122334",
    address: "105-K, Model Town",
    city: "Lahore",
    totalBookings: 5,
    customerSince: "2025-06-05",
    status: "Active",
  },
  {
    id: "CUST-1004",
    name: "Ayesha Malik",
    email: "ayesha.malik@example.pk",
    phone: "+92 301 9988776",
    address: "74-J, Johar Town, Phase 1",
    city: "Lahore",
    totalBookings: 2,
    customerSince: "2025-11-18",
    status: "Active",
  },
  {
    id: "CUST-1005",
    name: "Usman Tariq",
    email: "usman.tariq@example.pk",
    phone: "+92 345 5544332",
    address: "12-Sector C, Bahria Town",
    city: "Lahore",
    totalBookings: 6,
    customerSince: "2025-05-14",
    status: "Active",
  },
  {
    id: "CUST-1006",
    name: "Sana Javed",
    email: "sana.javed@example.pk",
    phone: "+92 312 3344556",
    address: "12-A, Faisal Town",
    city: "Lahore",
    totalBookings: 1,
    customerSince: "2026-01-10",
    status: "Inactive",
  },
  {
    id: "CUST-1007",
    name: "Bilal Hussain",
    email: "bilal.hussain@example.pk",
    phone: "+92 322 7788990",
    address: "88-Main Boulevard, Garden Town",
    city: "Lahore",
    totalBookings: 8,
    customerSince: "2025-03-22",
    status: "Active",
  },
  {
    id: "CUST-1008",
    name: "Maryam Sheikh",
    email: "maryam.sheikh@example.pk",
    phone: "+92 304 6655443",
    address: "230-E, Wapda Town",
    city: "Lahore",
    totalBookings: 2,
    customerSince: "2025-10-30",
    status: "Active",
  },
  {
    id: "CUST-1009",
    name: "Zainab Qureshi",
    email: "zainab.qureshi@example.pk",
    phone: "+92 331 4455667",
    address: "56-L, Phase 5, DHA",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-02-14",
    status: "Active",
  },
  {
    id: "CUST-1010",
    name: "Tariq Mehmood",
    email: "tariq.mehmood@example.pk",
    phone: "+92 300 1234567",
    address: "14-Civic Centre, New Garden Town",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-03-01",
    status: "Inactive",
  },
  {
    id: "CUST-1011",
    name: "Hina Farooq",
    email: "hina.farooq@example.pk",
    phone: "+92 323 9876543",
    address: "19-Golf View, Sector J, Phase 6, DHA",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-01-25",
    status: "Active",
  },
  {
    id: "CUST-1012",
    name: "Kamran Akram",
    email: "kamran.akram@example.pk",
    phone: "+92 334 2233445",
    address: "82-Shadman 1, Jail Road",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2025-12-08",
    status: "Active",
  },
  {
    id: "CUST-1013",
    name: "Nadia Parveen",
    email: "nadia.parveen@example.pk",
    phone: "+92 305 7766554",
    address: "45-B, Canal View Housing Society",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-02-28",
    status: "Active",
  },
  {
    id: "CUST-1014",
    name: "Omar Farooq",
    email: "omar.farooq@example.pk",
    phone: "+92 313 8899001",
    address: "102-Pine Avenue, Lake City",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2025-07-19",
    status: "Inactive",
  },
  {
    id: "CUST-1015",
    name: "Rabia Zubair",
    email: "rabia.zubair@example.pk",
    phone: "+92 324 3322114",
    address: "67-Sector F, Phase 4, DHA",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-03-12",
    status: "Active",
  },
  {
    id: "CUST-1016",
    name: "Saad Munir",
    email: "saad.munir@example.pk",
    phone: "+92 302 5566778",
    address: "31-College Road, Township",
    city: "Lahore",
    totalBookings: 0,
    customerSince: "2026-02-05",
    status: "Active",
  },
];

const STORAGE_KEY = "flowops_customers_v1";

/**
 * Safely retrieves customers from localStorage with fallback to default dataset.
 */
export function getStoredCustomers(): Customer[] {
  if (typeof window === "undefined") {
    return initialCustomers;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCustomers));
      return initialCustomers;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return initialCustomers;
  } catch (error) {
    console.warn("Failed to load customers from localStorage, using fallback:", error);
    return initialCustomers;
  }
}

/**
 * Saves customers array to localStorage.
 */
export function saveStoredCustomers(customers: Customer[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (error) {
    console.error("Failed to persist customers to localStorage:", error);
  }
}

/**
 * Checks whether a customer is referenced by existing bookings.
 */
export function checkCustomerDeletionSafety(
  customer: Customer
): { canDelete: boolean; bookingRef?: string; service?: string } {
  const match = recentBookings.find(
    (b) => b.customer.toLowerCase().trim() === customer.name.toLowerCase().trim()
  );
  if (match) {
    return {
      canDelete: false,
      bookingRef: match.id,
      service: match.service,
    };
  }
  return { canDelete: true };
}

/**
 * Retrieves all bookings associated with a customer name from recentBookings.
 */
export function getCustomerRelatedBookings(customerName: string): Booking[] {
  return recentBookings.filter(
    (b) => b.customer.toLowerCase().trim() === customerName.toLowerCase().trim()
  );
}

/**
 * Adds a new customer to the collection with automatic ID generation and validation.
 */
export function addCustomerRecord(
  customers: Customer[],
  formData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    status: "Active" | "Inactive";
  }
): { success: boolean; customer?: Customer; error?: string; updatedList: Customer[] } {
  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim().toLowerCase();
  const trimmedPhone = formData.phone.trim();
  const trimmedAddress = formData.address.trim();
  const trimmedCity = formData.city.trim() || "Lahore";

  if (!trimmedName) {
    return { success: false, error: "Customer name is required", updatedList: customers };
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return { success: false, error: "Please enter a valid email address", updatedList: customers };
  }

  // Uniqueness check
  const exists = customers.some(
    (c) => c.email.toLowerCase().trim() === trimmedEmail
  );
  if (exists) {
    return {
      success: false,
      error: `A customer with email "${trimmedEmail}" already exists`,
      updatedList: customers,
    };
  }

  if (!trimmedPhone) {
    return { success: false, error: "Phone number is required", updatedList: customers };
  }

  if (!trimmedAddress) {
    return { success: false, error: "Address is required", updatedList: customers };
  }

  // Generate next unique ID
  const maxNumber = customers.reduce((max, c) => {
    const match = c.id.match(/\d+/);
    if (match) {
      const num = parseInt(match[0], 10);
      return num > max ? num : max;
    }
    return max;
  }, 1000);

  const newId = `CUST-${maxNumber + 1}`;
  const today = new Date().toISOString().split("T")[0];

  const newCustomer: Customer = {
    id: newId,
    name: trimmedName,
    email: trimmedEmail,
    phone: trimmedPhone,
    address: trimmedAddress,
    city: trimmedCity,
    totalBookings: 0,
    customerSince: today,
    status: formData.status,
  };

  const updatedList = [newCustomer, ...customers];
  saveStoredCustomers(updatedList);

  return {
    success: true,
    customer: newCustomer,
    updatedList,
  };
}

/**
 * Updates an existing customer record.
 */
export function updateCustomerRecord(
  customers: Customer[],
  id: string,
  formData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    status: "Active" | "Inactive";
  }
): { success: boolean; customer?: Customer; error?: string; updatedList: Customer[] } {
  const index = customers.findIndex((c) => c.id === id);
  if (index === -1) {
    return { success: false, error: "Customer not found", updatedList: customers };
  }

  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim().toLowerCase();
  const trimmedPhone = formData.phone.trim();
  const trimmedAddress = formData.address.trim();
  const trimmedCity = formData.city.trim() || "Lahore";

  if (!trimmedName) {
    return { success: false, error: "Customer name is required", updatedList: customers };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return { success: false, error: "Please enter a valid email address", updatedList: customers };
  }

  // Unique email check excluding self
  const emailTaken = customers.some(
    (c) => c.id !== id && c.email.toLowerCase().trim() === trimmedEmail
  );
  if (emailTaken) {
    return {
      success: false,
      error: `Another customer with email "${trimmedEmail}" already exists`,
      updatedList: customers,
    };
  }

  if (!trimmedPhone) {
    return { success: false, error: "Phone number is required", updatedList: customers };
  }

  if (!trimmedAddress) {
    return { success: false, error: "Address is required", updatedList: customers };
  }

  const existing = customers[index];
  const updatedCustomer: Customer = {
    ...existing,
    name: trimmedName,
    email: trimmedEmail,
    phone: trimmedPhone,
    address: trimmedAddress,
    city: trimmedCity,
    status: formData.status,
  };

  const updatedList = [...customers];
  updatedList[index] = updatedCustomer;
  saveStoredCustomers(updatedList);

  return {
    success: true,
    customer: updatedCustomer,
    updatedList,
  };
}

/**
 * Deletes a customer record if not blocked by referenced bookings.
 */
export function deleteCustomerRecord(
  customers: Customer[],
  id: string
): { success: boolean; error?: string; updatedList: Customer[] } {
  const target = customers.find((c) => c.id === id);
  if (!target) {
    return { success: false, error: "Customer not found", updatedList: customers };
  }

  const safety = checkCustomerDeletionSafety(target);
  if (!safety.canDelete) {
    return {
      success: false,
      error: `Cannot delete ${target.name}: Associated with booking ${safety.bookingRef} (${safety.service}). Service history cannot be orphaned.`,
      updatedList: customers,
    };
  }

  const updatedList = customers.filter((c) => c.id !== id);
  saveStoredCustomers(updatedList);

  return {
    success: true,
    updatedList,
  };
}
