// ============================================================
// FlowOps — Service Data Model & Management Service
// Abstraction layer for services catalog persistence and operations.
// ============================================================

import { recentBookings, type Booking } from "./mock-data";

export type ServiceCategory =
  | "Air Conditioning"
  | "Plumbing"
  | "Electrical"
  | "Cleaning"
  | "Appliance Repair";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Air Conditioning",
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Appliance Repair",
];

export interface Service {
  id: string; // e.g. "SRV-1001"
  name: string;
  category: ServiceCategory;
  description: string;
  price: number; // in PKR
  durationMinutes: number; // in minutes
  status: "Active" | "Inactive";
  createdAt: string; // YYYY-MM-DD
}

export const initialServices: Service[] = [
  {
    id: "SRV-1001",
    name: "AC General Service",
    category: "Air Conditioning",
    description: "Comprehensive indoor and outdoor unit cleaning, filter washing, and cooling performance diagnostic.",
    price: 3500,
    durationMinutes: 90,
    status: "Active",
    createdAt: "2025-06-10",
  },
  {
    id: "SRV-1002",
    name: "AC Gas Refilling",
    category: "Air Conditioning",
    description: "Freon/R410A refrigerant top-up with complete vacuum testing and pressure leak inspection.",
    price: 6500,
    durationMinutes: 120,
    status: "Active",
    createdAt: "2025-07-15",
  },
  {
    id: "SRV-1003",
    name: "AC Installation",
    category: "Air Conditioning",
    description: "Professional split AC mounting, copper piping setup, electrical connection, and test run.",
    price: 8000,
    durationMinutes: 180,
    status: "Inactive",
    createdAt: "2025-08-01",
  },
  {
    id: "SRV-1004",
    name: "Pipe Leakage Repair",
    category: "Plumbing",
    description: "Concealed wall and exposed joint leak detection, PVC/PPR pipe replacement, and sealing.",
    price: 2500,
    durationMinutes: 60,
    status: "Active",
    createdAt: "2025-05-18",
  },
  {
    id: "SRV-1005",
    name: "Bathroom Plumbing Inspection",
    category: "Plumbing",
    description: "Full sanitary fittings, drain line flow check, mixer tap repairs, and water pressure audit.",
    price: 2000,
    durationMinutes: 60,
    status: "Active",
    createdAt: "2025-06-25",
  },
  {
    id: "SRV-1006",
    name: "Water Tank Cleaning",
    category: "Plumbing",
    description: "Overhead and underground water reservoir de-sludging, chemical scrubbing, and disinfection.",
    price: 5000,
    durationMinutes: 150,
    status: "Active",
    createdAt: "2025-07-02",
  },
  {
    id: "SRV-1007",
    name: "Electrical Wiring Repair",
    category: "Electrical",
    description: "Short-circuit troubleshooting, breaker replacement, socket fixing, and load balancing.",
    price: 3000,
    durationMinutes: 90,
    status: "Active",
    createdAt: "2025-04-12",
  },
  {
    id: "SRV-1008",
    name: "Ceiling Fan Installation",
    category: "Electrical",
    description: "Mounting, balancing, down-rod fitting, and regulator switch configuration for ceiling fans.",
    price: 1800,
    durationMinutes: 45,
    status: "Active",
    createdAt: "2025-09-05",
  },
  {
    id: "SRV-1009",
    name: "Deep Home Cleaning",
    category: "Cleaning",
    description: "Intensive sanitization of floors, windows, kitchen cabinets, tiled surfaces, and skirting.",
    price: 12000,
    durationMinutes: 240,
    status: "Active",
    createdAt: "2025-03-14",
  },
  {
    id: "SRV-1010",
    name: "Sofa Cleaning",
    category: "Cleaning",
    description: "Fabric and leather upholstery shampooing, vacuum stain extraction, and deodorizing.",
    price: 4500,
    durationMinutes: 120,
    status: "Inactive",
    createdAt: "2025-08-20",
  },
  {
    id: "SRV-1011",
    name: "Washing Machine Repair",
    category: "Appliance Repair",
    description: "Motor capacitor testing, drain pump unclogging, spin drum alignment, and belt replacement.",
    price: 4000,
    durationMinutes: 120,
    status: "Active",
    createdAt: "2025-05-30",
  },
  {
    id: "SRV-1012",
    name: "Refrigerator Inspection",
    category: "Appliance Repair",
    description: "Thermostat check, cooling coil inspection, compressor diagnostic, and door gasket sealing.",
    price: 2500,
    durationMinutes: 60,
    status: "Active",
    createdAt: "2025-06-18",
  },
];

const STORAGE_KEY = "flowops_services_v1";

/**
 * Safely retrieves services from localStorage with fallback to default dataset.
 */
export function getStoredServices(): Service[] {
  if (typeof window === "undefined") {
    return initialServices;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialServices));
      return initialServices;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return initialServices;
  } catch (error) {
    console.warn("Failed to load services from localStorage, using fallback:", error);
    return initialServices;
  }
}

/**
 * Saves services array to localStorage.
 */
export function saveStoredServices(services: Service[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
  } catch (error) {
    console.error("Failed to persist services to localStorage:", error);
  }
}

/**
 * Checks whether a service is referenced by existing bookings.
 */
export function checkServiceDeletionSafety(
  service: Service
): { canDelete: boolean; bookingRef?: string; customer?: string } {
  // Check exact name match or fuzzy service match in mock bookings
  const match = recentBookings.find((b) => {
    const sName = service.name.toLowerCase().trim();
    const bService = b.service.toLowerCase().trim();
    return sName === bService || bService.includes(sName) || sName.includes(bService);
  });

  if (match) {
    return {
      canDelete: false,
      bookingRef: match.id,
      customer: match.customer,
    };
  }
  return { canDelete: true };
}

/**
 * Retrieves all bookings associated with a service name from recentBookings.
 */
export function getServiceRelatedBookings(serviceName: string): Booking[] {
  const query = serviceName.toLowerCase().trim();
  return recentBookings.filter((b) => {
    const bService = b.service.toLowerCase().trim();
    return bService === query || bService.includes(query) || query.includes(bService);
  });
}

/**
 * Adds a new service to the collection with automatic ID generation and validation.
 */
export function addServiceRecord(
  services: Service[],
  formData: {
    name: string;
    category: ServiceCategory;
    description: string;
    price: number;
    durationMinutes: number;
    status: "Active" | "Inactive";
  }
): { success: boolean; service?: Service; error?: string; updatedList: Service[] } {
  const trimmedName = formData.name.trim();
  const trimmedDesc = formData.description.trim();

  if (!trimmedName) {
    return { success: false, error: "Service name is required", updatedList: services };
  }

  // Case-insensitive uniqueness check
  const exists = services.some(
    (s) => s.name.toLowerCase().trim() === trimmedName.toLowerCase()
  );
  if (exists) {
    return {
      success: false,
      error: `A service with the name "${trimmedName}" already exists`,
      updatedList: services,
    };
  }

  if (!formData.category) {
    return { success: false, error: "Category must be selected", updatedList: services };
  }

  if (!trimmedDesc) {
    return { success: false, error: "Service description is required", updatedList: services };
  }

  if (isNaN(formData.price) || formData.price <= 0) {
    return { success: false, error: "Starting price must be greater than zero", updatedList: services };
  }

  if (isNaN(formData.durationMinutes) || formData.durationMinutes <= 0) {
    return { success: false, error: "Estimated duration must be a positive number", updatedList: services };
  }

  // Generate next unique ID
  const maxNumber = services.reduce((max, s) => {
    const match = s.id.match(/\d+/);
    if (match) {
      const num = parseInt(match[0], 10);
      return num > max ? num : max;
    }
    return max;
  }, 1000);

  const newId = `SRV-${maxNumber + 1}`;
  const today = new Date().toISOString().split("T")[0];

  const newService: Service = {
    id: newId,
    name: trimmedName,
    category: formData.category,
    description: trimmedDesc,
    price: Number(formData.price),
    durationMinutes: Number(formData.durationMinutes),
    status: formData.status,
    createdAt: today,
  };

  const updatedList = [newService, ...services];
  saveStoredServices(updatedList);

  return {
    success: true,
    service: newService,
    updatedList,
  };
}

/**
 * Updates an existing service record.
 */
export function updateServiceRecord(
  services: Service[],
  id: string,
  formData: {
    name: string;
    category: ServiceCategory;
    description: string;
    price: number;
    durationMinutes: number;
    status: "Active" | "Inactive";
  }
): { success: boolean; service?: Service; error?: string; updatedList: Service[] } {
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) {
    return { success: false, error: "Service not found", updatedList: services };
  }

  const trimmedName = formData.name.trim();
  const trimmedDesc = formData.description.trim();

  if (!trimmedName) {
    return { success: false, error: "Service name is required", updatedList: services };
  }

  // Check unique name excluding self
  const nameTaken = services.some(
    (s) => s.id !== id && s.name.toLowerCase().trim() === trimmedName.toLowerCase()
  );
  if (nameTaken) {
    return {
      success: false,
      error: `Another service with the name "${trimmedName}" already exists`,
      updatedList: services,
    };
  }

  if (!formData.category) {
    return { success: false, error: "Category must be selected", updatedList: services };
  }

  if (!trimmedDesc) {
    return { success: false, error: "Service description is required", updatedList: services };
  }

  if (isNaN(formData.price) || formData.price <= 0) {
    return { success: false, error: "Starting price must be greater than zero", updatedList: services };
  }

  if (isNaN(formData.durationMinutes) || formData.durationMinutes <= 0) {
    return { success: false, error: "Estimated duration must be a positive number", updatedList: services };
  }

  const existing = services[index];
  const updatedService: Service = {
    ...existing,
    name: trimmedName,
    category: formData.category,
    description: trimmedDesc,
    price: Number(formData.price),
    durationMinutes: Number(formData.durationMinutes),
    status: formData.status,
  };

  const updatedList = [...services];
  updatedList[index] = updatedService;
  saveStoredServices(updatedList);

  return {
    success: true,
    service: updatedService,
    updatedList,
  };
}

/**
 * Deletes a service record if not blocked by referenced bookings.
 */
export function deleteServiceRecord(
  services: Service[],
  id: string
): { success: boolean; error?: string; updatedList: Service[] } {
  const target = services.find((s) => s.id === id);
  if (!target) {
    return { success: false, error: "Service not found", updatedList: services };
  }

  const safety = checkServiceDeletionSafety(target);
  if (!safety.canDelete) {
    return {
      success: false,
      error: `Cannot delete "${target.name}": Associated with booking ${safety.bookingRef} for ${safety.customer}. Catalog items with booking history cannot be deleted.`,
      updatedList: services,
    };
  }

  const updatedList = services.filter((s) => s.id !== id);
  saveStoredServices(updatedList);

  return {
    success: true,
    updatedList,
  };
}
