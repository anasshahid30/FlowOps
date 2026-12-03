from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, asc, func
from app.database import get_db
from app.models.service import Service
from app.models.booking import Booking
from app.schemas.service import (
    ServiceCreate,
    ServiceUpdate,
    ServiceResponse,
    ServiceListResponse,
)

router = APIRouter(prefix="/services", tags=["Services"])


@router.get("", response_model=ServiceListResponse)
def list_services(
    search: Optional[str] = Query(None, description="Search by name, category, description"),
    category: Optional[str] = Query(None, description="Filter by category"),
    status: Optional[str] = Query(None, description="Filter by status (Active/Inactive)"),
    sort: Optional[str] = Query("name_asc", description="Sort: name_asc, price_asc, price_desc, duration_asc"),
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Service)

    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Service.service_name.ilike(term),
                Service.category.ilike(term),
                Service.description.ilike(term),
            )
        )

    if category and category != "All":
        query = query.filter(Service.category == category)

    if status and status != "All":
        query = query.filter(Service.status == status)

    if sort == "price_asc":
        query = query.order_by(asc(Service.price))
    elif sort == "price_desc":
        query = query.order_by(desc(Service.price))
    elif sort == "duration_asc":
        query = query.order_by(asc(Service.estimated_duration_minutes))
    elif sort == "newest":
        query = query.order_by(desc(Service.created_at))
    else:
        query = query.order_by(asc(Service.service_name))

    total = query.count()
    offset = (page - 1) * page_size
    services = query.offset(offset).limit(page_size).all()

    # Pre-fetch booking counts
    srv_ids = [s.service_id for s in services]
    booking_counts_map = {}
    if srv_ids:
        counts = (
            db.query(Booking.service_id, func.count(Booking.booking_id))
            .filter(Booking.service_id.in_(srv_ids))
            .group_by(Booking.service_id)
            .all()
        )
        booking_counts_map = {sid: count for sid, count in counts}

    items = []
    for s in services:
        resp = ServiceResponse.from_orm(s)
        resp.total_bookings = booking_counts_map.get(s.service_id, 0)
        items.append(resp)

    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return ServiceListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{service_id}", response_model=ServiceResponse)
def get_service(service_id: int, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.service_id == service_id).first()
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Service with ID {service_id} not found."
        )

    resp = ServiceResponse.from_orm(service)
    resp.total_bookings = (
        db.query(func.count(Booking.booking_id))
        .filter(Booking.service_id == service_id)
        .scalar()
        or 0
    )
    return resp


@router.post("", response_model=ServiceResponse, status_code=status.HTTP_201_CREATED)
def create_service(data: ServiceCreate, db: Session = Depends(get_db)):
    existing = db.query(Service).filter(Service.service_name == data.service_name.strip()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"A service named '{data.service_name}' already exists."
        )

    service = Service(
        service_name=data.service_name.strip(),
        category=data.category.strip(),
        description=data.description.strip(),
        price=data.price,
        estimated_duration_minutes=data.estimated_duration_minutes,
        status=data.status,
    )
    db.add(service)
    db.commit()
    db.refresh(service)

    resp = ServiceResponse.from_orm(service)
    resp.total_bookings = 0
    return resp


@router.put("/{service_id}", response_model=ServiceResponse)
def update_service(service_id: int, data: ServiceUpdate, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.service_id == service_id).first()
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Service with ID {service_id} not found."
        )

    if data.service_name:
        new_name = data.service_name.strip()
        conflict = (
            db.query(Service)
            .filter(Service.service_name == new_name, Service.service_id != service_id)
            .first()
        )
        if conflict:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"A service named '{data.service_name}' already exists."
            )
        service.service_name = new_name

    if data.category is not None:
        service.category = data.category.strip()
    if data.description is not None:
        service.description = data.description.strip()
    if data.price is not None:
        service.price = data.price
    if data.estimated_duration_minutes is not None:
        service.estimated_duration_minutes = data.estimated_duration_minutes
    if data.status is not None:
        service.status = data.status

    db.commit()
    db.refresh(service)

    resp = ServiceResponse.from_orm(service)
    resp.total_bookings = (
        db.query(func.count(Booking.booking_id))
        .filter(Booking.service_id == service_id)
        .scalar()
        or 0
    )
    return resp


@router.delete("/{service_id}")
def delete_service(service_id: int, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.service_id == service_id).first()
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Service with ID {service_id} not found."
        )

    # Referential check
    has_bookings = db.query(Booking).filter(Booking.service_id == service_id).first()
    if has_bookings:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete service: this service is referenced in existing booking records. Deactivate the service instead."
        )

    db.delete(service)
    db.commit()
    return {"success": True, "message": f"Service {service_id} deleted successfully."}
