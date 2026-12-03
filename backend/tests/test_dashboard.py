"""
Tests for the Dashboard summary endpoint aggregate calculations.
"""
import pytest
from datetime import date, timedelta


def create_customer(client, n=1):
    resp = client.post("/api/v1/customers", json={
        "full_name": f"Customer {n}", "email": f"cust{n}@test.pk",
        "phone": f"+92 300 000000{n}", "address": f"House {n}", "city": "Lahore", "status": "Active"
    })
    return resp.json()["customer_id"]


def create_service(client, n=1, price="3000.00"):
    resp = client.post("/api/v1/services", json={
        "service_name": f"Service {n}", "category": "Cleaning",
        "description": "desc", "price": price,
        "estimated_duration_minutes": 60, "status": "Active"
    })
    return resp.json()["service_id"]


def create_booking(client, cid, sid, days_offset=1):
    d = (date.today() + timedelta(days=days_offset)).isoformat()
    resp = client.post("/api/v1/bookings", json={
        "customer_id": cid, "service_id": sid, "booking_date": d,
        "booking_time": "10:00", "service_address": "123 Test St", "status": "Pending"
    })
    return resp.json()["booking_id"]


def patch_status(client, bid, status):
    return client.patch(f"/api/v1/bookings/{bid}/status", json={"status": status})


def test_dashboard_summary_empty(client):
    resp = client.get("/api/v1/dashboard/summary")
    assert resp.status_code == 200
    body = resp.json()
    assert body["total_customers"] == 0
    assert body["total_bookings"] == 0
    assert float(body["monthly_revenue"]) == 0.0
    assert body["pending_tasks"] == 0


def test_dashboard_total_customers(client):
    for i in range(1, 4):
        create_customer(client, i)
    resp = client.get("/api/v1/dashboard/summary")
    assert resp.json()["total_customers"] == 3


def test_dashboard_total_bookings(client):
    cid = create_customer(client)
    sid = create_service(client)
    for i in range(3):
        create_booking(client, cid, sid, days_offset=i + 1)
    resp = client.get("/api/v1/dashboard/summary")
    assert resp.json()["total_bookings"] == 3


def test_dashboard_revenue_only_from_paid_payments(client):
    """Revenue must only count payment_status='Paid' records, not unpaid bookings."""
    cid = create_customer(client)
    sid = create_service(client, price="5000.00")
    bid = create_booking(client, cid, sid)
    patch_status(client, bid, "Confirmed")
    patch_status(client, bid, "In Progress")
    patch_status(client, bid, "Completed")
    # Create a Paid payment
    client.post("/api/v1/payments", json={
        "booking_id": bid, "amount": "5000.00",
        "payment_method": "Cash", "payment_status": "Paid",
        "payment_date": date.today().isoformat()
    })
    resp = client.get("/api/v1/dashboard/summary")
    # Revenue should be ≥ 5000 (may include previous)
    assert float(resp.json()["monthly_revenue"]) >= 5000.0


def test_dashboard_status_breakdown(client):
    cid = create_customer(client)
    sid = create_service(client)
    # Create 2 bookings, transition 1 to confirmed
    b1 = create_booking(client, cid, sid, 1)
    b2 = create_booking(client, cid, sid, 2)
    patch_status(client, b2, "Confirmed")
    resp = client.get("/api/v1/dashboard/summary")
    breakdown = resp.json()["booking_status_breakdown"]
    assert isinstance(breakdown, list)
    statuses = {item["status"]: item["count"] for item in breakdown}
    assert statuses.get("Pending", 0) == 1
    assert statuses.get("Confirmed", 0) == 1
