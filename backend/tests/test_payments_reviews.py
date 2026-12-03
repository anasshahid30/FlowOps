from datetime import date
from decimal import Decimal
from app.models.customer import Customer
from app.models.service import Service
from app.models.booking import Booking


def _seed_booking(db_session, status="Completed"):
    customer = Customer(
        full_name="Fatima Noor",
        email=f"fatima.{status.lower()}@example.pk",
        phone="0321-8765432",
        address="Flat 18-B, Gulberg III",
        city="Lahore",
        status="Active",
    )
    service = Service(
        service_name=f"Deep Cleaning ({status})",
        category="Cleaning",
        description="Home deep cleaning",
        price=Decimal("12000.00"),
        estimated_duration_minutes=180,
        status="Active",
    )
    db_session.add_all([customer, service])
    db_session.flush()

    booking = Booking(
        customer_id=customer.customer_id,
        service_id=service.service_id,
        booking_date=date.today(),
        booking_time="11:00 AM",
        service_address=customer.address,
        total_amount=service.price,
        status=status,
    )
    db_session.add(booking)
    db_session.commit()
    return booking, customer


def test_payments_crud_and_summary(client, db_session):
    booking, _ = _seed_booking(db_session, "Completed")

    # Create payment (Paid)
    p1 = client.post(
        "/api/v1/payments",
        json={
            "booking_id": booking.booking_id,
            "amount": "12000.00",
            "payment_method": "Bank Transfer",
            "payment_status": "Paid",
            "transaction_reference": "TXN-1001",
        },
    )
    assert p1.status_code == 201
    p1_data = p1.json()
    assert p1_data["customer_name"] == "Fatima Noor"
    assert p1_data["payment_date"] is not None

    # Create pending payment
    p2 = client.post(
        "/api/v1/payments",
        json={
            "booking_id": booking.booking_id,
            "amount": "3000.00",
            "payment_method": "Cash",
            "payment_status": "Pending",
        },
    )
    assert p2.status_code == 201
    p2_id = p2.json()["payment_id"]

    # Update payment status -> Failed
    patch_resp = client.patch(
        f"/api/v1/payments/{p2_id}/status",
        json={"payment_status": "Failed"},
    )
    assert patch_resp.status_code == 200
    assert patch_resp.json()["payment_status"] == "Failed"

    # Update payment details
    put_resp = client.put(
        f"/api/v1/payments/{p2_id}",
        json={"payment_method": "Card", "transaction_reference": "CARD-99"},
    )
    assert put_resp.status_code == 200
    assert put_resp.json()["payment_method"] == "Card"

    # Summary check
    summary = client.get("/api/v1/payments/summary").json()
    assert summary["total_payments"] == 2
    assert summary["paid_payments"] == 1
    assert summary["failed_payments"] == 1
    assert Decimal(str(summary["total_revenue"])) == Decimal("12000.00")

    # Reject nonexistent booking
    bad = client.post(
        "/api/v1/payments",
        json={
            "booking_id": 99999,
            "amount": "500.00",
            "payment_method": "Cash",
            "payment_status": "Pending",
        },
    )
    assert bad.status_code == 404


def test_reviews_crud_summary_and_uniqueness(client, db_session):
    booking, customer = _seed_booking(db_session, "Completed")

    # Create review
    r1 = client.post(
        "/api/v1/reviews",
        json={
            "booking_id": booking.booking_id,
            "customer_id": customer.customer_id,
            "rating": 5,
            "comment": "Excellent service!",
        },
    )
    assert r1.status_code == 201
    review_id = r1.json()["review_id"]
    assert r1.json()["customer_name"] == "Fatima Noor"

    # Duplicate review on same booking rejected (409)
    dup = client.post(
        "/api/v1/reviews",
        json={
            "booking_id": booking.booking_id,
            "customer_id": customer.customer_id,
            "rating": 4,
            "comment": "Duplicate attempt",
        },
    )
    assert dup.status_code == 409

    # Summary check
    summary = client.get("/api/v1/reviews/summary").json()
    assert summary["total_reviews"] == 1
    assert summary["five_star_reviews"] == 1
    assert summary["average_rating"] == 5.0
    assert summary["low_ratings"] == 0

    # Delete review
    del_resp = client.delete(f"/api/v1/reviews/{review_id}")
    assert del_resp.status_code == 204
    assert client.get("/api/v1/reviews/summary").json()["total_reviews"] == 0
