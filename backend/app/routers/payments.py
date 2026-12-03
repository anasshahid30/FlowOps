from datetime import date, datetime
from decimal import Decimal
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import desc, func, or_, cast, Date
from app.database import get_db
from app.models.payment import Payment
from app.models.booking import Booking
from app.models.customer import Customer
from app.schemas.payment import (
    PaymentCreate,
    PaymentUpdate,
    PaymentStatusUpdate,
    PaymentResponse,
    PaymentListResponse,
    PaymentSummaryResponse,
)

router = APIRouter(prefix="/payments", tags=["Payments"])


def _build_payment_response(p: Payment) -> PaymentResponse:
    booking = p.booking
    return PaymentResponse(
        payment_id=p.payment_id,
        booking_id=p.booking_id,
        amount=p.amount,
        payment_method=p.payment_method,
        payment_status=p.payment_status,
        transaction_reference=p.transaction_reference,
        payment_date=p.payment_date,
        created_at=p.created_at,
        customer_name=booking.customer.full_name if booking and booking.customer else "N/A",
        service_name=booking.service.service_name if booking and booking.service else "N/A",
    )


def _load_payment_with_relations(db: Session, payment_id: int) -> Optional[Payment]:
    return (
        db.query(Payment)
        .options(
            joinedload(Payment.booking).joinedload(Booking.customer),
            joinedload(Payment.booking).joinedload(Booking.service),
        )
        .filter(Payment.payment_id == payment_id)
        .first()
    )


@router.get("/summary", response_model=PaymentSummaryResponse)
def get_payment_summary(db: Session = Depends(get_db)):
    total_revenue = (
        db.query(func.coalesce(func.sum(Payment.amount), Decimal("0.00")))
        .filter(Payment.payment_status == "Paid")
        .scalar()
    )
    total_payments = db.query(func.count(Payment.payment_id)).scalar() or 0
    paid_payments = (
        db.query(func.count(Payment.payment_id))
        .filter(Payment.payment_status == "Paid")
        .scalar()
        or 0
    )
    pending_payments = (
        db.query(func.count(Payment.payment_id))
        .filter(Payment.payment_status == "Pending")
        .scalar()
        or 0
    )
    failed_payments = (
        db.query(func.count(Payment.payment_id))
        .filter(Payment.payment_status == "Failed")
        .scalar()
        or 0
    )
    refunded_payments = (
        db.query(func.count(Payment.payment_id))
        .filter(Payment.payment_status == "Refunded")
        .scalar()
        or 0
    )

    return PaymentSummaryResponse(
        total_revenue=total_revenue,
        total_payments=total_payments,
        paid_payments=paid_payments,
        pending_payments=pending_payments,
        failed_payments=failed_payments,
        refunded_payments=refunded_payments,
    )


@router.get("", response_model=PaymentListResponse)
def list_payments(
    search: Optional[str] = Query(None, description="Search by customer name, booking ID, or reference"),
    payment_status: Optional[str] = Query(None, description="Filter by status (Pending, Paid, Failed, Refunded)"),
    payment_method: Optional[str] = Query(None, description="Filter by method (Cash, Bank Transfer, Card)"),
    payment_date: Optional[date] = Query(None, description="Filter by payment date (YYYY-MM-DD)"),
    booking_id: Optional[int] = Query(None, description="Filter by booking ID"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=500),
    db: Session = Depends(get_db),
):
    query = db.query(Payment).options(
        joinedload(Payment.booking).joinedload(Booking.customer),
        joinedload(Payment.booking).joinedload(Booking.service),
    )

    if search and search.strip():
        term = f"%{search.strip()}%"
        cleaned_id = search.strip().upper().replace("PAY-", "").replace("BK-", "")
        conditions = [
            Payment.transaction_reference.ilike(term),
            Payment.booking.has(Booking.customer.has(Customer.full_name.ilike(term))),
        ]
        if cleaned_id.isdigit():
            num_id = int(cleaned_id)
            conditions.append(Payment.payment_id == num_id)
            conditions.append(Payment.booking_id == num_id)
        query = query.filter(or_(*conditions))

    if payment_status and payment_status != "All":
        query = query.filter(Payment.payment_status == payment_status)

    if payment_method and payment_method != "All":
        query = query.filter(Payment.payment_method == payment_method)

    if payment_date is not None:
        query = query.filter(
            or_(
                cast(Payment.payment_date, Date) == payment_date,
                cast(Payment.created_at, Date) == payment_date,
            )
        )

    if booking_id is not None:
        query = query.filter(Payment.booking_id == booking_id)

    total = query.count()
    offset = (page - 1) * page_size
    payments = query.order_by(desc(Payment.created_at)).offset(offset).limit(page_size).all()

    items = [_build_payment_response(p) for p in payments]
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return PaymentListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{payment_id}", response_model=PaymentResponse)
def get_payment(payment_id: int, db: Session = Depends(get_db)):
    payment = _load_payment_with_relations(db, payment_id)
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment #{payment_id} not found.",
        )
    return _build_payment_response(payment)


@router.post("", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
def create_payment(data: PaymentCreate, db: Session = Depends(get_db)):
    """Create a payment record for an existing booking."""
    booking = db.query(Booking).filter(Booking.booking_id == data.booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking #{data.booking_id} not found.",
        )

    effective_date = data.payment_date
    if data.payment_status == "Paid" and effective_date is None:
        effective_date = datetime.utcnow()

    payment = Payment(
        booking_id=data.booking_id,
        amount=data.amount,
        payment_method=data.payment_method,
        payment_status=data.payment_status,
        transaction_reference=data.transaction_reference.strip() if data.transaction_reference else None,
        payment_date=effective_date,
    )
    db.add(payment)
    db.commit()
    db.refresh(payment)

    loaded = _load_payment_with_relations(db, payment.payment_id)
    return _build_payment_response(loaded)


@router.put("/{payment_id}", response_model=PaymentResponse)
def update_payment(payment_id: int, data: PaymentUpdate, db: Session = Depends(get_db)):
    payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment #{payment_id} not found.",
        )

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "transaction_reference" and isinstance(value, str):
            value = value.strip() or None
        setattr(payment, field, value)

    if payment.payment_status == "Paid" and payment.payment_date is None:
        payment.payment_date = datetime.utcnow()

    db.commit()
    loaded = _load_payment_with_relations(db, payment_id)
    return _build_payment_response(loaded)


@router.patch("/{payment_id}/status", response_model=PaymentResponse)
def update_payment_status(
    payment_id: int, data: PaymentStatusUpdate, db: Session = Depends(get_db)
):
    payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment #{payment_id} not found.",
        )

    payment.payment_status = data.payment_status
    if data.payment_status == "Paid" and payment.payment_date is None:
        payment.payment_date = datetime.utcnow()

    db.commit()
    loaded = _load_payment_with_relations(db, payment_id)
    return _build_payment_response(loaded)
