from datetime import date, datetime
from typing import Optional, Literal
from pydantic import BaseModel, EmailStr, Field


class EmployeeBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=50)
    specialization: str = Field(..., min_length=2, max_length=100)
    job_title: str = Field(..., min_length=2, max_length=100)
    employment_type: str = Field(default="Full-time", max_length=50)
    joining_date: date
    availability: Literal["Available", "Busy", "On Leave"] = "Available"
    address: Optional[str] = Field(None, max_length=255)
    notes: Optional[str] = None


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=150)
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, min_length=7, max_length=50)
    specialization: Optional[str] = None
    job_title: Optional[str] = None
    employment_type: Optional[str] = None
    joining_date: Optional[date] = None
    availability: Optional[Literal["Available", "Busy", "On Leave"]] = None
    address: Optional[str] = None
    notes: Optional[str] = None


class EmployeeResponse(EmployeeBase):
    employee_id: int
    created_at: datetime
    updated_at: datetime
    assigned_tasks_count: Optional[int] = 0

    class Config:
        from_attributes = True


class EmployeeListResponse(BaseModel):
    items: list[EmployeeResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
