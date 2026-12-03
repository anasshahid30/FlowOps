from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, asc, func
from app.database import get_db
from app.models.customer import Customer
from app.models.booking import Booking
from app.schemas.customer import (
    CustomerCreate,
    CustomerUpdate,
    CustomerResponse,
    CustomerListResponse,
)

router = APIRouter(prefix="/customers", tags=["Customers"])


@router.get("", response_model=CustomerListResponse)
def list_customers(
    search: Optional[str] = Query(None, description="Search by name, email, phone, address"),
    status: Optional[str] = Query(None, description="Filter by status (Active/Inactive)"),
    sort: Optional[str] = Query("newest", description="Sort order: newest, oldest, name_asc, name_desc"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Customer)

    # Search filter
    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Customer.full_name.ilike(term),
                Customer.email.ilike(term),
                Customer.phone.ilike(term),
                Customer.address.ilike(term),
                Customer.city.ilike(term),
            )
        )

    # Status filter
    if status and status != "All":
        query = query.filter(Customer.status == status)

    # Sorting
    if sort == "newest":
        query = query.order_by(desc(Customer.created_at), desc(Customer.customer_id))
    elif sort == "oldest":
        query = query.order_by(asc(Customer.created_at), asc(Customer.customer_id))
    elif sort == "name_asc":
        query = query.order_by(asc(Customer.full_name))
    elif sort == "name_desc":
        query = query.order_by(desc(Customer.full_name))
    else:
        query = query.order_by(desc(Customer.created_at))

    total = query.count()
    offset = (page - 1) * page_size
    customers = query.offset(offset).limit(page_size).all()

    # Pre-fetch booking counts for these customers
    cust_ids = [c.customer_id for c in customers]
    booking_counts_map = {}
    if cust_ids:
        counts = (
            db.query(Booking.customer_id, func.count(Booking.booking_id))
            .filter(Booking.customer_id.in_(cust_ids))
            .group_by(Booking.customer_id)
            .all()
        )
        booking_counts_map = {cid: count for cid, count in counts}

    items = []
    for c in customers:
        resp = CustomerResponse.from_orm(c)
        resp.total_bookings = booking_counts_map.get(c.customer_id, 0)
        items.append(resp)

    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return CustomerListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{customer_id}", response_model=CustomerResponse)
def get_customer(customer_id: int, db: Session = Depends(get_db)):
    customer = db.query(Customer).filter(Customer.customer_id == customer_id).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found."
        )

    resp = CustomerResponse.from_orm(customer)
    resp.total_bookings = (
        db.query(func.count(Booking.booking_id))
        .filter(Booking.customer_id == customer_id)
        .scalar()
        or 0
    )
    return resp


@router.post("", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
def create_customer(data: CustomerCreate, db: Session = Depends(get_db)):
    # Check duplicate email
    existing = db.query(Customer).filter(Customer.email == data.email.lower().strip()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"A customer with email '{data.email}' already exists."
        )

    customer = Customer(
        full_name=data.full_name.strip(),
        email=data.email.lower().strip(),
        phone=data.phone.strip(),
        address=data.address.strip(),
        city=data.city.strip() if data.city else "Lahore",
        status=data.status,
    )
    db.add(customer)
    db.commit()
    db.refresh(customer)

    resp = CustomerResponse.from_orm(customer)
    resp.total_bookings = 0
    return resp


@router.put("/{customer_id}", response_model=CustomerResponse)
def update_customer(customer_id: int, data: CustomerUpdate, db: Session = Depends(get_db)):
    customer = db.query(Customer).filter(Customer.customer_id == customer_id).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found."
        )

    # Check email conflict
    if data.email:
        new_email = data.email.lower().strip()
        conflict = (
            db.query(Customer)
            .filter(Customer.email == new_email, Customer.customer_id != customer_id)
            .first()
        )
        if conflict:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"A customer with email '{data.email}' already exists."
            )
        customer.email = new_email

    if data.full_name is not None:
        customer.full_name = data.full_name.strip()
    if data.phone is not None:
        customer.phone = data.phone.strip()
    if data.address is not None:
        customer.address = data.address.strip()
    if data.city is not None:
        customer.city = data.city.strip()
    if data.status is not None:
        customer.status = data.status

    db.commit()
    db.refresh(customer)

    resp = CustomerResponse.from_orm(customer)
    resp.total_bookings = (
        db.query(func.count(Booking.booking_id))
        .filter(Booking.customer_id == customer_id)
        .scalar()
        or 0
    )
    return resp


@router.delete("/{customer_id}")
def delete_customer(customer_id: int, db: Session = Depends(get_db)):
    customer = db.query(Customer).filter(Customer.customer_id == customer_id).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found."
        )

    # Referential integrity check: Cannot delete customer with bookings
    has_bookings = db.query(Booking).filter(Booking.customer_id == customer_id).first()
    if has_bookings:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete customer: this customer has associated booking records. Deactivate the customer instead to preserve audit history."
        )

    db.delete(customer)
    db.commit()
    return {"success": True, "message": f"Customer {customer_id} deleted successfully."}
