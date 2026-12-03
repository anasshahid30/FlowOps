"""
Tests for Booking CRUD, status transitions, FK validation, and cancellation.
"""
import pytest
from datetime import date, timedelta


# ─────────────────────────────────────────────────────────────────
# Helpers — create prerequisite customer & service
# ─────────────────────────────────────────────────────────────────
def create_customer(client, n: int = 1) -> int:
    resp = client.post("/api/v1/customers", json={
        "full_name": f"Customer {n}",
        "email": f"cust{n}@flowops.pk",
        "phone": f"+92 300 000000{n}",
        "address": f"House {n}, DHA",
        "city": "Lahore",
        "status": "Active",
    })
    assert resp.status_code == 201, resp.text
    return resp.json()["customer_id"]


def create_service(client, n: int = 1) -> int:
    resp = client.post("/api/v1/services", json={
        "service_name": f"Service {n}",
        "category": "Cleaning",
        "description": f"Desc {n}",
        "price": "2500.00",
        "estimated_duration_minutes": 90,
        "status": "Active",
    })
    assert resp.status_code == 201, resp.text
    return resp.json()["service_id"]


def make_booking(customer_id: int, service_id: int, days_offset: int = 1) -> dict:
    future_date = (date.today() + timedelta(days=days_offset)).isoformat()
    return {
        "customer_id": customer_id,
        "service_id": service_id,
        "booking_date": future_date,
        "booking_time": "10:00",
        "service_address": "House 5, Gulberg III, Lahore",
        "special_instructions": None,
        "status": "Pending",
    }


# ─────────────────────────────────────────────────────────────────
# CREATE
# ─────────────────────────────────────────────────────────────────
def test_create_booking_success(client):
    cid = create_customer(client, 1)
    sid = create_service(client, 1)
    resp = client.post("/api/v1/bookings", json=make_booking(cid, sid))
    assert resp.status_code == 201, resp.text
    data = resp.json()
    assert data["customer_id"] == cid
    assert data["service_id"] == sid
    assert data["status"] == "Pending"
    # total_amount must be snapshotted from service price
    assert float(data["total_amount"]) == 2500.00


def test_create_booking_invalid_customer(client):
    sid = create_service(client, 1)
    resp = client.post("/api/v1/bookings", json=make_booking(9999, sid))
    assert resp.status_code == 404


def test_create_booking_invalid_service(client):
    cid = create_customer(client, 1)
    resp = client.post("/api/v1/bookings", json=make_booking(cid, 9999))
    assert resp.status_code == 404


def test_create_booking_inactive_service_rejected(client):
    cid = create_customer(client, 1)
    resp = client.post("/api/v1/services", json={
        "service_name": "Old Service",
        "category": "Electrical",
        "description": "Deprecated",
        "price": "1000.00",
        "estimated_duration_minutes": 60,
        "status": "Inactive",
    })
    inactive_sid = resp.json()["service_id"]
    resp2 = client.post("/api/v1/bookings", json=make_booking(cid, inactive_sid))
    assert resp2.status_code == 400


# ─────────────────────────────────────────────────────────────────
# READ
# ─────────────────────────────────────────────────────────────────
def test_list_bookings_empty(client):
    resp = client.get("/api/v1/bookings")
    assert resp.status_code == 200
    assert resp.json()["total"] == 0


def test_get_booking_by_id(client):
    cid = create_customer(client)
    sid = create_service(client)
    resp = client.post("/api/v1/bookings", json=make_booking(cid, sid))
    bid = resp.json()["booking_id"]
    resp2 = client.get(f"/api/v1/bookings/{bid}")
    assert resp2.status_code == 200
    assert resp2.json()["booking_id"] == bid


def test_get_booking_not_found(client):
    assert client.get("/api/v1/bookings/9999").status_code == 404


# ─────────────────────────────────────────────────────────────────
# STATUS TRANSITIONS
# ─────────────────────────────────────────────────────────────────
def transition(client, bid, new_status):
    return client.patch(f"/api/v1/bookings/{bid}/status", json={"status": new_status})


def test_pending_to_confirmed(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    resp = transition(client, bid, "Confirmed")
    assert resp.status_code == 200
    assert resp.json()["status"] == "Confirmed"


def test_confirmed_to_in_progress(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    resp = transition(client, bid, "In Progress")
    assert resp.status_code == 200
    assert resp.json()["status"] == "In Progress"


def test_in_progress_to_completed(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    resp = transition(client, bid, "Completed")
    assert resp.status_code == 200
    assert resp.json()["status"] == "Completed"


def test_completed_is_final(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    transition(client, bid, "Completed")
    # Cannot go back to anything
    for bad_status in ["Pending", "Confirmed", "In Progress"]:
        resp = transition(client, bid, bad_status)
        assert resp.status_code == 400, f"Expected 400 for Completed→{bad_status}"


def test_invalid_backward_transition(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    # Confirmed → Pending is invalid
    resp = transition(client, bid, "Pending")
    assert resp.status_code == 400


# ─────────────────────────────────────────────────────────────────
# CANCELLATION
# ─────────────────────────────────────────────────────────────────
def test_cancel_pending_booking(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    resp = client.post(f"/api/v1/bookings/{bid}/cancel")
    assert resp.status_code == 200
    assert resp.json()["status"] == "Cancelled"


def test_cancel_completed_booking_rejected(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    transition(client, bid, "Completed")
    resp = client.post(f"/api/v1/bookings/{bid}/cancel")
    assert resp.status_code == 400


# ─────────────────────────────────────────────────────────────────
# FK PROTECTION: Cannot delete customer/service with bookings
# ─────────────────────────────────────────────────────────────────
def test_delete_customer_with_booking_blocked(client):
    cid = create_customer(client)
    sid = create_service(client)
    client.post("/api/v1/bookings", json=make_booking(cid, sid))
    resp = client.delete(f"/api/v1/customers/{cid}")
    assert resp.status_code == 400


def test_delete_service_with_booking_blocked(client):
    cid = create_customer(client)
    sid = create_service(client)
    client.post("/api/v1/bookings", json=make_booking(cid, sid))
    resp = client.delete(f"/api/v1/services/{sid}")
    assert resp.status_code == 400


# ─────────────────────────────────────────────────────────────────
# PRICE SNAPSHOT — changing service price must not affect past bookings
# ─────────────────────────────────────────────────────────────────
def test_price_snapshot_preserved(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    original_amount = float(client.get(f"/api/v1/bookings/{bid}").json()["total_amount"])
    # Update service price
    client.put(f"/api/v1/services/{sid}", json={"price": "9999.00"})
    # Booking total_amount must remain unchanged
    updated_amount = float(client.get(f"/api/v1/bookings/{bid}").json()["total_amount"])
    assert updated_amount == original_amount


# ─────────────────────────────────────────────────────────────────
# REVIEW ELIGIBILITY — only completed bookings
# ─────────────────────────────────────────────────────────────────
def test_review_only_on_completed_booking(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    # Pending booking — review should fail
    resp = client.post("/api/v1/reviews", json={
        "booking_id": bid, "customer_id": cid, "rating": 5, "comment": "Great!"
    })
    assert resp.status_code == 400


def test_review_on_completed_booking_succeeds(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    transition(client, bid, "Completed")
    resp = client.post("/api/v1/reviews", json={
        "booking_id": bid, "customer_id": cid, "rating": 4, "comment": "Very good"
    })
    assert resp.status_code == 201, resp.text


def test_duplicate_review_rejected(client):
    cid = create_customer(client)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    transition(client, bid, "Completed")
    r = {"booking_id": bid, "customer_id": cid, "rating": 5}
    client.post("/api/v1/reviews", json=r)
    resp = client.post("/api/v1/reviews", json=r)
    assert resp.status_code == 409


def test_review_wrong_customer_rejected(client):
    cid1 = create_customer(client, 1)
    cid2 = create_customer(client, 2)
    sid = create_service(client)
    bid = client.post("/api/v1/bookings", json=make_booking(cid1, sid)).json()["booking_id"]
    transition(client, bid, "Confirmed")
    transition(client, bid, "In Progress")
    transition(client, bid, "Completed")
    # cid2 tries to review cid1's booking
    resp = client.post("/api/v1/reviews", json={
        "booking_id": bid, "customer_id": cid2, "rating": 3
    })
    assert resp.status_code == 400
