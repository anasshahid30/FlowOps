from datetime import datetime
from decimal import Decimal
from typing import Optional, Literal
from pydantic import BaseModel, Field


class ServiceBase(BaseModel):
    service_name: str = Field(..., min_length=2, max_length=150)
    category: str = Field(..., min_length=2, max_length=100)
    description: str = Field(..., min_length=5)
    price: Decimal = Field(..., gt=0, decimal_places=2)
    estimated_duration_minutes: int = Field(default=60, gt=0)
    status: Literal["Active", "Inactive"] = "Active"


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(BaseModel):
    service_name: Optional[str] = Field(None, min_length=2, max_length=150)
    category: Optional[str] = Field(None, min_length=2, max_length=100)
    description: Optional[str] = Field(None, min_length=5)
    price: Optional[Decimal] = Field(None, gt=0, decimal_places=2)
    estimated_duration_minutes: Optional[int] = Field(None, gt=0)
    status: Optional[Literal["Active", "Inactive"]] = None


class ServiceResponse(ServiceBase):
    service_id: int
    created_at: datetime
    updated_at: datetime
    total_bookings: Optional[int] = 0

    class Config:
        from_attributes = True


class ServiceListResponse(BaseModel):
    items: list[ServiceResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
