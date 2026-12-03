from datetime import datetime
from decimal import Decimal
from typing import Optional, Literal
from pydantic import BaseModel, Field, ConfigDict

PaymentMethodType = Literal["Cash", "Bank Transfer", "Card"]
PaymentStatusType = Literal["Pending", "Paid", "Failed", "Refunded"]


class PaymentBase(BaseModel):
    booking_id: int
    amount: Decimal = Field(..., gt=0, decimal_places=2)
    payment_method: PaymentMethodType = "Cash"
    payment_status: PaymentStatusType = "Pending"
    transaction_reference: Optional[str] = Field(None, max_length=100)
    payment_date: Optional[datetime] = None


class PaymentCreate(PaymentBase):
    pass


class PaymentUpdate(BaseModel):
    amount: Optional[Decimal] = Field(None, gt=0, decimal_places=2)
    payment_method: Optional[PaymentMethodType] = None
    payment_status: Optional[PaymentStatusType] = None
    transaction_reference: Optional[str] = Field(None, max_length=100)
    payment_date: Optional[datetime] = None


class PaymentStatusUpdate(BaseModel):
    payment_status: PaymentStatusType


class PaymentResponse(PaymentBase):
    payment_id: int
    created_at: datetime
    customer_name: Optional[str] = None
    service_name: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class PaymentListResponse(BaseModel):
    items: list[PaymentResponse]
    total: int
    page: int
    page_size: int
    total_pages: int


class PaymentSummaryResponse(BaseModel):
    total_revenue: Decimal
    total_payments: int
    paid_payments: int
    pending_payments: int
    failed_payments: int
    refunded_payments: int
