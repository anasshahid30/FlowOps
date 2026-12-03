// ============================================================
// FlowOps — Payments & Reviews API Client & Types
// Connects directly to FastAPI + MySQL backend.
// ============================================================

export type PaymentMethod = "Cash" | "Bank Transfer" | "Card";
export type PaymentStatus = "Pending" | "Paid" | "Failed" | "Refunded";

export const PAYMENT_METHODS: PaymentMethod[] = ["Cash", "Bank Transfer", "Card"];
export const PAYMENT_STATUSES: PaymentStatus[] = [
  "Paid",
  "Pending",
  "Failed",
  "Refunded",
];

export interface PaymentRecord {
  payment_id: number;
  booking_id: number;
  amount: string; // Decimal serialized from FastAPI
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  transaction_reference: string | null;
  payment_date: string | null;
  created_at: string;
  customer_name: string | null;
  service_name: string | null;
}

export interface PaymentSummary {
  total_revenue: string;
  total_payments: number;
  paid_payments: number;
  pending_payments: number;
  failed_payments: number;
  refunded_payments: number;
}

export interface PaymentFormData {
  booking_id: number | "";
  amount: string;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  transaction_reference: string;
  payment_date: string;
}

export interface ReviewRecord {
  review_id: number;
  booking_id: number;
  customer_id: number;
  rating: number;
  comment: string | null;
  created_at: string;
  customer_name: string | null;
  service_name: string | null;
}

export interface ReviewSummary {
  average_rating: number;
  total_reviews: number;
  five_star_reviews: number;
  low_ratings: number;
}

export interface ReviewFormData {
  booking_id: number | "";
  customer_id: number | "";
  rating: number;
  comment: string;
}

export interface BookingSummaryOption {
  booking_id: number;
  customer_id: number;
  customer_name: string;
  service_name: string;
  total_amount: string;
  booking_date: string;
  status: string;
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

export function formatPKR(amount: string | number): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (Number.isNaN(num)) return "PKR 0";
  return `PKR ${num.toLocaleString("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export async function fetchPayments(): Promise<PaymentRecord[]> {
  const res = await fetch(`${API_BASE}/payments?page=1&page_size=200`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load payments."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function fetchPaymentSummary(): Promise<PaymentSummary> {
  const res = await fetch(`${API_BASE}/payments/summary`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load payment summary."));
  }
  return res.json();
}

export async function createPaymentRecord(payload: {
  booking_id: number;
  amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  transaction_reference: string | null;
  payment_date: string | null;
}): Promise<PaymentRecord> {
  const res = await fetch(`${API_BASE}/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to record payment."));
  }
  return res.json();
}

export async function updatePaymentRecord(
  paymentId: number,
  payload: Partial<{
    amount: number;
    payment_method: PaymentMethod;
    payment_status: PaymentStatus;
    transaction_reference: string | null;
    payment_date: string | null;
  }>
): Promise<PaymentRecord> {
  const res = await fetch(`${API_BASE}/payments/${paymentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to update payment."));
  }
  return res.json();
}

export async function updatePaymentStatusRecord(
  paymentId: number,
  payment_status: PaymentStatus
): Promise<PaymentRecord> {
  const res = await fetch(`${API_BASE}/payments/${paymentId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ payment_status }),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to update payment status."));
  }
  return res.json();
}

export async function fetchReviews(): Promise<ReviewRecord[]> {
  const res = await fetch(`${API_BASE}/reviews?page=1&page_size=200`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load reviews."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function fetchReviewSummary(): Promise<ReviewSummary> {
  const res = await fetch(`${API_BASE}/reviews/summary`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load review summary."));
  }
  return res.json();
}

export async function createReviewRecord(payload: {
  booking_id: number;
  customer_id: number;
  rating: number;
  comment: string | null;
}): Promise<ReviewRecord> {
  const res = await fetch(`${API_BASE}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to submit review."));
  }
  return res.json();
}

export async function deleteReviewRecord(reviewId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/reviews/${reviewId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to delete review."));
  }
}

export async function fetchBookingSummaryOptions(): Promise<BookingSummaryOption[]> {
  const res = await fetch(`${API_BASE}/bookings?page=1&page_size=100`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(await parseError(res, "Failed to load bookings."));
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}
