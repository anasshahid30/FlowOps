from datetime import date, datetime
from typing import Optional, Literal
from pydantic import BaseModel, Field, ConfigDict

TaskPriorityType = Literal["Low", "Medium", "High"]
TaskStatusType = Literal["Pending", "In Progress", "Completed"]


class TaskBase(BaseModel):
    booking_id: int
    employee_id: Optional[int] = None
    title: str = Field(..., min_length=2, max_length=200)
    description: str = Field(..., min_length=1)
    priority: TaskPriorityType = "Medium"
    status: TaskStatusType = "Pending"
    due_date: date


class TaskCreate(TaskBase):
    pass


class TaskUpdate(BaseModel):
    booking_id: Optional[int] = None
    employee_id: Optional[int] = None
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = Field(None, min_length=1)
    priority: Optional[TaskPriorityType] = None
    status: Optional[TaskStatusType] = None
    due_date: Optional[date] = None


class TaskStatusUpdate(BaseModel):
    status: TaskStatusType


class TaskResponse(TaskBase):
    task_id: int
    created_at: datetime
    updated_at: datetime
    employee_name: Optional[str] = None
    customer_name: Optional[str] = None
    service_name: Optional[str] = None
    booking_date: Optional[date] = None
    service_address: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class TaskListResponse(BaseModel):
    items: list[TaskResponse]
    total: int
    page: int
    page_size: int
    total_pages: int


class TaskSummaryResponse(BaseModel):
    total_tasks: int
    pending_tasks: int
    in_progress_tasks: int
    completed_tasks: int
    overdue_tasks: int
