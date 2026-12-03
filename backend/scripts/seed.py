"""
FlowOps Database Seeder
Populates MySQL database with >= 870 realistic Pakistani business records:
- 150 Customers
- 20 Services
- 30 Employees
- 200 Bookings
- 250 Tasks
- 150 Payments
- 70 Reviews (strictly linked to Completed bookings)
Total: 870 records
"""

import sys
import os
import random
from datetime import date, datetime, timedelta
from decimal import Decimal

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from sqlalchemy.orm import Session
from app.database import engine, SessionLocal, Base
from app.models.customer import Customer
from app.models.service import Service
from app.models.employee import Employee
from app.models.booking import Booking
from app.models.task import Task
from app.models.payment import Payment
from app.models.review import Review

# Pakistani Seed Data Pools
FIRST_NAMES_MALE = [
    "Ahmed", "Muhammad", "Bilal", "Usman", "Hamza", "Zain", "Ali", "Omar", "Tariq", "Hassan",
    "Kamran", "Fahad", "Imran", "Farhan", "Babar", "Saad", "Shoaib", "Nabeel", "Waqas", "Khurram",
    "Adnan", "Asad", "Rehan", "Shahid", "Kashif", "Sohail", "Rizwan", "Adeel", "Arsalan", "Junaid"
]

FIRST_NAMES_FEMALE = [
    "Fatima", "Ayesha", "Zainab", "Sana", "Mariam", "Hira", "Anum", "Sadia", "Khadija", "Noor",
    "Rabia", "Iqra", "Mahnoor", "Bushra", "Zara", "Amna", "Samina", "Nida", "Sidra", "Farah",
    "Alia", "Marium", "Mehwish", "Zunaira", "Laiba", "Kiran", "Saba", "Nimra", "Areeba", "Nazia"
]

LAST_NAMES = [
    "Khan", "Raza", "Malik", "Sheikh", "Siddiqui", "Chaudhry", "Bhatti", "Ansari", "Qureshi", "Mirza",
    "Dar", "Akhtar", "Butt", "Iqbal", "Tariq", "Hussain", "Javed", "Mehmood", "Abbasi", "Gillani",
    "Lodhi", "Hashmi", "Ghafoor", "Yousaf", "Mughal", "Rehman", "Shah", "Baig", "Virk", "Bajwa"
]

LAHORE_AREAS = [
    ("DHA Phase 5", "Lahore"),
    ("DHA Phase 6", "Lahore"),
    ("DHA Phase 3", "Lahore"),
    ("Gulberg III", "Lahore"),
    ("Gulberg II", "Lahore"),
    ("Johar Town, Block G", "Lahore"),
    ("Johar Town, Block R", "Lahore"),
    ("Model Town, Block C", "Lahore"),
    ("Model Town, Block J", "Lahore"),
    ("Wapda Town Phase 1", "Lahore"),
    ("Bahria Town, Sector C", "Lahore"),
    ("Bahria Town, Sector B", "Lahore"),
    ("Faisal Town", "Lahore"),
    ("Garden Town", "Lahore"),
    ("Cantt, Officers Colony", "Lahore"),
    ("Shadman Colony", "Lahore"),
    ("Askari 10", "Lahore"),
    ("Askari 11", "Lahore"),
    ("Valencia Town", "Lahore"),
    ("Lake City", "Lahore"),
]

SERVICES_CATALOG = [
    ("AC General Service", "HVAC & Cooling", "Complete indoor and outdoor unit pressure washing, filter cleaning, gas pressure inspection, and electrical terminal checks.", Decimal("3500.00"), 60),
    ("AC Master Overhaul & Chemical Wash", "HVAC & Cooling", "Deep chemical bath and dismantling of blower, evaporator coil, and compressor terminal reconditioning.", Decimal("6500.00"), 120),
    ("AC Gas Refill (R410A / R32)", "HVAC & Cooling", "Full vacuum test, nitrogen leakage detection, flare-nut re-flaring, and manufacturer-grade refrigerant recharge.", Decimal("8500.00"), 90),
    ("Pipe Leakage Inspection & Repair", "Plumbing", "Concealed pipeline acoustic detection, joint sealing, PPRC thermofusion pipe replacement, and pressure testing.", Decimal("4500.00"), 75),
    ("Water Tank Deep Disinfection", "Plumbing", "High-pressure mechanical rotary cleaning, sludge removal, ultraviolet sterilisation, and food-grade chlorination.", Decimal("7500.00"), 150),
    ("Bathroom Sanitary Fittings & Mixer", "Plumbing", "Complete installation and alignment of vanity mixers, shower sets, concealed cisterns, and angle valves.", Decimal("3800.00"), 60),
    ("Water Geyser Service & Descaling", "Plumbing", "Gas and electric water heater element descaling, thermostat calibration, pilot tube cleaning, and safety valve replacement.", Decimal("4200.00"), 60),
    ("Complete Home Deep Cleaning", "Cleaning", "Heavy-duty detailing including floor buffing, tile grouting scrubbing, window glazing, upholstery vacuuming, and kitchen degreasing.", Decimal("18500.00"), 360),
    ("Kitchen Grease & Exhaust Detailing", "Cleaning", "Removal of baked-on oils from exhaust hoods, duct cleaning, countertop sanitation, and cabinet internal cleaning.", Decimal("6000.00"), 120),
    ("Sofa & Carpet Steam Shampooing", "Cleaning", "Industrial hot water extraction, stain treatment, antibacterial deodorization, and rapid fiber drying.", Decimal("5500.00"), 90),
    ("Ceiling & Exhaust Fan Installation", "Electrical", "Reinforced ceiling anchoring, regulator wiring, capacitance matching, and vibration-free balancing.", Decimal("1800.00"), 45),
    ("Distribution Box (DB) Breaker Upgrade", "Electrical", "Load calculation, busbar replacement, RCCB earth-leakage protector installation, and phase balancing.", Decimal("8500.00"), 120),
    ("UPS & Solar Inverter Wiring Check", "Electrical", "Battery electrolyte testing, terminal terminal de-oxidation, bypass switch wiring, and inverter load testing.", Decimal("4500.00"), 75),
    ("Automatic Washing Machine Repair", "Appliance Repair", "Direct-drive motor inspection, drum suspension replacement, solenoid intake valve repair, and PCB diagnostics.", Decimal("5200.00"), 90),
    ("Refrigerator Gas Leak & Cooling Fix", "Appliance Repair", "Capillary tube flushing, filter drier replacement, compressor relay replacement, and R600a charging.", Decimal("7800.00"), 105),
    ("Microwave Oven Magnetron Repair", "Appliance Repair", "High-voltage capacitor discharge, magnetron emission replacement, door interlock switch replacement, and radiation testing.", Decimal("4200.00"), 60),
    ("Whole-Home Fumigation & Termite Spray", "Pest Control", "Comprehensive chemical barrier injection, perimeter treatment, and odorless crawling insect eradication.", Decimal("12500.00"), 180),
    ("Bed Bug Eradication Treatment", "Pest Control", "Dual-action residual insecticide spray with steam heat penetration for mattresses, headboards, and wardrobes.", Decimal("8000.00"), 120),
    ("CCTV 4-Camera System Setup & Wiring", "Security & Smart Home", "Coaxial/CAT6 cabling, DVR/NVR configuration, night-vision angle calibration, and smartphone live streaming setup.", Decimal("14000.00"), 240),
    ("Smart Video Doorbell Installation", "Security & Smart Home", "Low-voltage transformer hookup, Wi-Fi chime pairing, viewing angle bracket mounting, and cloud storage configuration.", Decimal("3500.00"), 60),
]

EMPLOYEE_SPECIALIZATIONS = [
    ("HVAC Technician", "Senior Cooling & Heating Specialist", "HVAC"),
    ("Senior Plumber", "Master Pipefitter & Sanitary Lead", "Plumbing"),
    ("Certified Electrician", "Residential & Commercial Wireman", "Electrical"),
    ("Appliance Technician", "PCB & Motor Diagnostics Specialist", "Appliance Repair"),
    ("Deep Cleaning Lead", "Industrial Cleaning & Sanitization Tech", "Cleaning"),
    ("Pest Control Specialist", "Certified Vector & Termite Applicator", "Pest Control"),
    ("Smart Home Systems Tech", "IoT & Security Integration Engineer", "Security & Smart Home"),
]

POSITIVE_REVIEWS = [
    "Extremely professional service. Arrived strictly on time, brought the right tools, and explained everything clearly.",
    "Very satisfied with the quality of work. Cleaned up thoroughly after finishing the job.",
    "Highly recommended! The technician solved an issue that two previous service companies could not diagnose.",
    "Prompt response and fair pricing. FlowOps made scheduling transparent and hassle-free.",
    "Courteous staff, well-mannered, and executed the repair with great attention to detail.",
    "Work done neatly without any mess in our living area. Will definitely book again.",
    "Excellent diagnostic capability. Saved us from having to replace the entire compressor unit.",
    "Great customer care experience. The technician was respectful of our home and wore protective boot covers.",
]

CRITICAL_REVIEWS = [
    "Service was completed well, but the technician arrived 20 minutes behind the scheduled slot due to Lahore traffic.",
    "Good technical work, though they could improve on post-job cleanup speed.",
    "Fixed the issue satisfactorily, but required a second trip for an additional spare part.",
]


def seed_database(reset: bool = False):
    """Seed the database with reproducible test data."""
    random.seed(42)  # Deterministic seed

    if reset:
        print("[!] Resetting database schema (dropping and recreating tables)...")
        Base.metadata.drop_all(bind=engine)
        Base.metadata.create_all(bind=engine)
        print("[+] Schema created successfully.")

    db: Session = SessionLocal()

    try:
        # Check existing records
        existing_cust_count = db.query(Customer).count()
        if existing_cust_count > 0 and not reset:
            print(f"[*] Database already contains {existing_cust_count} customers. Skipping seed (use --reset to recreate).")
            return

        print("\n--- Starting FlowOps Relational Database Seeding ---")

        # ----------------------------------------------------
        # 1. Seed Services (20 Records)
        # ----------------------------------------------------
        services: list[Service] = []
        for name, cat, desc, price, duration in SERVICES_CATALOG:
            srv = Service(
                service_name=name,
                category=cat,
                description=desc,
                price=price,
                estimated_duration_minutes=duration,
                status="Active",
                created_at=datetime(2026, 8, 1, 9, 0),
            )
            db.add(srv)
            services.append(srv)

        db.flush()
        print(f"[+] Seeded {len(services)} Services.")

        # ----------------------------------------------------
        # 2. Seed Customers (150 Records)
        # ----------------------------------------------------
        customers: list[Customer] = []
        generated_emails = set()

        for i in range(1, 151):
            is_male = (i % 2 == 1)
            first_name = random.choice(FIRST_NAMES_MALE if is_male else FIRST_NAMES_FEMALE)
            last_name = random.choice(LAST_NAMES)
            full_name = f"{first_name} {last_name}"

            # Create clean unique email
            clean_email_base = f"{first_name.lower()}.{last_name.lower()}{i}"
            email = f"{clean_email_base}@gmail.com"
            generated_emails.add(email)

            area, city = random.choice(LAHORE_AREAS)
            street_no = random.randint(1, 45)
            house_no = random.randint(1, 180)
            address = f"House {house_no}, Street {street_no}, {area}"
            phone = f"03{random.randint(0, 4)}{random.randint(1, 9)}-{random.randint(1000000, 9999999)}"
            status = "Active" if i <= 140 else "Inactive"

            created_date = datetime(2026, 8, 1) + timedelta(days=random.randint(0, 70), hours=random.randint(8, 18))

            c = Customer(
                full_name=full_name,
                email=email,
                phone=phone,
                address=address,
                city=city,
                status=status,
                created_at=created_date,
            )
            db.add(c)
            customers.append(c)

        db.flush()
        print(f"[+] Seeded {len(customers)} Customers.")

        # ----------------------------------------------------
        # 3. Seed Employees (30 Records)
        # ----------------------------------------------------
        employees: list[Employee] = []
        avail_options = ["Available", "Available", "Available", "Busy", "On Leave"]

        for i in range(1, 31):
            first_name = random.choice(FIRST_NAMES_MALE)
            last_name = random.choice(LAST_NAMES)
            full_name = f"{first_name} {last_name}"
            email = f"{first_name.lower()}.tech{i}@flowops.pk"
            phone = f"03{random.randint(0, 3)}2-{random.randint(2000000, 8999999)}"
            spec_title, job_title, _ = random.choice(EMPLOYEE_SPECIALIZATIONS)
            avail = random.choice(avail_options)
            joining_date = date(2025, 1, 1) + timedelta(days=random.randint(0, 500))

            area, city = random.choice(LAHORE_AREAS)
            emp = Employee(
                full_name=full_name,
                email=email,
                phone=phone,
                specialization=spec_title,
                job_title=job_title,
                employment_type="Full-time",
                joining_date=joining_date,
                availability=avail,
                address=f"St. {random.randint(1, 20)}, {area}, {city}",
                notes=f"Certified technician with verified background check. Tools assigned: Set #{i}.",
                created_at=datetime(2026, 7, 15, 10, 0),
            )
            db.add(emp)
            employees.append(emp)

        db.flush()
        print(f"[+] Seeded {len(employees)} Employees.")

        # ----------------------------------------------------
        # 4. Seed Bookings (200 Records)
        # Dates range from Aug 2026 to Nov 2026 (Past, Today: 2026-10-21, Future)
        # ----------------------------------------------------
        bookings: list[Booking] = []
        today_ref = date(2026, 10, 21)
        time_slots = [
            "09:00 AM", "10:00 AM", "11:00 AM", "11:30 AM",
            "01:00 PM", "02:00 PM", "02:30 PM", "03:30 PM", "04:30 PM", "05:00 PM"
        ]

        special_instructions_pool = [
            "Please ring the side entrance bell. Unit is located on 2nd floor.",
            "Water supply motor is on the rear roof terrace.",
            "Guard at barrier gate will guide you to our bungalow.",
            "Please call 10 minutes prior to arrival so pets can be leashed.",
            "Bring an extension ladder for high ceiling access.",
            None, None, None,
        ]

        for i in range(1, 201):
            customer = random.choice(customers)
            service = random.choice(services)

            # Distribute dates:
            # 120 past dates (Aug 10 - Oct 20, 2026) -> Completed (100) or Cancelled (20)
            # 20 today dates (Oct 21, 2026) -> Confirmed (12) or In Progress (8)
            # 60 future dates (Oct 22 - Nov 15, 2026) -> Confirmed (40) or Pending (20)
            if i <= 100:
                booking_date = today_ref - timedelta(days=random.randint(2, 70))
                booking_status = "Completed"
            elif i <= 120:
                booking_date = today_ref - timedelta(days=random.randint(1, 50))
                booking_status = "Cancelled"
            elif i <= 140:
                booking_date = today_ref
                booking_status = random.choice(["Confirmed", "In Progress"])
            elif i <= 180:
                booking_date = today_ref + timedelta(days=random.randint(1, 20))
                booking_status = "Confirmed"
            else:
                booking_date = today_ref + timedelta(days=random.randint(1, 25))
                booking_status = "Pending"

            booking_time = random.choice(time_slots)
            instructions = random.choice(special_instructions_pool)

            created_time = datetime.combine(booking_date - timedelta(days=random.randint(1, 5)), datetime.min.time()) + timedelta(hours=random.randint(8, 18))

            b = Booking(
                customer_id=customer.customer_id,
                service_id=service.service_id,
                booking_date=booking_date,
                booking_time=booking_time,
                service_address=customer.address,
                special_instructions=instructions,
                total_amount=service.price,  # Snapshot
                status=booking_status,
                created_at=created_time,
            )
            db.add(b)
            bookings.append(b)

        db.flush()
        print(f"[+] Seeded {len(bookings)} Bookings.")

        # ----------------------------------------------------
        # 5. Seed Tasks (250 Records)
        # Every task belongs to a booking, optionally assigned to an employee
        # ----------------------------------------------------
        tasks: list[Task] = []
        task_verbs = [
            "Inspect and isolate electrical feed", "Pressure check piping",
            "Disinfect water reservoir chamber", "Scrub floor tile grouting",
            "Replace worn capacitor", "Test cooling performance and airflow",
            "Check motor windings and bearings", "Apply chemical spray treatment",
            "Verify thermostat calibration", "Final safety inspection and sign-off"
        ]

        # Ensure at least 1 task for first 180 bookings, plus secondary tasks to reach 250
        for i, booking in enumerate(bookings):
            # Determine task status based on booking status
            if booking.status == "Completed":
                t_status = "Completed"
            elif booking.status in ["In Progress", "Confirmed"]:
                t_status = random.choice(["In Progress", "Pending"])
            else:
                t_status = "Pending"

            emp = random.choice(employees) if booking.status != "Cancelled" else None
            prio = random.choice(["Low", "Medium", "High"])

            t = Task(
                booking_id=booking.booking_id,
                employee_id=emp.employee_id if emp else None,
                title=f"{random.choice(task_verbs)} - {booking.service.service_name}",
                description=f"Standard protocol task for Booking #{booking.booking_id} at {booking.service_address}.",
                priority=prio,
                status=t_status,
                due_date=booking.booking_date,
                created_at=booking.created_at,
            )
            db.add(t)
            tasks.append(t)

        # Add 50 more multi-step subtasks to reach 250
        for i in range(50):
            booking = random.choice(bookings[:100])  # pick from completed or active
            t_status = "Completed" if booking.status == "Completed" else "In Progress"
            emp = random.choice(employees)
            t = Task(
                booking_id=booking.booking_id,
                employee_id=emp.employee_id,
                title=f"Secondary quality check: {booking.service.service_name}",
                description=f"Post-service inspection and customer satisfaction review for Booking #{booking.booking_id}.",
                priority="Medium",
                status=t_status,
                due_date=booking.booking_date,
                created_at=booking.created_at,
            )
            db.add(t)
            tasks.append(t)

        db.flush()
        print(f"[+] Seeded {len(tasks)} Tasks.")

        # ----------------------------------------------------
        # 6. Seed Payments (150 Records)
        # Payments linked to bookings (100 completed get Paid, others get Pending/Partial)
        # ----------------------------------------------------
        payments: list[Payment] = []
        payment_methods = ["Cash", "Bank Transfer", "Card"]

        for i, booking in enumerate(bookings):
            if len(payments) >= 150:
                break

            if booking.status == "Completed":
                # Realized paid payment
                pay_status = "Paid"
                pay_date = datetime.combine(booking.booking_date, datetime.min.time()) + timedelta(hours=14)
                ref = f"TXN-PKR-{booking.booking_id:04d}-{random.randint(100, 999)}"
            elif booking.status in ["Confirmed", "In Progress"]:
                pay_status = random.choice(["Paid", "Pending"])
                pay_date = datetime.combine(booking.booking_date, datetime.min.time()) + timedelta(hours=10) if pay_status == "Paid" else None
                ref = f"TXN-PKR-{booking.booking_id:04d}-{random.randint(100, 999)}" if pay_status == "Paid" else None
            else:
                continue

            method = random.choice(payment_methods)
            p = Payment(
                booking_id=booking.booking_id,
                amount=booking.total_amount,
                payment_method=method,
                payment_status=pay_status,
                transaction_reference=ref,
                payment_date=pay_date,
                created_at=booking.created_at,
            )
            db.add(p)
            payments.append(p)

        db.flush()
        print(f"[+] Seeded {len(payments)} Payments.")

        # ----------------------------------------------------
        # 7. Seed Reviews (70 Records)
        # Strictly for Completed bookings; customer_id matches booking customer_id
        # ----------------------------------------------------
        reviews: list[Review] = []
        completed_bookings = [b for b in bookings if b.status == "Completed"]
        random.shuffle(completed_bookings)

        for b in completed_bookings[:70]:
            is_positive = (random.random() < 0.85)
            rating = random.randint(4, 5) if is_positive else random.randint(2, 3)
            comment = random.choice(POSITIVE_REVIEWS) if is_positive else random.choice(CRITICAL_REVIEWS)

            r = Review(
                booking_id=b.booking_id,
                customer_id=b.customer_id,  # Strictly matching
                rating=rating,
                comment=comment,
                created_at=datetime.combine(b.booking_date, datetime.min.time()) + timedelta(days=random.randint(1, 3)),
            )
            db.add(r)
            reviews.append(r)

        db.flush()
        print(f"[+] Seeded {len(reviews)} Reviews.")

        db.commit()

        total_records = len(customers) + len(services) + len(employees) + len(bookings) + len(tasks) + len(payments) + len(reviews)
        print("\n==================================================")
        print("FlowOps Database Seeding Completed Successfully!")
        print(f"  Customers:  {len(customers)}")
        print(f"  Services:   {len(services)}")
        print(f"  Employees:  {len(employees)}")
        print(f"  Bookings:   {len(bookings)}")
        print(f"  Tasks:      {len(tasks)}")
        print(f"  Payments:   {len(payments)}")
        print(f"  Reviews:    {len(reviews)}")
        print(f"  TOTAL:      {total_records} records (Target: >= 870)")
        print("==================================================")

    except Exception as e:
        db.rollback()
        print(f"[!] Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    reset_flag = "--reset" in sys.argv
    seed_database(reset=reset_flag)
