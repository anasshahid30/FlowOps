-- ============================================================
-- FlowOps — Service Business Management & Automation System
-- Demonstration SQL Queries for DBMS Semester Presentation
-- Target Database: flowops_db (MySQL 8.x)
-- ============================================================

USE `flowops_db`;

-- ------------------------------------------------------------
-- Query 1: Basic SELECT
-- Retrieve all active services with their current pricing and duration
-- ------------------------------------------------------------
SELECT 
    service_id, 
    service_name, 
    category, 
    price, 
    estimated_duration_minutes, 
    status
FROM services
WHERE status = 'Active';

-- ------------------------------------------------------------
-- Query 2: WHERE Filter
-- Find all customers residing in DHA Phase 5 or Gulberg areas
-- ------------------------------------------------------------
SELECT 
    customer_id, 
    full_name, 
    phone, 
    email, 
    address, 
    city
FROM customers
WHERE address LIKE '%DHA%' OR address LIKE '%Gulberg%'
ORDER BY full_name ASC;

-- ------------------------------------------------------------
-- Query 3: ORDER BY
-- List top 10 highest-value bookings scheduled in descending order
-- ------------------------------------------------------------
SELECT 
    booking_id, 
    customer_id, 
    booking_date, 
    booking_time, 
    total_amount, 
    status
FROM bookings
ORDER BY total_amount DESC, booking_date DESC
LIMIT 10;

-- ------------------------------------------------------------
-- Query 4: INNER JOIN
-- Join Bookings with Customers and Services to view full appointment details
-- ------------------------------------------------------------
SELECT 
    b.booking_id,
    c.full_name AS customer_name,
    c.phone AS customer_phone,
    s.service_name,
    s.category,
    b.booking_date,
    b.booking_time,
    b.total_amount,
    b.status
FROM bookings b
INNER JOIN customers c ON b.customer_id = c.customer_id
INNER JOIN services s ON b.service_id = s.service_id
WHERE b.status = 'Confirmed'
ORDER BY b.booking_date ASC;

-- ------------------------------------------------------------
-- Query 5: LEFT JOIN
-- Identify all employees and their currently assigned active tasks
-- (Includes available employees who do not have an active task assigned)
-- ------------------------------------------------------------
SELECT 
    e.employee_id,
    e.full_name AS employee_name,
    e.specialization,
    e.availability,
    t.task_id,
    t.title AS task_title,
    t.priority,
    t.status AS task_status
FROM employees e
LEFT JOIN tasks t ON e.employee_id = t.employee_id AND t.status != 'Completed'
ORDER BY e.availability ASC, e.full_name ASC;

-- ------------------------------------------------------------
-- Query 6: GROUP BY with COUNT
-- Count bookings grouped by category and booking status
-- ------------------------------------------------------------
SELECT 
    s.category,
    b.status AS booking_status,
    COUNT(b.booking_id) AS total_bookings
FROM bookings b
INNER JOIN services s ON b.service_id = s.service_id
GROUP BY s.category, b.status
ORDER BY s.category, total_bookings DESC;

-- ------------------------------------------------------------
-- Query 7: SUM Aggregation
-- Calculate total realized (paid) revenue versus pending receivables
-- ------------------------------------------------------------
SELECT 
    p.payment_status,
    COUNT(p.payment_id) AS payment_count,
    SUM(p.amount) AS total_amount_pkr
FROM payments p
GROUP BY p.payment_status;

-- ------------------------------------------------------------
-- Query 8: AVG Aggregation
-- Compute average customer review rating and total reviews per service
-- ------------------------------------------------------------
SELECT 
    s.service_id,
    s.service_name,
    COUNT(r.review_id) AS total_reviews,
    ROUND(AVG(r.rating), 2) AS average_rating
FROM services s
INNER JOIN bookings b ON s.service_id = b.service_id
INNER JOIN reviews r ON b.booking_id = r.booking_id
GROUP BY s.service_id, s.service_name
ORDER BY average_rating DESC;

-- ------------------------------------------------------------
-- Query 9: HAVING Clause
-- Find frequent customers who have made more than 2 bookings
-- ------------------------------------------------------------
SELECT 
    c.customer_id,
    c.full_name,
    c.phone,
    COUNT(b.booking_id) AS booking_count,
    SUM(b.total_amount) AS total_spent_pkr
FROM customers c
INNER JOIN bookings b ON c.customer_id = b.customer_id
WHERE b.status != 'Cancelled'
GROUP BY c.customer_id, c.full_name, c.phone
HAVING COUNT(b.booking_id) >= 2
ORDER BY booking_count DESC, total_spent_pkr DESC;

-- ------------------------------------------------------------
-- Query 10: Subquery (Correlated/Scalar)
-- Find bookings whose total amount is strictly above the average booking amount
-- ------------------------------------------------------------
SELECT 
    b.booking_id,
    b.customer_id,
    b.service_id,
    b.total_amount,
    b.booking_date,
    b.status
FROM bookings b
WHERE b.total_amount > (
    SELECT AVG(total_amount) FROM bookings WHERE status != 'Cancelled'
)
ORDER BY b.total_amount DESC;

-- ------------------------------------------------------------
-- Query 11: Multi-Table JOIN (4 Tables)
-- Full audit trail linking customer, booking, tasks, and assigned technician
-- ------------------------------------------------------------
SELECT 
    b.booking_id,
    c.full_name AS customer_name,
    b.service_address,
    t.task_id,
    t.title AS task_name,
    t.status AS task_status,
    COALESCE(e.full_name, 'Unassigned') AS technician_name,
    COALESCE(e.phone, 'N/A') AS technician_phone
FROM bookings b
INNER JOIN customers c ON b.customer_id = c.customer_id
INNER JOIN tasks t ON b.booking_id = t.booking_id
LEFT JOIN employees e ON t.employee_id = e.employee_id
ORDER BY b.booking_id DESC;

-- ------------------------------------------------------------
-- Query 12: Customer Complete Booking & Payment History
-- Detailed statement for a specific customer (e.g. Customer #1)
-- ------------------------------------------------------------
SELECT 
    b.booking_id,
    s.service_name,
    b.booking_date,
    b.total_amount,
    b.status AS booking_status,
    p.payment_id,
    p.amount AS payment_amount,
    p.payment_method,
    p.payment_status
FROM bookings b
INNER JOIN services s ON b.service_id = s.service_id
LEFT JOIN payments p ON b.booking_id = p.booking_id
WHERE b.customer_id = 1
ORDER BY b.booking_date DESC;

-- ------------------------------------------------------------
-- Query 13: Employee Workload Analysis
-- Summary of task assignments per employee by priority
-- ------------------------------------------------------------
SELECT 
    e.employee_id,
    e.full_name AS employee_name,
    e.specialization,
    COUNT(t.task_id) AS total_assigned_tasks,
    SUM(CASE WHEN t.priority = 'High' THEN 1 ELSE 0 END) AS high_priority_tasks,
    SUM(CASE WHEN t.status = 'Completed' THEN 1 ELSE 0 END) AS completed_tasks,
    SUM(CASE WHEN t.status != 'Completed' THEN 1 ELSE 0 END) AS pending_tasks
FROM employees e
LEFT JOIN tasks t ON e.employee_id = t.employee_id
GROUP BY e.employee_id, e.full_name, e.specialization
ORDER BY pending_tasks DESC;

-- ------------------------------------------------------------
-- Query 14: Monthly Revenue Breakdown
-- Aggregate realized revenue per month from successfully paid payments
-- ------------------------------------------------------------
SELECT 
    DATE_FORMAT(p.payment_date, '%Y-%m') AS revenue_month,
    COUNT(p.payment_id) AS transaction_count,
    SUM(p.amount) AS total_realized_revenue_pkr
FROM payments p
WHERE p.payment_status = 'Paid' AND p.payment_date IS NOT NULL
GROUP BY DATE_FORMAT(p.payment_date, '%Y-%m')
ORDER BY revenue_month DESC;

-- ------------------------------------------------------------
-- Query 15: Review Eligibility & Customer Feedback Audit
-- Identifies completed bookings and verifies whether review exists
-- ------------------------------------------------------------
SELECT 
    b.booking_id,
    c.full_name AS customer_name,
    s.service_name,
    b.booking_date,
    r.review_id,
    r.rating,
    r.comment,
    CASE 
        WHEN r.review_id IS NOT NULL THEN 'Reviewed'
        WHEN b.status = 'Completed' THEN 'Eligible for Review'
        ELSE 'Ineligible (Not Completed)'
    END AS review_eligibility_status
FROM bookings b
INNER JOIN customers c ON b.customer_id = c.customer_id
INNER JOIN services s ON b.service_id = s.service_id
LEFT JOIN reviews r ON b.booking_id = r.booking_id
WHERE b.status = 'Completed'
ORDER BY b.booking_date DESC
LIMIT 20;


-- ------------------------------------------------------------
-- Query 16: DISTINCT
-- List distinct service categories and customer cities with active bookings
-- ------------------------------------------------------------
SELECT DISTINCT
    s.category AS service_category,
    c.city AS customer_city
FROM bookings b
INNER JOIN services s ON b.service_id = s.service_id
INNER JOIN customers c ON b.customer_id = c.customer_id
WHERE b.status != 'Cancelled'
ORDER BY s.category ASC, c.city ASC;
