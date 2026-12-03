"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, RefreshCw, AlertCircle, CreditCard, Star } from "lucide-react";
import PaymentSummaryCards from "@/components/payments/PaymentSummaryCards";
import PaymentToolbar, {
  type PaymentStatusFilter,
} from "@/components/payments/PaymentToolbar";
import PaymentTable from "@/components/payments/PaymentTable";
import PaymentFormModal from "@/components/payments/PaymentFormModal";
import PaymentDetailsDrawer from "@/components/payments/PaymentDetailsDrawer";
import ReviewSummaryCards from "@/components/payments/ReviewSummaryCards";
import ReviewToolbar, {
  type ReviewSortOption,
} from "@/components/payments/ReviewToolbar";
import ReviewTable from "@/components/payments/ReviewTable";
import ReviewFormModal from "@/components/payments/ReviewFormModal";
import DeleteReviewDialog from "@/components/payments/DeleteReviewDialog";
import Toast, { type ToastMessage } from "@/components/ui/Toast";
import {
  fetchPayments,
  fetchReviews,
  fetchBookingSummaryOptions,
  createPaymentRecord,
  updatePaymentRecord,
  updatePaymentStatusRecord,
  createReviewRecord,
  deleteReviewRecord,
  type PaymentRecord,
  type PaymentFormData,
  type PaymentStatus,
  type ReviewRecord,
  type ReviewFormData,
  type BookingSummaryOption,
} from "@/data/payment-review-data";

type ActiveTab = "payments" | "reviews";

export default function PaymentsAndReviewsPage() {
  const shouldReduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<ActiveTab>("payments");
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [bookings, setBookings] = useState<BookingSummaryOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Payments filter state
  const [paySearch, setPaySearch] = useState("");
  const [payStatus, setPayStatus] = useState<PaymentStatusFilter>("All");
  const [payDate, setPayDate] = useState("");
  const [payPage, setPayPage] = useState(1);

  // Reviews filter state
  const [revSearch, setRevSearch] = useState("");
  const [revRating, setRevRating] = useState<number | "All">("All");
  const [revSort, setRevSort] = useState<ReviewSortOption>("newest");
  const [revPage, setRevPage] = useState(1);

  // Modals & Drawers
  const [isPayFormOpen, setIsPayFormOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<PaymentRecord | null>(null);
  const [isPayDetailsOpen, setIsPayDetailsOpen] = useState(false);
  const [viewingPayment, setViewingPayment] = useState<PaymentRecord | null>(null);

  const [isRevFormOpen, setIsRevFormOpen] = useState(false);
  const [isRevDeleteOpen, setIsRevDeleteOpen] = useState(false);
  const [deletingReview, setDeletingReview] = useState<ReviewRecord | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const pageSize = 8;

  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [payList, revList, bkList] = await Promise.all([
        fetchPayments(),
        fetchReviews(),
        fetchBookingSummaryOptions(),
      ]);
      setPayments(payList);
      setReviews(revList);
      setBookings(bkList);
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
      fetchPayments(),
      fetchReviews(),
      fetchBookingSummaryOptions(),
    ])
      .then(([payList, revList, bkList]) => {
        if (cancelled) return;
        setPayments(payList);
        setReviews(revList);
        setBookings(bkList);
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

  // Filtered Payments
  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      if (payStatus !== "All" && p.payment_status !== payStatus) return false;
      if (payDate) {
        const targetDate = (p.payment_date || p.created_at || "").split("T")[0];
        if (targetDate !== payDate) return false;
      }
      if (paySearch.trim() !== "") {
        const q = paySearch.toLowerCase().trim();
        const matches =
          (p.customer_name || "").toLowerCase().includes(q) ||
          `bk-${p.booking_id}`.includes(q) ||
          `pay-${p.payment_id}`.includes(q) ||
          String(p.booking_id).includes(q) ||
          (p.transaction_reference || "").toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [payments, paySearch, payStatus, payDate]);

  // Filtered & Sorted Reviews
  const filteredReviews = useMemo(() => {
    return reviews
      .filter((r) => {
        if (revRating !== "All" && r.rating !== revRating) return false;
        if (revSearch.trim() !== "") {
          const q = revSearch.toLowerCase().trim();
          const matches =
            (r.customer_name || "").toLowerCase().includes(q) ||
            (r.comment || "").toLowerCase().includes(q) ||
            `bk-${r.booking_id}`.includes(q) ||
            `rev-${r.review_id}`.includes(q);
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (revSort === "oldest") {
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        }
        if (revSort === "rating_desc") {
          return b.rating - a.rating;
        }
        if (revSort === "rating_asc") {
          return a.rating - b.rating;
        }
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [reviews, revSearch, revRating, revSort]);

  // Payment handlers
  const handleSavePayment = async (
    data: PaymentFormData
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const isoDate = data.payment_date ? `${data.payment_date}T12:00:00` : null;
      if (editingPayment) {
        const updated = await updatePaymentRecord(editingPayment.payment_id, {
          amount: parseFloat(data.amount),
          payment_method: data.payment_method,
          payment_status: data.payment_status,
          transaction_reference: data.transaction_reference.trim() || null,
          payment_date: isoDate,
        });
        setPayments((prev) =>
          prev.map((p) => (p.payment_id === updated.payment_id ? updated : p))
        );
        if (viewingPayment?.payment_id === updated.payment_id) {
          setViewingPayment(updated);
        }
        setIsPayFormOpen(false);
        setEditingPayment(null);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Payment PAY-${updated.payment_id} updated.`,
        });
        return { success: true };
      } else {
        const created = await createPaymentRecord({
          booking_id: Number(data.booking_id),
          amount: parseFloat(data.amount),
          payment_method: data.payment_method,
          payment_status: data.payment_status,
          transaction_reference: data.transaction_reference.trim() || null,
          payment_date: isoDate,
        });
        setPayments((prev) => [created, ...prev]);
        setIsPayFormOpen(false);
        setToast({
          id: String(Date.now()),
          type: "success",
          message: `Payment PAY-${created.payment_id} recorded.`,
        });
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Failed to save payment.",
      };
    }
  };

  const handlePaymentStatusChange = async (
    paymentId: number,
    status: PaymentStatus
  ) => {
    try {
      const updated = await updatePaymentStatusRecord(paymentId, status);
      setPayments((prev) =>
        prev.map((p) => (p.payment_id === updated.payment_id ? updated : p))
      );
      if (viewingPayment?.payment_id === updated.payment_id) {
        setViewingPayment(updated);
      }
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `Payment PAY-${paymentId} marked as ${status}.`,
      });
    } catch (err) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: err instanceof Error ? err.message : "Failed to update payment status.",
      });
    }
  };

  // Review handlers
  const handleSaveReview = async (
    data: ReviewFormData
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const created = await createReviewRecord({
        booking_id: Number(data.booking_id),
        customer_id: Number(data.customer_id),
        rating: data.rating,
        comment: data.comment.trim() || null,
      });
      setReviews((prev) => [created, ...prev]);
      setIsRevFormOpen(false);
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `Review REV-${created.review_id} submitted.`,
      });
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Failed to submit review.",
      };
    }
  };

  const handleConfirmDeleteReview = async (reviewId: number) => {
    try {
      await deleteReviewRecord(reviewId);
      setReviews((prev) => prev.filter((r) => r.review_id !== reviewId));
      setToast({
        id: String(Date.now()),
        type: "success",
        message: `Review REV-${reviewId} deleted.`,
      });
    } catch (err) {
      setToast({
        id: String(Date.now()),
        type: "error",
        message: err instanceof Error ? err.message : "Failed to delete review.",
      });
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2
            className="text-ink text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Payments & Reviews
          </h2>
          <p className="text-slate text-sm mt-1">
            Track revenue, manage booking settlements, and monitor customer ratings.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={refreshAll}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-surface text-slate hover:text-ink border border-border text-xs font-semibold rounded-[var(--radius-md)] hover:bg-ivory transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
            Refresh
          </button>

          {activeTab === "payments" ? (
            <button
              type="button"
              onClick={() => {
                setEditingPayment(null);
                setIsPayFormOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white text-sm font-semibold rounded-[var(--radius-md)] hover:bg-indigo-hover active:scale-[0.98] transition-all shadow-sm hover:shadow-md cursor-pointer"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Plus size={18} strokeWidth={2.5} />
              Record Payment
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsRevFormOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white text-sm font-semibold rounded-[var(--radius-md)] hover:bg-indigo-hover active:scale-[0.98] transition-all shadow-sm hover:shadow-md cursor-pointer"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Plus size={18} strokeWidth={2.5} />
              Add Review
            </button>
          )}
        </div>
      </div>

      {/* Section Tabs */}
      <div className="inline-flex items-center bg-surface border border-border rounded-[var(--radius-md)] p-1 mb-6 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab("payments")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "payments"
              ? "bg-ink text-white shadow-xs"
              : "text-slate hover:text-ink"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <CreditCard size={14} />
          Payments ({payments.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "reviews"
              ? "bg-ink text-white shadow-xs"
              : "text-slate hover:text-ink"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Star size={14} />
          Reviews ({reviews.length})
        </button>
      </div>

      {/* Error State */}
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
            onClick={refreshAll}
            className="px-3 py-1.5 bg-surface text-ink text-xs font-semibold rounded-[var(--radius-md)] border border-border hover:bg-ivory cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Active Section */}
      {activeTab === "payments" ? (
        <>
          <PaymentSummaryCards payments={payments} />
          <div className="bg-surface rounded-[var(--radius-lg)] border border-border overflow-hidden">
            <PaymentToolbar
              searchQuery={paySearch}
              onSearchChange={(q) => {
                setPaySearch(q);
                setPayPage(1);
              }}
              statusFilter={payStatus}
              onStatusChange={(s) => {
                setPayStatus(s);
                setPayPage(1);
              }}
              dateFilter={payDate}
              onDateChange={(d) => {
                setPayDate(d);
                setPayPage(1);
              }}
              totalMatching={filteredPayments.length}
              totalCount={payments.length}
              onClearFilters={() => {
                setPaySearch("");
                setPayStatus("All");
                setPayDate("");
                setPayPage(1);
              }}
            />
            <PaymentTable
              payments={filteredPayments}
              currentPage={payPage}
              pageSize={pageSize}
              onPageChange={setPayPage}
              onView={(p) => {
                setViewingPayment(p);
                setIsPayDetailsOpen(true);
              }}
              onEdit={(p) => {
                setEditingPayment(p);
                setIsPayFormOpen(true);
              }}
              isFiltered={paySearch.trim() !== "" || payStatus !== "All" || payDate !== ""}
              onClearFilters={() => {
                setPaySearch("");
                setPayStatus("All");
                setPayDate("");
                setPayPage(1);
              }}
            />
          </div>
        </>
      ) : (
        <>
          <ReviewSummaryCards reviews={reviews} />
          <div className="bg-surface rounded-[var(--radius-lg)] border border-border overflow-hidden">
            <ReviewToolbar
              searchQuery={revSearch}
              onSearchChange={(q) => {
                setRevSearch(q);
                setRevPage(1);
              }}
              ratingFilter={revRating}
              onRatingChange={(r) => {
                setRevRating(r);
                setRevPage(1);
              }}
              sortOption={revSort}
              onSortChange={(s) => {
                setRevSort(s);
                setRevPage(1);
              }}
              totalMatching={filteredReviews.length}
              totalCount={reviews.length}
              onClearFilters={() => {
                setRevSearch("");
                setRevRating("All");
                setRevSort("newest");
                setRevPage(1);
              }}
            />
            <ReviewTable
              reviews={filteredReviews}
              currentPage={revPage}
              pageSize={pageSize}
              onPageChange={setRevPage}
              onDelete={(r) => {
                setDeletingReview(r);
                setIsRevDeleteOpen(true);
              }}
              isFiltered={
                revSearch.trim() !== "" || revRating !== "All" || revSort !== "newest"
              }
              onClearFilters={() => {
                setRevSearch("");
                setRevRating("All");
                setRevSort("newest");
                setRevPage(1);
              }}
            />
          </div>
        </>
      )}

      {/* Modals & Drawers */}
      <PaymentFormModal
        isOpen={isPayFormOpen}
        onClose={() => {
          setIsPayFormOpen(false);
          setEditingPayment(null);
        }}
        initialData={editingPayment}
        bookings={bookings}
        onSave={handleSavePayment}
      />

      <PaymentDetailsDrawer
        payment={viewingPayment}
        isOpen={isPayDetailsOpen}
        onClose={() => {
          setIsPayDetailsOpen(false);
          setViewingPayment(null);
        }}
        onEdit={(p) => {
          setIsPayDetailsOpen(false);
          setEditingPayment(p);
          setIsPayFormOpen(true);
        }}
        onStatusChange={handlePaymentStatusChange}
      />

      <ReviewFormModal
        isOpen={isRevFormOpen}
        onClose={() => setIsRevFormOpen(false)}
        bookings={bookings}
        existingReviews={reviews}
        onSave={handleSaveReview}
      />

      <DeleteReviewDialog
        review={deletingReview}
        isOpen={isRevDeleteOpen}
        onClose={() => {
          setIsRevDeleteOpen(false);
          setDeletingReview(null);
        }}
        onConfirmDelete={handleConfirmDeleteReview}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </motion.div>
  );
}
