from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import desc, asc, func, or_
from app.database import get_db
from app.models.review import Review
from app.models.booking import Booking
from app.models.customer import Customer
from app.schemas.review import (
    ReviewCreate,
    ReviewResponse,
    ReviewListResponse,
    ReviewSummaryResponse,
)

router = APIRouter(prefix="/reviews", tags=["Reviews"])


def _build_review_response(r: Review) -> ReviewResponse:
    return ReviewResponse(
        review_id=r.review_id,
        booking_id=r.booking_id,
        customer_id=r.customer_id,
        rating=r.rating,
        comment=r.comment,
        created_at=r.created_at,
        customer_name=r.customer.full_name if r.customer else "N/A",
        service_name=r.booking.service.service_name if r.booking and r.booking.service else "N/A",
    )


@router.get("/summary", response_model=ReviewSummaryResponse)
def get_review_summary(db: Session = Depends(get_db)):
    total_reviews = db.query(func.count(Review.review_id)).scalar() or 0
    avg_raw = db.query(func.avg(Review.rating)).scalar()
    average_rating = round(float(avg_raw), 2) if avg_raw is not None else 0.0
    five_star_reviews = (
        db.query(func.count(Review.review_id)).filter(Review.rating == 5).scalar() or 0
    )
    low_ratings = (
        db.query(func.count(Review.review_id)).filter(Review.rating <= 2).scalar() or 0
    )

    return ReviewSummaryResponse(
        average_rating=average_rating,
        total_reviews=total_reviews,
        five_star_reviews=five_star_reviews,
        low_ratings=low_ratings,
    )


@router.get("", response_model=ReviewListResponse)
def list_reviews(
    search: Optional[str] = Query(None, description="Search by customer name, comment, or booking ID"),
    rating: Optional[int] = Query(None, ge=1, le=5),
    customer_id: Optional[int] = None,
    booking_id: Optional[int] = None,
    sort: Optional[str] = Query("newest", description="newest, oldest, rating_desc, rating_asc"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=500),
    db: Session = Depends(get_db),
):
    query = db.query(Review).options(
        joinedload(Review.customer),
        joinedload(Review.booking).joinedload(Booking.service),
    )

    if search and search.strip():
        term = f"%{search.strip()}%"
        cleaned_id = search.strip().upper().replace("REV-", "").replace("BK-", "")
        conditions = [
            Review.comment.ilike(term),
            Review.customer.has(Customer.full_name.ilike(term)),
        ]
        if cleaned_id.isdigit():
            num_id = int(cleaned_id)
            conditions.append(Review.review_id == num_id)
            conditions.append(Review.booking_id == num_id)
        query = query.filter(or_(*conditions))

    if rating:
        query = query.filter(Review.rating == rating)
    if customer_id:
        query = query.filter(Review.customer_id == customer_id)
    if booking_id:
        query = query.filter(Review.booking_id == booking_id)

    if sort == "oldest":
        query = query.order_by(asc(Review.created_at))
    elif sort == "rating_desc":
        query = query.order_by(desc(Review.rating), desc(Review.created_at))
    elif sort == "rating_asc":
        query = query.order_by(asc(Review.rating), desc(Review.created_at))
    else:
        query = query.order_by(desc(Review.created_at))

    total = query.count()
    offset = (page - 1) * page_size
    reviews = query.offset(offset).limit(page_size).all()

    items = [_build_review_response(r) for r in reviews]
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return ReviewListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.post("", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
def create_review(data: ReviewCreate, db: Session = Depends(get_db)):
    # 1. Booking must exist
    booking = db.query(Booking).filter(Booking.booking_id == data.booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking #{data.booking_id} not found.",
        )

    # 2. Only completed bookings can be reviewed
    if booking.status != "Completed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot submit review: Only 'Completed' bookings are eligible for reviews (current status: '{booking.status}').",
        )

    # 3. Customer must match booking customer
    if booking.customer_id != data.customer_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Customer mismatch: Customer #{data.customer_id} is not the customer associated with Booking #{data.booking_id} (Customer #{booking.customer_id}).",
        )

    # 4. Booking can have at most one review
    existing = db.query(Review).filter(Review.booking_id == data.booking_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"A review has already been submitted for Booking #{data.booking_id}.",
        )

    review = Review(
        booking_id=data.booking_id,
        customer_id=data.customer_id,
        rating=data.rating,
        comment=data.comment.strip() if data.comment else None,
    )
    db.add(review)
    db.commit()
    db.refresh(review)

    loaded = (
        db.query(Review)
        .options(
            joinedload(Review.customer),
            joinedload(Review.booking).joinedload(Booking.service),
        )
        .filter(Review.review_id == review.review_id)
        .first()
    )
    return _build_review_response(loaded)


@router.delete("/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_review(review_id: int, db: Session = Depends(get_db)):
    review = db.query(Review).filter(Review.review_id == review_id).first()
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Review #{review_id} not found.",
        )
    db.delete(review)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
