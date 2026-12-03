"""
Tests for Customer CRUD, validation, and FK protection.
Runs against SQLite in-memory — no MySQL needed.
"""
import pytest


# ─────────────────────────────────────────────────────────────────
# Helper data
# ─────────────────────────────────────────────────────────────────
def make_customer(n: int = 1) -> dict:
    return {
        "full_name": f"Test User {n}",
        "email": f"testuser{n}@flowops.pk",
        "phone": f"+92 300 000000{n}",
        "address": f"House {n}, Block A, DHA",
        "city": "Lahore",
        "status": "Active",
    }


# ─────────────────────────────────────────────────────────────────
# CREATE
# ─────────────────────────────────────────────────────────────────
def test_create_customer_success(client):
    resp = client.post("/api/v1/customers", json=make_customer(1))
    assert resp.status_code == 201, resp.text
    data = resp.json()
    assert data["email"] == "testuser1@flowops.pk"
    assert data["customer_id"] == 1
    assert data["status"] == "Active"


def test_create_customer_missing_field(client):
    """full_name is required — should return 422."""
    bad = make_customer(2)
    del bad["full_name"]
    resp = client.post("/api/v1/customers", json=bad)
    assert resp.status_code == 422


def test_create_customer_invalid_email(client):
    bad = make_customer(3)
    bad["email"] = "not-an-email"
    resp = client.post("/api/v1/customers", json=bad)
    assert resp.status_code == 422


# ─────────────────────────────────────────────────────────────────
# DUPLICATE EMAIL
# ─────────────────────────────────────────────────────────────────
def test_duplicate_email_rejected(client):
    client.post("/api/v1/customers", json=make_customer(1))
    resp2 = client.post("/api/v1/customers", json=make_customer(1))  # same email
    assert resp2.status_code == 409, resp2.text
    assert "email" in resp2.json()["detail"].lower()


# ─────────────────────────────────────────────────────────────────
# READ
# ─────────────────────────────────────────────────────────────────
def test_list_customers_empty(client):
    resp = client.get("/api/v1/customers")
    assert resp.status_code == 200
    body = resp.json()
    assert body["total"] == 0
    assert body["items"] == []


def test_list_customers_with_data(client):
    for i in range(1, 4):
        client.post("/api/v1/customers", json=make_customer(i))
    resp = client.get("/api/v1/customers")
    assert resp.status_code == 200
    assert resp.json()["total"] == 3


def test_get_customer_by_id(client):
    client.post("/api/v1/customers", json=make_customer(1))
    resp = client.get("/api/v1/customers/1")
    assert resp.status_code == 200
    assert resp.json()["customer_id"] == 1


def test_get_customer_not_found(client):
    resp = client.get("/api/v1/customers/9999")
    assert resp.status_code == 404


# ─────────────────────────────────────────────────────────────────
# UPDATE
# ─────────────────────────────────────────────────────────────────
def test_update_customer(client):
    client.post("/api/v1/customers", json=make_customer(1))
    resp = client.put("/api/v1/customers/1", json={"full_name": "Updated Name"})
    assert resp.status_code == 200
    assert resp.json()["full_name"] == "Updated Name"


def test_update_customer_duplicate_email(client):
    client.post("/api/v1/customers", json=make_customer(1))
    client.post("/api/v1/customers", json=make_customer(2))
    # Try to assign customer2's email to customer1
    resp = client.put("/api/v1/customers/1", json={"email": "testuser2@flowops.pk"})
    assert resp.status_code == 409


# ─────────────────────────────────────────────────────────────────
# DELETE
# ─────────────────────────────────────────────────────────────────
def test_delete_customer_success(client):
    client.post("/api/v1/customers", json=make_customer(1))
    resp = client.delete("/api/v1/customers/1")
    assert resp.status_code == 200
    # Should be gone
    assert client.get("/api/v1/customers/1").status_code == 404


def test_delete_nonexistent_customer(client):
    resp = client.delete("/api/v1/customers/9999")
    assert resp.status_code == 404


# ─────────────────────────────────────────────────────────────────
# SEARCH & FILTER
# ─────────────────────────────────────────────────────────────────
def test_search_customers(client):
    client.post("/api/v1/customers", json=make_customer(1))
    client.post("/api/v1/customers", json=make_customer(2))
    resp = client.get("/api/v1/customers?search=testuser1")
    assert resp.status_code == 200
    assert resp.json()["total"] == 1


def test_filter_by_status(client):
    client.post("/api/v1/customers", json=make_customer(1))
    inactive = make_customer(2)
    inactive["status"] = "Inactive"
    client.post("/api/v1/customers", json=inactive)
    resp = client.get("/api/v1/customers?status=Inactive")
    assert resp.status_code == 200
    assert resp.json()["total"] == 1


# ─────────────────────────────────────────────────────────────────
# PAGINATION
# ─────────────────────────────────────────────────────────────────
def test_pagination(client):
    for i in range(1, 6):
        client.post("/api/v1/customers", json=make_customer(i))
    resp = client.get("/api/v1/customers?page=1&page_size=3")
    body = resp.json()
    assert body["total"] == 5
    assert len(body["items"]) == 3
    assert body["total_pages"] == 2
