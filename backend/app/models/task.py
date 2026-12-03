from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Date, Enum, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Task(Base):
    __tablename__ = "tasks"

    task_id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.booking_id", ondelete="RESTRICT"), nullable=False, index=True)
    employee_id = Column(Integer, ForeignKey("employees.employee_id", ondelete="SET NULL"), nullable=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    priority = Column(Enum("Low", "Medium", "High", name="task_priority_enum"), nullable=False, default="Medium")
    status = Column(Enum("Pending", "In Progress", "Completed", name="task_status_enum"), nullable=False, default="Pending", index=True)
    due_date = Column(Date, nullable=False)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    booking = relationship("Booking", back_populates="tasks")
    employee = relationship("Employee", back_populates="tasks")

    def __repr__(self):
        return f"<Task(id={self.task_id}, bkg={self.booking_id}, emp={self.employee_id}, status='{self.status}')>"
