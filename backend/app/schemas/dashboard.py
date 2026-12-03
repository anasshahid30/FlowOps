from decimal import Decimal
from typing import List
from pydantic import BaseModel
from app.schemas.booking import BookingResponse


class BookingStatusMetric(BaseModel):
    name: str
    value: int
    color: str


class RevenueChartPoint(BaseModel):
    month: str
    revenue: Decimal


class DashboardSummaryResponse(BaseModel):
    total_customers: int
    total_bookings: int
    total_revenue: Decimal  # Realized revenue from paid payments
    pending_tasks_count: int
    booking_status_breakdown: List[BookingStatusMetric]
    recent_bookings: List[BookingResponse]
    revenue_chart_data: List[RevenueChartPoint]
    active_services_count: int
    available_employees_count: int
