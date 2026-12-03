from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, asc, func
from app.database import get_db
from app.models.employee import Employee
from app.models.task import Task
from app.schemas.employee import (
    EmployeeResponse,
    EmployeeListResponse,
)

router = APIRouter(prefix="/employees", tags=["Employees"])


@router.get("", response_model=EmployeeListResponse)
def list_employees(
    search: Optional[str] = Query(None, description="Search by name, email, specialization"),
    availability: Optional[str] = Query(None, description="Filter by availability"),
    specialization: Optional[str] = Query(None, description="Filter by specialization"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Employee)

    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Employee.full_name.ilike(term),
                Employee.email.ilike(term),
                Employee.phone.ilike(term),
                Employee.specialization.ilike(term),
            )
        )

    if availability and availability != "All":
        query = query.filter(Employee.availability == availability)

    if specialization and specialization != "All":
        query = query.filter(Employee.specialization == specialization)

    total = query.count()
    offset = (page - 1) * page_size
    employees = query.order_by(asc(Employee.full_name)).offset(offset).limit(page_size).all()

    # Pre-fetch assigned tasks count
    emp_ids = [e.employee_id for e in employees]
    task_counts_map = {}
    if emp_ids:
        counts = (
            db.query(Task.employee_id, func.count(Task.task_id))
            .filter(Task.employee_id.in_(emp_ids), Task.status != "Completed")
            .group_by(Task.employee_id)
            .all()
        )
        task_counts_map = {eid: count for eid, count in counts}

    items = []
    for e in employees:
        resp = EmployeeResponse.from_orm(e)
        resp.assigned_tasks_count = task_counts_map.get(e.employee_id, 0)
        items.append(resp)

    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return EmployeeListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{employee_id}", response_model=EmployeeResponse)
def get_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {employee_id} not found."
        )

    resp = EmployeeResponse.from_orm(employee)
    resp.assigned_tasks_count = (
        db.query(func.count(Task.task_id))
        .filter(Task.employee_id == employee_id, Task.status != "Completed")
        .scalar()
        or 0
    )
    return resp
