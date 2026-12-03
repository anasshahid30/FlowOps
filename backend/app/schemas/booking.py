from datetime import date, datetime
from decimal import Decimal
from typing import Optional, Literal
from pydantic import BaseModel, Field

BookingStatusType = Literal["Pending", "Confirmed", "In Progress", "Completed", "Cancelled"]


class BookingBase(BaseModel):
    customer_id: int
    service_id: int
    booking_date: date
    booking_time: str = Field(..., max_length=20)
    service_address: str = Field(..., min_length=3, max_length=255)
    special_instructions: Optional[str] = None
    status: BookingStatusType = "Pending"


class BookingCreate(BookingBase):
    pass


class BookingUpdate(BaseModel):
    customer_id: Optional[int] = None
    service_id: Optional[int] = None
    booking_date: Optional[date] = None
    booking_time: Optional[str] = None
    service_address: Optional[str] = None
    special_instructions: Optional[str] = None
    status: Optional[BookingStatusType] = None


class BookingStatusUpdate(BaseModel):
    status: BookingStatusType


class BookingResponse(BaseModel):
    booking_id: int
    customer_id: int
    service_id: int
    booking_date: date
    booking_time: str
    service_address: str
    special_instructions: Optional[str] = None
    total_amount: Decimal
    status: BookingStatusType
    created_at: datetime
    updated_at: datetime

    # Denormalized / resolved relational fields for frontend convenience
    customer_name: Optional[str] = None
    customer_phone: Optional[str] = None
    customer_email: Optional[str] = None
    service_name: Optional[str] = None
    service_category: Optional[str] = None
    service_duration_minutes: Optional[int] = None

    class Config:
        from_attributes = True


class BookingListResponse(BaseModel):
    items: list[BookingResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
