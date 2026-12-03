from datetime import date, datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_, desc, asc
from app.database import get_db
from app.models.booking import Booking
from app.models.customer import Customer
from app.models.service import Service
from app.schemas.booking import (
    BookingCreate,
    BookingUpdate,
    BookingStatusUpdate,
    BookingResponse,
    BookingListResponse,
    BookingStatusType,
)

router = APIRouter(prefix="/bookings", tags=["Bookings"])

# Status transition rules
VALID_STATUS_TRANSITIONS: dict[str, list[str]] = {
    "Pending": ["Confirmed", "Cancelled"],
    "Confirmed": ["In Progress", "Cancelled"],
    "In Progress": ["Completed", "Cancelled"],
    "Completed": [],
    "Cancelled": [],
}

TODAY_REF_DATE = date(2026, 10, 21)  # Used as the display reference date for date filters


def _build_booking_response(b: Booking) -> BookingResponse:
    """Helper to populate denormalized relational properties for UI rendering."""
    return BookingResponse(
        booking_id=b.booking_id,
        customer_id=b.customer_id,
        service_id=b.service_id,
        booking_date=b.booking_date,
        booking_time=b.booking_time,
        service_address=b.service_address,
        special_instructions=b.special_instructions,
        total_amount=b.total_amount,
        status=b.status,
        created_at=b.created_at,
        updated_at=b.updated_at,
        customer_name=b.customer.full_name if b.customer else f"Customer #{b.customer_id}",
        customer_phone=b.customer.phone if b.customer else "N/A",
        customer_email=b.customer.email if b.customer else "N/A",
        service_name=b.service.service_name if b.service else f"Service #{b.service_id}",
        service_category=b.service.category if b.service else "General",
        service_duration_minutes=b.service.estimated_duration_minutes if b.service else 60,
    )


@router.get("", response_model=BookingListResponse)
def list_bookings(
    search: Optional[str] = Query(None, description="Search by ID, customer name, service name, address"),
    status: Optional[str] = Query(None, description="Filter by booking status"),
    date_filter: Optional[str] = Query(None, description="All Dates, Today, This Week, This Month"),
    specific_date: Optional[date] = Query(None, description="Specific booking date filter (YYYY-MM-DD)"),
    sort: Optional[str] = Query("newest", description="newest, oldest, date_asc, date_desc"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=500),  # up to 500 for calendar mode
    db: Session = Depends(get_db),
):
    query = db.query(Booking).options(joinedload(Booking.customer), joinedload(Booking.service))

    # Search filter across relations
    if search and search.strip():
        term = f"%{search.strip()}%"
        # Check if searching by integer booking ID e.g. "1042" or "BK-1042"
        id_numeric = None
        cleaned_id = search.strip().upper().replace("BK-", "").replace("BKG-", "")
        if cleaned_id.isdigit():
            id_numeric = int(cleaned_id)

        conditions = [
            Booking.service_address.ilike(term),
            Booking.customer.has(Customer.full_name.ilike(term)),
            Booking.customer.has(Customer.phone.ilike(term)),
            Booking.service.has(Service.service_name.ilike(term)),
            Booking.service.has(Service.category.ilike(term)),
        ]
        if id_numeric:
            conditions.append(Booking.booking_id == id_numeric)

        query = query.filter(or_(*conditions))

    # Status filter
    if status and status != "All":
        query = query.filter(Booking.status == status)

    # Specific date filter
    if specific_date:
        query = query.filter(Booking.booking_date == specific_date)

    # Named date range filters
    if date_filter == "Today":
        query = query.filter(Booking.booking_date == TODAY_REF_DATE)
    elif date_filter == "This Week":
        # Week of Oct 18 - Oct 24, 2026
        query = query.filter(Booking.booking_date >= date(2026, 10, 18), Booking.booking_date <= date(2026, 10, 24))
    elif date_filter == "This Month":
        query = query.filter(Booking.booking_date >= date(2026, 10, 1), Booking.booking_date <= date(2026, 10, 31))

    # Sorting
    if sort == "date_asc":
        query = query.order_by(asc(Booking.booking_date), asc(Booking.booking_time))
    elif sort == "date_desc":
        query = query.order_by(desc(Booking.booking_date), desc(Booking.booking_time))
    elif sort == "oldest":
        query = query.order_by(asc(Booking.created_at), asc(Booking.booking_id))
    else:  # newest
        query = query.order_by(desc(Booking.booking_date), desc(Booking.created_at))

    total = query.count()
    offset = (page - 1) * page_size
    bookings = query.offset(offset).limit(page_size).all()

    items = [_build_booking_response(b) for b in bookings]
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return BookingListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{booking_id}", response_model=BookingResponse)
def get_booking(booking_id: int, db: Session = Depends(get_db)):
    booking = (
        db.query(Booking)
        .options(joinedload(Booking.customer), joinedload(Booking.service))
        .filter(Booking.booking_id == booking_id)
        .first()
    )
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking with ID {booking_id} not found."
        )
    return _build_booking_response(booking)


@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
def create_booking(data: BookingCreate, db: Session = Depends(get_db)):
    # 1. Validate customer exists
    customer = db.query(Customer).filter(Customer.customer_id == data.customer_id).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Referenced customer #{data.customer_id} does not exist."
        )

    # 2. Validate service exists and is active
    service = db.query(Service).filter(Service.service_id == data.service_id).first()
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Referenced service #{data.service_id} does not exist."
        )
    if service.status != "Active":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Service '{service.service_name}' is currently Inactive and cannot be booked."
        )

    # 3. Disallow past dates for new bookings (compared to actual today)
    if data.booking_date < date.today():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Booking date ({data.booking_date}) cannot be in the past.",
        )

    # 4. Check duplicate active slot for same customer, service, date, time
    duplicate = (
        db.query(Booking)
        .filter(
            Booking.customer_id == data.customer_id,
            Booking.service_id == data.service_id,
            Booking.booking_date == data.booking_date,
            Booking.booking_time == data.booking_time,
            Booking.status != "Cancelled",
        )
        .first()
    )
    if duplicate:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An active booking already exists for this customer, service, date, and time slot."
        )

    # 5. Snapshot service price into total_amount
    booking = Booking(
        customer_id=data.customer_id,
        service_id=data.service_id,
        booking_date=data.booking_date,
        booking_time=data.booking_time.strip(),
        service_address=data.service_address.strip(),
        special_instructions=data.special_instructions.strip() if data.special_instructions else None,
        total_amount=service.price,  # Snapshot!
        status=data.status if data.status in ["Pending", "Confirmed"] else "Pending",
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)

    # Re-query with joins for response
    return get_booking(booking.booking_id, db)


@router.put("/{booking_id}", response_model=BookingResponse)
def update_booking(booking_id: int, data: BookingUpdate, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.booking_id == booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking with ID {booking_id} not found."
        )

    if booking.status in ["Completed", "Cancelled"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot edit booking #{booking_id} because it is in final '{booking.status}' state."
        )

    # Update Customer
    if data.customer_id is not None:
        customer = db.query(Customer).filter(Customer.customer_id == data.customer_id).first()
        if not customer:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Customer #{data.customer_id} does not exist."
            )
        booking.customer_id = data.customer_id

    # Update Service & Snapshot price if changed
    if data.service_id is not None and data.service_id != booking.service_id:
        service = db.query(Service).filter(Service.service_id == data.service_id).first()
        if not service:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Service #{data.service_id} does not exist."
            )
        booking.service_id = data.service_id
        booking.total_amount = service.price

    # Validate rescheduled date
    if data.booking_date is not None and data.booking_date != booking.booking_date:
        if data.booking_date < TODAY_REF_DATE:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot reschedule an appointment into the past."
            )
        booking.booking_date = data.booking_date

    if data.booking_time is not None:
        booking.booking_time = data.booking_time.strip()
    if data.service_address is not None:
        booking.service_address = data.service_address.strip()
    if data.special_instructions is not None:
        booking.special_instructions = data.special_instructions.strip() or None

    # Status update with transition check
    if data.status is not None and data.status != booking.status:
        allowed = VALID_STATUS_TRANSITIONS.get(booking.status, [])
        if data.status not in allowed:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status transition from '{booking.status}' to '{data.status}'."
            )
        booking.status = data.status

    db.commit()
    db.refresh(booking)
    return get_booking(booking.booking_id, db)


@router.patch("/{booking_id}/status", response_model=BookingResponse)
def update_booking_status(booking_id: int, payload: BookingStatusUpdate, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.booking_id == booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking with ID {booking_id} not found."
        )

    current_status = booking.status
    target_status = payload.status

    if current_status == target_status:
        return get_booking(booking_id, db)

    allowed = VALID_STATUS_TRANSITIONS.get(current_status, [])
    if target_status not in allowed:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid transition: Cannot transition from '{current_status}' to '{target_status}'. Allowed transitions: {allowed}."
        )

    booking.status = target_status
    db.commit()
    db.refresh(booking)
    return get_booking(booking_id, db)


@router.post("/{booking_id}/cancel", response_model=BookingResponse)
def cancel_booking(booking_id: int, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.booking_id == booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking with ID {booking_id} not found."
        )

    if booking.status == "Cancelled":
        return get_booking(booking_id, db)

    if booking.status == "Completed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot cancel a completed booking."
        )

    # Set to Cancelled without deleting record
    booking.status = "Cancelled"
    db.commit()
    db.refresh(booking)
    return get_booking(booking_id, db)
