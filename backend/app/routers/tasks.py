from datetime import date
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_, desc, asc, func
from app.database import get_db
from app.models.task import Task
from app.models.booking import Booking
from app.models.customer import Customer
from app.models.employee import Employee
from app.schemas.task import (
    TaskCreate,
    TaskUpdate,
    TaskStatusUpdate,
    TaskResponse,
    TaskListResponse,
    TaskSummaryResponse,
)

router = APIRouter(prefix="/tasks", tags=["Tasks"])


def _build_task_response(task: Task) -> TaskResponse:
    """Populate relational fields (employee, booking customer & service) on TaskResponse."""
    booking = task.booking
    customer = booking.customer if booking else None
    service = booking.service if booking else None

    return TaskResponse(
        task_id=task.task_id,
        booking_id=task.booking_id,
        employee_id=task.employee_id,
        title=task.title,
        description=task.description,
        priority=task.priority,
        status=task.status,
        due_date=task.due_date,
        created_at=task.created_at,
        updated_at=task.updated_at,
        employee_name=task.employee.full_name if task.employee else "Unassigned",
        customer_name=customer.full_name if customer else None,
        service_name=service.service_name if service else None,
        booking_date=booking.booking_date if booking else None,
        service_address=booking.service_address if booking else None,
    )


def _load_task_with_relations(db: Session, task_id: int) -> Optional[Task]:
    return (
        db.query(Task)
        .options(
            joinedload(Task.employee),
            joinedload(Task.booking).joinedload(Booking.customer),
            joinedload(Task.booking).joinedload(Booking.service),
        )
        .filter(Task.task_id == task_id)
        .first()
    )


@router.get("/summary", response_model=TaskSummaryResponse)
def get_task_summary(db: Session = Depends(get_db)):
    today = date.today()
    total_tasks = db.query(func.count(Task.task_id)).scalar() or 0
    pending_tasks = (
        db.query(func.count(Task.task_id)).filter(Task.status == "Pending").scalar() or 0
    )
    in_progress_tasks = (
        db.query(func.count(Task.task_id)).filter(Task.status == "In Progress").scalar() or 0
    )
    completed_tasks = (
        db.query(func.count(Task.task_id)).filter(Task.status == "Completed").scalar() or 0
    )
    overdue_tasks = (
        db.query(func.count(Task.task_id))
        .filter(Task.due_date < today, Task.status != "Completed")
        .scalar()
        or 0
    )

    return TaskSummaryResponse(
        total_tasks=total_tasks,
        pending_tasks=pending_tasks,
        in_progress_tasks=in_progress_tasks,
        completed_tasks=completed_tasks,
        overdue_tasks=overdue_tasks,
    )


@router.get("", response_model=TaskListResponse)
def list_tasks(
    search: Optional[str] = Query(None, description="Search by title, description, booking ID, customer, or employee"),
    status_filter: Optional[str] = Query(None, alias="status", description="Filter by status (Pending, In Progress, Completed)"),
    priority: Optional[str] = Query(None, description="Filter by priority (Low, Medium, High)"),
    employee_id: Optional[int] = Query(None, description="Filter by assigned employee"),
    booking_id: Optional[int] = Query(None, description="Filter by booking"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=500),
    db: Session = Depends(get_db),
):
    query = db.query(Task).options(
        joinedload(Task.employee),
        joinedload(Task.booking).joinedload(Booking.customer),
        joinedload(Task.booking).joinedload(Booking.service),
    )

    if search and search.strip():
        term = f"%{search.strip()}%"
        cleaned_id = search.strip().upper().replace("TSK-", "").replace("BK-", "")
        conditions = [
            Task.title.ilike(term),
            Task.description.ilike(term),
            Task.employee.has(Employee.full_name.ilike(term)),
            Task.booking.has(Booking.customer.has(Customer.full_name.ilike(term))),
        ]
        if cleaned_id.isdigit():
            num_id = int(cleaned_id)
            conditions.append(Task.task_id == num_id)
            conditions.append(Task.booking_id == num_id)
        query = query.filter(or_(*conditions))

    if status_filter and status_filter != "All":
        query = query.filter(Task.status == status_filter)

    if priority and priority != "All":
        query = query.filter(Task.priority == priority)

    if employee_id is not None:
        query = query.filter(Task.employee_id == employee_id)

    if booking_id is not None:
        query = query.filter(Task.booking_id == booking_id)

    total = query.count()
    offset = (page - 1) * page_size
    tasks = (
        query.order_by(asc(Task.due_date), desc(Task.created_at))
        .offset(offset)
        .limit(page_size)
        .all()
    )

    items = [_build_task_response(t) for t in tasks]
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return TaskListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{task_id}", response_model=TaskResponse)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = _load_task_with_relations(db, task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with ID {task_id} not found.",
        )
    return _build_task_response(task)


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskCreate, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.booking_id == payload.booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Booking with ID {payload.booking_id} does not exist.",
        )

    if payload.employee_id is not None:
        employee = db.query(Employee).filter(Employee.employee_id == payload.employee_id).first()
        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Employee with ID {payload.employee_id} does not exist.",
            )

    new_task = Task(
        booking_id=payload.booking_id,
        employee_id=payload.employee_id,
        title=payload.title.strip(),
        description=payload.description.strip(),
        priority=payload.priority,
        status=payload.status,
        due_date=payload.due_date,
    )
    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    loaded = _load_task_with_relations(db, new_task.task_id)
    return _build_task_response(loaded)


@router.put("/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, payload: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.task_id == task_id).first()
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with ID {task_id} not found.",
        )

    update_data = payload.model_dump(exclude_unset=True)

    if "booking_id" in update_data and update_data["booking_id"] is not None:
        booking = (
            db.query(Booking)
            .filter(Booking.booking_id == update_data["booking_id"])
            .first()
        )
        if not booking:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Booking with ID {update_data['booking_id']} does not exist.",
            )

    if "employee_id" in update_data and update_data["employee_id"] is not None:
        employee = (
            db.query(Employee)
            .filter(Employee.employee_id == update_data["employee_id"])
            .first()
        )
        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Employee with ID {update_data['employee_id']} does not exist.",
            )

    for field, value in update_data.items():
        if isinstance(value, str):
            value = value.strip()
        setattr(task, field, value)

    db.commit()
    loaded = _load_task_with_relations(db, task_id)
    return _build_task_response(loaded)


@router.patch("/{task_id}/status", response_model=TaskResponse)
def update_task_status(
    task_id: int, payload: TaskStatusUpdate, db: Session = Depends(get_db)
):
    task = db.query(Task).filter(Task.task_id == task_id).first()
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with ID {task_id} not found.",
        )

    task.status = payload.status
    db.commit()
    loaded = _load_task_with_relations(db, task_id)
    return _build_task_response(loaded)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.task_id == task_id).first()
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with ID {task_id} not found.",
        )

    db.delete(task)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
