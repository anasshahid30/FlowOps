# FlowOps — Entity-Relationship Diagram

This ER diagram reflects the actual MySQL schema defined in [schema.sql](file:///Users/mac/Documents/flowops/database/schema.sql) (`flowops_db`, InnoDB, `utf8mb4`).

```mermaid
erDiagram
    customers {
        INT customer_id PK
        VARCHAR full_name
        VARCHAR email UK
        VARCHAR phone
        VARCHAR address
        VARCHAR city
        ENUM status
        DATETIME created_at
        DATETIME updated_at
    }

    services {
        INT service_id PK
        VARCHAR service_name UK
        VARCHAR category
        TEXT description
        DECIMAL price
        INT estimated_duration_minutes
        ENUM status
        DATETIME created_at
        DATETIME updated_at
    }

    employees {
        INT employee_id PK
        VARCHAR full_name
        VARCHAR email UK
        VARCHAR phone
        VARCHAR specialization
        VARCHAR job_title
        VARCHAR employment_type
        DATE joining_date
        ENUM availability
        VARCHAR address
        TEXT notes
        DATETIME created_at
        DATETIME updated_at
    }

    bookings {
        INT booking_id PK
        INT customer_id FK
        INT service_id FK
        DATE booking_date
        VARCHAR booking_time
        VARCHAR service_address
        TEXT special_instructions
        DECIMAL total_amount
        ENUM status
        DATETIME created_at
        DATETIME updated_at
    }

    tasks {
        INT task_id PK
        INT booking_id FK
        INT employee_id FK "NULLABLE (ON DELETE SET NULL)"
        VARCHAR title
        TEXT description
        ENUM priority
        ENUM status
        DATE due_date
        DATETIME created_at
        DATETIME updated_at
    }

    payments {
        INT payment_id PK
        INT booking_id FK
        DECIMAL amount
        ENUM payment_method
        ENUM payment_status
        VARCHAR transaction_reference
        DATETIME payment_date
        DATETIME created_at
    }

    reviews {
        INT review_id PK
        INT booking_id FK "UNIQUE (1:0..1)"
        INT customer_id FK
        INT rating "CHECK 1..5"
        TEXT comment
        DATETIME created_at
    }

    customers ||--o{ bookings : "places (1:N)"
    services ||--o{ bookings : "booked in (1:N)"
    bookings ||--o{ tasks : "generates (1:N)"
    employees |o--o{ tasks : "assigned to (0..1:N)"
    bookings ||--o{ payments : "settled by (1:N)"
    bookings ||--o| reviews : "reviewed once (1:0..1)"
    customers ||--o{ reviews : "writes (1:N)"
```

## Key Relationships & Constraints

- **Primary Keys (`PK`)**: Every table uses an `INT AUTO_INCREMENT` surrogate primary key (`customer_id`, `service_id`, `employee_id`, `booking_id`, `task_id`, `payment_id`, `review_id`).
- **Unique Constraints (`UK`)**:
  - `customers.email` — prevents duplicate customer emails.
  - `services.service_name` — prevents duplicate service names.
  - `employees.email` — prevents duplicate employee emails.
  - `reviews.booking_id` — enforces at most **one** review per booking (`1:0..1`).
- **Foreign Keys (`FK`) & Referential Integrity**:
  - `bookings.customer_id -> customers.customer_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
  - `bookings.service_id -> services.service_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
  - `tasks.booking_id -> bookings.booking_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
  - `tasks.employee_id -> employees.employee_id` (`ON DELETE SET NULL`, `ON UPDATE CASCADE`) — optional assignment; supports unassigned tasks.
  - `payments.booking_id -> bookings.booking_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
  - `reviews.booking_id -> bookings.booking_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
  - `reviews.customer_id -> customers.customer_id` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)
