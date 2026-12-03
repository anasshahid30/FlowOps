"""
Tests for Services CRUD, validation, category filtering, and FK protection.
"""
import pytest


def make_service(n: int = 1, status: str = "Active") -> dict:
    return {
        "service_name": f"Service {n}",
        "category": "Cleaning",
        "description": f"Description for service {n}",
        "price": str(1500.00 + n * 100),
        "estimated_duration_minutes": 60 + n * 10,
        "status": status,
    }


# ─────────────────────────────────────────────────────────────────
# CREATE
# ─────────────────────────────────────────────────────────────────
def test_create_service_success(client):
    resp = client.post("/api/v1/services", json=make_service(1))
    assert resp.status_code == 201, resp.text
    data = resp.json()
    assert data["service_name"] == "Service 1"
    assert data["service_id"] == 1


def test_create_service_missing_field(client):
    bad = make_service(1)
    del bad["service_name"]
    resp = client.post("/api/v1/services", json=bad)
    assert resp.status_code == 422


def test_create_service_invalid_price(client):
    bad = make_service(1)
    bad["price"] = -100
    resp = client.post("/api/v1/services", json=bad)
    assert resp.status_code == 422


# ─────────────────────────────────────────────────────────────────
# DUPLICATE NAME
# ─────────────────────────────────────────────────────────────────
def test_duplicate_service_name_rejected(client):
    client.post("/api/v1/services", json=make_service(1))
    resp2 = client.post("/api/v1/services", json=make_service(1))  # same name
    assert resp2.status_code == 409, resp2.text


# ─────────────────────────────────────────────────────────────────
# READ & FILTERS
# ─────────────────────────────────────────────────────────────────
def test_list_services_empty(client):
    resp = client.get("/api/v1/services")
    assert resp.status_code == 200
    assert resp.json()["total"] == 0


def test_list_services_with_data(client):
    for i in range(1, 4):
        client.post("/api/v1/services", json=make_service(i))
    resp = client.get("/api/v1/services")
    assert resp.json()["total"] == 3


def test_get_service_by_id(client):
    client.post("/api/v1/services", json=make_service(1))
    resp = client.get("/api/v1/services/1")
    assert resp.status_code == 200


def test_get_service_not_found(client):
    assert client.get("/api/v1/services/9999").status_code == 404


def test_filter_by_status_active(client):
    client.post("/api/v1/services", json=make_service(1, "Active"))
    client.post("/api/v1/services", json=make_service(2, "Inactive"))
    resp = client.get("/api/v1/services?status=Active")
    assert resp.json()["total"] == 1


def test_filter_by_category(client):
    s = make_service(1)
    s["category"] = "Plumbing"
    client.post("/api/v1/services", json=s)
    client.post("/api/v1/services", json=make_service(2))  # Cleaning
    resp = client.get("/api/v1/services?category=Plumbing")
    assert resp.json()["total"] == 1


# ─────────────────────────────────────────────────────────────────
# UPDATE
# ─────────────────────────────────────────────────────────────────
def test_update_service(client):
    client.post("/api/v1/services", json=make_service(1))
    resp = client.put("/api/v1/services/1", json={"service_name": "Deep Clean Pro"})
    assert resp.status_code == 200
    assert resp.json()["service_name"] == "Deep Clean Pro"


# ─────────────────────────────────────────────────────────────────
# DELETE
# ─────────────────────────────────────────────────────────────────
def test_delete_service_success(client):
    client.post("/api/v1/services", json=make_service(1))
    resp = client.delete("/api/v1/services/1")
    assert resp.status_code == 200
    assert client.get("/api/v1/services/1").status_code == 404


def test_delete_nonexistent_service(client):
    assert client.delete("/api/v1/services/9999").status_code == 404
