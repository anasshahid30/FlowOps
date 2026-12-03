from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Numeric, Enum, DateTime
from sqlalchemy.orm import relationship
from app.database import Base


class Service(Base):
    __tablename__ = "services"

    service_id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    service_name = Column(String(150), nullable=False, unique=True, index=True)
    category = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    price = Column(Numeric(10, 2), nullable=False)  # DECIMAL(10,2) in PKR
    estimated_duration_minutes = Column(Integer, nullable=False, default=60)
    status = Column(Enum("Active", "Inactive", name="service_status_enum"), nullable=False, default="Active")
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    bookings = relationship("Booking", back_populates="service")

    def __repr__(self):
        return f"<Service(id={self.service_id}, name='{self.service_name}', price={self.price})>"
