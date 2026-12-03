from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Numeric, Date, Enum, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Booking(Base):
    __tablename__ = "bookings"

    booking_id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.customer_id", ondelete="RESTRICT"), nullable=False, index=True)
    service_id = Column(Integer, ForeignKey("services.service_id", ondelete="RESTRICT"), nullable=False, index=True)
    booking_date = Column(Date, nullable=False, index=True)
    booking_time = Column(String(20), nullable=False)
    service_address = Column(String(255), nullable=False)
    special_instructions = Column(Text, nullable=True)
    total_amount = Column(Numeric(10, 2), nullable=False)  # DECIMAL(10,2) snapshot in PKR
    status = Column(
        Enum("Pending", "Confirmed", "In Progress", "Completed", "Cancelled", name="booking_status_enum"),
        nullable=False,
        default="Pending",
        index=True
    )
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    customer = relationship("Customer", back_populates="bookings")
    service = relationship("Service", back_populates="bookings")
    tasks = relationship("Task", back_populates="booking", cascade="all, delete-orphan")
    payments = relationship("Payment", back_populates="booking", cascade="all, delete-orphan")
    review = relationship("Review", back_populates="booking", uselist=False, cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Booking(id={self.booking_id}, cust={self.customer_id}, srv={self.service_id}, status='{self.status}')>"
