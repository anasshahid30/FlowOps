from datetime import datetime
from sqlalchemy import Column, Integer, String, Numeric, Enum, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Payment(Base):
    __tablename__ = "payments"

    payment_id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.booking_id", ondelete="RESTRICT"), nullable=False, index=True)
    amount = Column(Numeric(10, 2), nullable=False)  # in PKR
    payment_method = Column(
        Enum("Cash", "Bank Transfer", "Card", name="payment_method_enum"),
        nullable=False,
        default="Cash"
    )
    payment_status = Column(
        Enum("Pending", "Paid", "Failed", "Refunded", name="payment_status_enum"),
        nullable=False,
        default="Pending",
        index=True
    )
    transaction_reference = Column(String(100), nullable=True)
    payment_date = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    # Relationships
    booking = relationship("Booking", back_populates="payments")

    def __repr__(self):
        return f"<Payment(id={self.payment_id}, bkg={self.booking_id}, amount={self.amount}, status='{self.payment_status}')>"
