from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Date, Enum, DateTime
from sqlalchemy.orm import relationship
from app.database import Base


class Employee(Base):
    __tablename__ = "employees"

    employee_id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    full_name = Column(String(150), nullable=False)
    email = Column(String(150), nullable=False, unique=True, index=True)
    phone = Column(String(50), nullable=False)
    specialization = Column(String(100), nullable=False)
    job_title = Column(String(100), nullable=False)
    employment_type = Column(String(50), nullable=False, default="Full-time")
    joining_date = Column(Date, nullable=False)
    availability = Column(
        Enum("Available", "Busy", "On Leave", name="employee_availability_enum"),
        nullable=False,
        default="Available",
        index=True
    )
    address = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    tasks = relationship("Task", back_populates="employee")

    def __repr__(self):
        return f"<Employee(id={self.employee_id}, name='{self.full_name}', avail='{self.availability}')>"
