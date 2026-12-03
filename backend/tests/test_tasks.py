from datetime import date, timedelta
from decimal import Decimal
from app.models.customer import Customer
from app.models.service import Service
from app.models.employee import Employee
from app.models.booking import Booking


def _seed_task_dependencies(db_session):
    customer = Customer(
        full_name="Ahmed Raza",
        email="ahmed.raza.tasktest@example.pk",
        phone="0300-1234567",
        address="House 42, DHA Phase 5",
        city="Lahore",
        status="Active",
    )
    service = Service(
        service_name="AC General Service",
        category="HVAC & Cooling",
        description="Standard AC servicing",
        price=Decimal("3500.00"),
        estimated_duration_minutes=60,
        status="Active",
    )
    employee = Employee(
        full_name="Hamza Malik",
        email="hamza.malik.tasktest@flowops.pk",
        phone="0300-7654321",
        specialization="HVAC Technician",
        job_title="Senior HVAC Technician",
        employment_type="Full-time",
        joining_date=date(2025, 1, 15),
        availability="Available",
    )
    db_session.add_all([customer, service, employee])
    db_session.flush()

    booking = Booking(
        customer_id=customer.customer_id,
        service_id=service.service_id,
        booking_date=date.today(),
        booking_time="10:00 AM",
        service_address=customer.address,
        total_amount=service.price,
        status="Confirmed",
    )
    db_session.add(booking)
    db_session.commit()
    return booking, employee


def test_create_and_list_tasks(client, db_session):
    booking, employee = _seed_task_dependencies(db_session)

    # Create assigned task
    resp = client.post(
        "/api/v1/tasks",
        json={
            "booking_id": booking.booking_id,
            "employee_id": employee.employee_id,
            "title": "Inspect AC compressor",
            "description": "Check refrigerant pressure and coil condition.",
            "priority": "High",
            "status": "Pending",
            "due_date": str(date.today() + timedelta(days=1)),
        },
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["title"] == "Inspect AC compressor"
    assert data["booking_id"] == booking.booking_id
    assert data["employee_id"] == employee.employee_id
    assert data["employee_name"] == "Hamza Malik"
    assert data["customer_name"] == "Ahmed Raza"
    assert data["service_name"] == "AC General Service"

    # Create unassigned task
    resp_unassigned = client.post(
        "/api/v1/tasks",
        json={
            "booking_id": booking.booking_id,
            "employee_id": None,
            "title": "Post-service follow-up",
            "description": "Verify cooling performance.",
            "priority": "Low",
            "status": "Pending",
            "due_date": str(date.today() - timedelta(days=2)),  # Overdue
        },
    )
    assert resp_unassigned.status_code == 201
    assert resp_unassigned.json()["employee_name"] == "Unassigned"

    # List tasks
    list_resp = client.get("/api/v1/tasks")
    assert list_resp.status_code == 200
    assert list_resp.json()["total"] == 2

    # Summary endpoint
    summary_resp = client.get("/api/v1/tasks/summary")
    assert summary_resp.status_code == 200
    summary = summary_resp.json()
    assert summary["total_tasks"] == 2
    assert summary["pending_tasks"] == 2
    assert summary["in_progress_tasks"] == 0
    assert summary["completed_tasks"] == 0
    assert summary["overdue_tasks"] == 1


def test_create_task_invalid_fk_rejected(client, db_session):
    booking, _ = _seed_task_dependencies(db_session)

    # Invalid booking_id
    resp = client.post(
        "/api/v1/tasks",
        json={
            "booking_id": 99999,
            "employee_id": None,
            "title": "Invalid booking task",
            "description": "Should fail",
            "priority": "Medium",
            "status": "Pending",
            "due_date": str(date.today()),
        },
    )
    assert resp.status_code == 404

    # Invalid employee_id
    resp2 = client.post(
        "/api/v1/tasks",
        json={
            "booking_id": booking.booking_id,
            "employee_id": 99999,
            "title": "Invalid employee task",
            "description": "Should fail",
            "priority": "Medium",
            "status": "Pending",
            "due_date": str(date.today()),
        },
    )
    assert resp2.status_code == 404


def test_update_status_reassign_and_delete_task(client, db_session):
    booking, employee = _seed_task_dependencies(db_session)

    create_resp = client.post(
        "/api/v1/tasks",
        json={
            "booking_id": booking.booking_id,
            "employee_id": None,
            "title": "Clean indoor filter",
            "description": "Wash and dry filter.",
            "priority": "Medium",
            "status": "Pending",
            "due_date": str(date.today()),
        },
    )
    task_id = create_resp.json()["task_id"]

    # Patch status to In Progress
    status_resp = client.patch(
        f"/api/v1/tasks/{task_id}/status",
        json={"status": "In Progress"},
    )
    assert status_resp.status_code == 200
    assert status_resp.json()["status"] == "In Progress"

    # Update title and assign employee
    put_resp = client.put(
        f"/api/v1/tasks/{task_id}",
        json={
            "title": "Clean indoor & outdoor filter",
            "employee_id": employee.employee_id,
            "priority": "High",
            "status": "Completed",
        },
    )
    assert put_resp.status_code == 200
    updated = put_resp.json()
    assert updated["title"] == "Clean indoor & outdoor filter"
    assert updated["employee_id"] == employee.employee_id
    assert updated["employee_name"] == "Hamza Malik"
    assert updated["status"] == "Completed"

    # Delete task
    del_resp = client.delete(f"/api/v1/tasks/{task_id}")
    assert del_resp.status_code == 204

    get_resp = client.get(f"/api/v1/tasks/{task_id}")
    assert get_resp.status_code == 404
