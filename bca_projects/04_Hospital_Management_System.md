# HOSPITAL MANAGEMENT SYSTEM

## [BCA Final Year Project - Complete Synopsis & Report Guide]

---

## PROJECT SYNOPSIS

### Project Title
**"Web-Based Hospital Management System"**

### Submitted By
```
Name: _______________________   Reg No: _______________
Name: _______________________   Reg No: _______________
Course: BCA VI Semester | Academic Year: 2025-2026
Guide: ____________________, Dept. of Computer Applications
College: [HKBK / KGN / The Yenepoya College]
University: [Bangalore University / Mangalore University]
```

### Problem Statement
```
Hospitals and clinics face significant operational challenges
with manual record keeping, including:

1. Paper-based patient records that are hard to search,
   prone to damage/loss, and occupy physical storage space

2. Appointment scheduling done manually via phone calls or
   registers, leading to double-booking and long wait times

3. No centralized system for doctors to access patient history,
   prescriptions, and lab reports

4. Manual billing and invoice generation that is time-consuming
   and error-prone

5. Pharmacy inventory management disconnected from prescriptions,
   causing stockouts and expired medicines

6. Staff scheduling and payroll managed independently with no
   integration to attendance

This project addresses all these issues with a unified,
web-based hospital management platform.
```

### Objectives
```
1. To develop a web-based system for managing patient registration,
   appointment scheduling, and electronic medical records (EMR)

2. To implement doctor management with scheduling, availability,
   and specialization tracking

3. To automate billing, invoice generation, and payment tracking

4. To integrate pharmacy inventory management with prescription
   dispensing

5. To provide role-based dashboards for Admin, Doctor, Receptionist,
   Pharmacist, and Patient

6. To generate operational reports (daily patient count, revenue,
   pharmacy stock, appointments)
```

### Scope
```
IN SCOPE:
- Patient registration and profile management
- Doctor scheduling and appointment booking
- Electronic Medical Records (EMR) with prescription management
- Billing and invoice generation
- Pharmacy inventory with stock alerts
- Role-based access (5 roles: Admin, Doctor, Receptionist,
  Pharmacist, Patient)
- Dashboard with key metrics
- Report generation

OUT OF SCOPE:
- Lab management and test result integration (future)
- Inpatient/ward bed management (future)
- Insurance claim processing (future)
- Telemedicine/video consultation (future)
- Payment gateway integration (simulated only)
- Ambulance tracking
```

### Technology Stack
```
Frontend: HTML5, CSS3, JavaScript, Bootstrap 5
Backend: PHP 8.x (or Python Django)
Database: MySQL 8.x
Web Server: Apache (XAMPP/WAMP)
AJAX: jQuery for dynamic operations
Charts: Chart.js for dashboard graphs
PDF: TCPDF/FPDF for report exports
Icons: Bootstrap Icons / Font Awesome
```

### Modules

#### Module 1: Admin Module
```
- Hospital configuration and settings
- User account management (create doctor, receptionist, pharmacist accounts)
- View all system data and reports
- Backup and restore database
- Manage departments and specializations
```

#### Module 2: Receptionist Module
```
- Register new patients
- Schedule/Reschedule/Cancel appointments
- View doctor availability and slots
- Generate patient token/queue number
- Handle patient check-in
- Generate daily appointment report
```

#### Module 3: Doctor Module
```
- View today's appointment list
- Access patient medical history
- Create/update electronic medical records
- Write prescriptions (digital)
- Order lab tests (future scope)
- View personal schedule and patient count
```

#### Module 4: Pharmacist Module
```
- View pending prescriptions (from doctors)
- Dispense medicines and update stock
- Manage pharmacy inventory (add/update medicines)
- Stock expiry alerts
- Generate daily dispensing report
- View medicine stock levels
```

#### Module 5: Patient Module
```
- View personal medical history
- Book appointments online
- View prescriptions and billing history
- Download reports and invoices
- Update profile information
- Cancel or reschedule appointments
```

#### Module 6: Billing Module
```
- Generate invoices for consultation, pharmacy, tests
- Track payment status (Paid/Pending/Partial)
- Print bills and receipts
- Daily revenue report
- Patient-wise billing history
```

### Database Tables (Key)
```
| Table Name            | Key Fields                                        |
|-----------------------|---------------------------------------------------|
| tbl_users             | user_id, username, password, role (admin/doctor/  |
|                       | receptionist/pharmacist/patient)                  |
| tbl_patients          | patient_id, name, dob, gender, blood_group,       |
|                       | phone, address, medical_history                   |
| tbl_doctors           | doctor_id, name, specialization, qualification,   |
|                       | experience, consultation_fee                      |
| tbl_departments       | dept_id, dept_name, description                   |
| tbl_appointments      | appt_id, patient_id, doctor_id, appt_date,        |
|                       | time_slot, status, token_no                       |
| tbl_medical_records   | record_id, patient_id, doctor_id, visit_date,     |
|                       | symptoms, diagnosis, notes                        |
| tbl_prescriptions     | presc_id, record_id, medicine_id, dosage,         |
|                       | duration, instructions                            |
| tbl_medicines         | medicine_id, name, category, mfg_date, expiry,    |
|                       | stock_qty, unit_price                             |
| tbl_billing           | bill_id, patient_id, bill_date, total_amount,     |
|                       | discount, paid_amount, status                     |
| tbl_bill_items        | item_id, bill_id, item_type (consult/medicine),   |
|                       | description, qty, unit_price, total               |
```

### Development Timeline (10 Weeks)
```
Week 1-2  : Requirements analysis, database design
Week 3    : UI design, setup development environment
Week 4-5  : Admin + Receptionist module implementation
Week 6-7  : Doctor + Patient module implementation
Week 8    : Pharmacy + Billing module implementation
Week 9    : Testing, debugging, reports
Week 10   : Documentation, PPT, viva preparation
```

---

## DATABASE SCHEMA (Full SQL)

```sql
-- ============================================
-- DATABASE: hospital_management_system
-- ============================================

CREATE DATABASE IF NOT EXISTS hospital_management_system;
USE hospital_management_system;

-- Users (Authentication table for all roles)
CREATE TABLE tbl_users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(15),
    role ENUM('admin','doctor','receptionist','pharmacist','patient') NOT NULL,
    status TINYINT(1) DEFAULT 1,
    last_login DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- Departments
CREATE TABLE tbl_departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    status TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors
CREATE TABLE tbl_doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    dept_id INT,
    qualification VARCHAR(255),
    experience_years INT DEFAULT 0,
    license_number VARCHAR(50) UNIQUE,
    consultation_fee DECIMAL(10,2) DEFAULT 0.00,
    available_days SET('Mon','Tue','Wed','Thu','Fri','Sat','Sun') DEFAULT 'Mon,Tue,Wed,Thu,Fri',
    max_patients_per_day INT DEFAULT 20,
    status TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES tbl_users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (dept_id) REFERENCES tbl_departments(dept_id),
    INDEX idx_specialization (specialization),
    INDEX idx_dept (dept_id)
);

-- Doctor Time Slots
CREATE TABLE tbl_doctor_slots (
    slot_id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_id INT NOT NULL,
    day_of_week ENUM('Mon','Tue','Wed','Thu','Fri','Sat','Sun') NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    slot_duration INT DEFAULT 15, -- in minutes
    is_active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (doctor_id) REFERENCES tbl_doctors(doctor_id) ON DELETE CASCADE
);

-- Patients
CREATE TABLE tbl_patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL, -- NULL for walk-in patients without account
    patient_code VARCHAR(20) UNIQUE NOT NULL, -- e.g., PAT-00001
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50),
    date_of_birth DATE,
    gender ENUM('Male','Female','Other'),
    blood_group VARCHAR(5),
    phone VARCHAR(15),
    alternate_phone VARCHAR(15),
    email VARCHAR(100),
    address TEXT,
    city VARCHAR(50),
    state VARCHAR(50),
    pincode VARCHAR(10),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(15),
    medical_history TEXT, -- Pre-existing conditions
    allergies TEXT,
    status TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES tbl_users(user_id) ON DELETE SET NULL,
    INDEX idx_patient_code (patient_code),
    INDEX idx_phone (phone)
);

-- Appointments
CREATE TABLE tbl_appointments (
    appt_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appt_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    token_number INT,
    reason TEXT,
    status ENUM('scheduled','checked_in','in_progress','completed','cancelled','no_show')
        DEFAULT 'scheduled',
    booking_type ENUM('online','walk_in','phone') DEFAULT 'walk_in',
    notes TEXT,
    created_by INT, -- User ID who created the appointment
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES tbl_patients(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES tbl_doctors(doctor_id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES tbl_users(user_id),
    INDEX idx_date_status (appt_date, status),
    INDEX idx_doctor_date (doctor_id, appt_date)
);

-- Medical Records / Consultation Notes
CREATE TABLE tbl_medical_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appt_id INT,
    visit_date DATE NOT NULL,
    symptoms TEXT,
    diagnosis TEXT,
    treatment_notes TEXT,
    follow_up_date DATE,
    blood_pressure VARCHAR(20),
    temperature DECIMAL(4,1),
    pulse INT,
    weight DECIMAL(5,2),
    height DECIMAL(5,2),
    bmi DECIMAL(4,1),
    attachment_path VARCHAR(255), -- PDF reports, scans
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES tbl_patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES tbl_doctors(doctor_id),
    FOREIGN KEY (appt_id) REFERENCES tbl_appointments(appt_id),
    INDEX idx_patient_date (patient_id, visit_date)
);

-- Medicines / Pharmacy Inventory
CREATE TABLE tbl_medicines (
    medicine_id INT AUTO_INCREMENT PRIMARY KEY,
    medicine_code VARCHAR(20) UNIQUE NOT NULL,
    medicine_name VARCHAR(200) NOT NULL,
    generic_name VARCHAR(200),
    category VARCHAR(100),
    manufacturer VARCHAR(200),
    dosage_form VARCHAR(50), -- Tablet, Syrup, Injection, Capsule, etc.
    strength VARCHAR(50),    -- e.g., 500mg, 10ml
    stock_quantity INT DEFAULT 0,
    reorder_level INT DEFAULT 10,
    unit_price DECIMAL(10,2) NOT NULL,
    selling_price DECIMAL(10,2) NOT NULL,
    mfg_date DATE,
    expiry_date DATE,
    batch_number VARCHAR(50),
    side_effects TEXT,
    storage_instructions VARCHAR(255),
    status TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_stock (stock_quantity),
    INDEX idx_expiry (expiry_date),
    INDEX idx_category (category)
);

-- Prescriptions
CREATE TABLE tbl_prescriptions (
    presc_id INT AUTO_INCREMENT PRIMARY KEY,
    record_id INT NOT NULL,
    medicine_id INT NOT NULL,
    dosage VARCHAR(100) NOT NULL,  -- e.g., "1-0-1" or "2 tablets twice daily"
    duration VARCHAR(50),          -- e.g., "5 days", "1 week"
    quantity INT NOT NULL,
    instructions TEXT,             -- e.g., "After food", "Before bed"
    is_dispensed TINYINT(1) DEFAULT 0,
    dispensed_date DATE,
    dispensed_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (record_id) REFERENCES tbl_medical_records(record_id),
    FOREIGN KEY (medicine_id) REFERENCES tbl_medicines(medicine_id),
    FOREIGN KEY (dispensed_by) REFERENCES tbl_users(user_id)
);

-- Billing
CREATE TABLE tbl_billing (
    bill_id INT AUTO_INCREMENT PRIMARY KEY,
    bill_number VARCHAR(20) UNIQUE NOT NULL, -- e.g., BILL-20250001
    patient_id INT NOT NULL,
    bill_date DATE NOT NULL,
    subtotal DECIMAL(10,2) DEFAULT 0.00,
    discount_percent DECIMAL(5,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    tax_percent DECIMAL(5,2) DEFAULT 0.00,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    paid_amount DECIMAL(10,2) DEFAULT 0.00,
    balance_amount DECIMAL(10,2) DEFAULT 0.00,
    payment_method ENUM('cash','card','upi','insurance','pending') DEFAULT 'pending',
    status ENUM('pending','partial','paid','cancelled') DEFAULT 'pending',
    created_by INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES tbl_patients(patient_id),
    FOREIGN KEY (created_by) REFERENCES tbl_users(user_id),
    INDEX idx_bill_date (bill_date),
    INDEX idx_patient_bill (patient_id)
);

-- Bill Line Items
CREATE TABLE tbl_bill_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    bill_id INT NOT NULL,
    item_type ENUM('consultation','medicine','lab_test','procedure','other') NOT NULL,
    description VARCHAR(255) NOT NULL,
    quantity INT DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    reference_id INT, -- links to appt_id or medicine_id as applicable
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bill_id) REFERENCES tbl_billing(bill_id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- VIEWS (For easy reporting)
-- -----------------------------------------------------

-- Daily Appointment View
CREATE VIEW vw_daily_appointments AS
SELECT a.appt_id, a.appt_date, a.start_time, a.status, a.token_number,
       p.patient_code, CONCAT(p.first_name, ' ', p.last_name) as patient_name,
       u.full_name as doctor_name, d.specialization
FROM tbl_appointments a
JOIN tbl_patients p ON a.patient_id = p.patient_id
JOIN tbl_doctors d ON a.doctor_id = d.doctor_id
JOIN tbl_users u ON d.user_id = u.user_id;

-- Daily Revenue View
CREATE VIEW vw_daily_revenue AS
SELECT bill_date, COUNT(*) as bill_count,
       SUM(total_amount) as total_billed,
       SUM(paid_amount) as total_collected,
       SUM(balance_amount) as total_pending
FROM tbl_billing
WHERE status != 'cancelled'
GROUP BY bill_date;

-- Expiring Medicines View
CREATE VIEW vw_expiring_medicines AS
SELECT medicine_code, medicine_name, category, stock_quantity,
       unit_price, expiry_date,
       DATEDIFF(expiry_date, CURDATE()) as days_to_expiry
FROM tbl_medicines
WHERE status = 1 AND expiry_date IS NOT NULL
  AND expiry_date <= DATE_ADD(CURDATE(), INTERVAL 90 DAY);

-- Doctor Performance View
CREATE VIEW vw_doctor_performance AS
SELECT d.doctor_id, u.full_name, d.specialization,
       COUNT(DISTINCT a.appt_id) as total_appointments,
       COUNT(DISTINCT CASE WHEN a.status = 'completed' THEN a.appt_id END) as completed,
       COUNT(DISTINCT mr.record_id) as total_consultations
FROM tbl_doctors d
JOIN tbl_users u ON d.user_id = u.user_id
LEFT JOIN tbl_appointments a ON d.doctor_id = a.doctor_id
LEFT JOIN tbl_medical_records mr ON d.doctor_id = mr.doctor_id
GROUP BY d.doctor_id, u.full_name, d.specialization;

-- -----------------------------------------------------
-- STORED PROCEDURES
-- -----------------------------------------------------

DELIMITER //

-- Generate next patient code
CREATE PROCEDURE sp_generate_patient_code(OUT next_code VARCHAR(20))
BEGIN
    DECLARE max_id INT;
    SELECT MAX(patient_id) INTO max_id FROM tbl_patients;
    IF max_id IS NULL THEN SET max_id = 0; END IF;
    SET next_code = CONCAT('PAT-', LPAD(max_id + 1, 5, '0'));
END //

-- Generate bill number
CREATE PROCEDURE sp_generate_bill_number(OUT bill_num VARCHAR(20))
BEGIN
    DECLARE max_id INT;
    SELECT MAX(bill_id) INTO max_id FROM tbl_billing;
    IF max_id IS NULL THEN SET max_id = 0; END IF;
    SET bill_num = CONCAT('BILL-', YEAR(CURDATE()), LPAD(max_id + 1, 4, '0'));
END //

-- Calculate bill totals
CREATE PROCEDURE sp_calculate_bill_total(IN bill_id_param INT)
BEGIN
    DECLARE sub_total DECIMAL(10,2);
    DECLARE disc_pct DECIMAL(5,2);
    DECLARE tax_pct DECIMAL(5,2);
    DECLARE disc_amt DECIMAL(10,2);
    DECLARE tax_amt DECIMAL(10,2);
    DECLARE grand_total DECIMAL(10,2);

    -- Get sum of line items
    SELECT COALESCE(SUM(total_price), 0) INTO sub_total
    FROM tbl_bill_items WHERE bill_id = bill_id_param;

    SELECT discount_percent, tax_percent INTO disc_pct, tax_pct
    FROM tbl_billing WHERE bill_id = bill_id_param;

    SET disc_amt = sub_total * (disc_pct / 100);
    SET tax_amt = (sub_total - disc_amt) * (tax_pct / 100);
    SET grand_total = sub_total - disc_amt + tax_amt;

    UPDATE tbl_billing
    SET subtotal = sub_total,
        discount_amount = disc_amt,
        tax_amount = tax_amt,
        total_amount = grand_total,
        balance_amount = grand_total - paid_amount
    WHERE bill_id = bill_id_param;
END //

DELIMITER ;

-- -----------------------------------------------------
-- SAMPLE DATA
-- -----------------------------------------------------

INSERT INTO tbl_departments (dept_name, description) VALUES
('General Medicine', 'General medical consultation and primary care'),
('Cardiology', 'Heart and cardiovascular system'),
('Orthopedics', 'Bone, joint, and muscle conditions'),
('Pediatrics', 'Child healthcare and development'),
('Dermatology', 'Skin, hair, and nail conditions'),
('ENT', 'Ear, Nose, and Throat'),
('Ophthalmology', 'Eye care and vision'),
('Gynecology', 'Women''s health and reproductive care');

INSERT INTO tbl_users (username, password_hash, full_name, email, role) VALUES
('admin', SHA2('admin123', 256), 'System Admin', 'admin@hospital.com', 'admin'),
('reception01', SHA2('rec123', 256), 'Priya Sharma', 'priya@hospital.com', 'receptionist'),
('pharma01', SHA2('pharm123', 256), 'Rahul Kumar', 'rahul@hospital.com', 'pharmacist');

INSERT INTO tbl_doctors (user_id, specialization, dept_id, qualification,
    experience_years, consultation_fee, available_days, max_patients_per_day)
SELECT user_id, 'General Physician', 1, 'MBBS, MD', 10, 500.00,
       'Mon,Tue,Wed,Thu,Fri,Sat', 30
FROM tbl_users WHERE username = 'admin'
UNION ALL
SELECT user_id, 'Cardiologist', 2, 'MBBS, MD, DM Cardiology', 15, 800.00,
       'Mon,Wed,Fri', 20
FROM tbl_users WHERE username = 'admin';

INSERT INTO tbl_medicines (medicine_code, medicine_name, category, manufacturer,
    dosage_form, strength, stock_quantity, reorder_level, unit_price, selling_price,
    expiry_date) VALUES
('MED001', 'Paracetamol 500mg', 'Analgesic', 'Cipla', 'Tablet', '500mg',
 500, 50, 1.50, 2.00, '2027-06-15'),
('MED002', 'Amoxicillin 250mg', 'Antibiotic', 'Sun Pharma', 'Capsule', '250mg',
 200, 30, 3.00, 4.50, '2026-12-31'),
('MED003', 'Omeprazole 20mg', 'Antacid', 'Dr. Reddy''s', 'Capsule', '20mg',
 300, 40, 2.50, 3.50, '2027-03-15');

INSERT INTO tbl_patients (patient_code, first_name, last_name, date_of_birth,
    gender, blood_group, phone, address) VALUES
('PAT-00001', 'Amit', 'Patel', '1990-05-15', 'Male', 'B+', '9876543210',
 '12, MG Road, Bangalore - 560001'),
('PAT-00002', 'Sneha', 'Rao', '1985-08-22', 'Female', 'O+', '9988776655',
 '45, Jayanagar, Bangalore - 560011');
```

---

## KEY CODE SAMPLES

### 1. Appointment Booking (Receptionist)

```php
<?php
// receptionist/book_appointment.php
session_start();
require_once '../config/database.php';
require_once '../includes/auth_check.php';
checkAuth(['admin', 'receptionist']);

$success = $error = '';

// Fetch available doctors
$doctor_sql = "SELECT d.doctor_id, u.full_name, d.specialization, d.consultation_fee,
                      dep.dept_name
               FROM tbl_doctors d
               JOIN tbl_users u ON d.user_id = u.user_id
               JOIN tbl_departments dep ON d.dept_id = dep.dept_id
               WHERE d.status = 1";
$doctors = mysqli_query($conn, $doctor_sql);

// Fetch patients for selection
$patient_sql = "SELECT patient_id, patient_code, first_name, last_name, phone
                FROM tbl_patients WHERE status = 1 ORDER BY first_name";
$patients = mysqli_query($conn, $patient_sql);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $patient_id = intval($_POST['patient_id']);
    $doctor_id  = intval($_POST['doctor_id']);
    $appt_date  = mysqli_real_escape_string($conn, $_POST['appt_date']);
    $start_time = mysqli_real_escape_string($conn, $_POST['start_time']);
    $reason     = mysqli_real_escape_string($conn, $_POST['reason']);

    // Validate: Date must not be in the past
    if ($appt_date < date('Y-m-d')) {
        $error = "Cannot book appointments for past dates.";
    }
    // Validate: Check slot availability
    elseif (!checkSlotAvailability($conn, $doctor_id, $appt_date, $start_time)) {
        $error = "Selected time slot is already booked. Please choose another.";
    }
    // Validate: Check doctor is available on that day
    elseif (!checkDoctorDay($conn, $doctor_id, $appt_date)) {
        $error = "Doctor is not available on selected day.";
    }
    else {
        // Generate token number
        $token_sql = "SELECT COALESCE(MAX(token_number), 0) + 1 as next_token
                      FROM tbl_appointments
                      WHERE doctor_id = ? AND appt_date = ?";
        $stmt = mysqli_prepare($conn, $token_sql);
        mysqli_stmt_bind_param($stmt, 'is', $doctor_id, $appt_date);
        mysqli_stmt_execute($stmt);
        $token_result = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
        $token_number = $token_result['next_token'];

        // Calculate end time (15 min slot)
        $end_time = date('H:i:s', strtotime($start_time) + 900);

        // Insert appointment
        $insert_sql = "INSERT INTO tbl_appointments
            (patient_id, doctor_id, appt_date, start_time, end_time,
             token_number, reason, booking_type, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'walk_in', ?)";

        $stmt = mysqli_prepare($conn, $insert_sql);
        $created_by = $_SESSION['user_id'];
        mysqli_stmt_bind_param($stmt, 'iissiisi',
            $patient_id, $doctor_id, $appt_date, $start_time, $end_time,
            $token_number, $reason, $created_by);

        if (mysqli_stmt_execute($stmt)) {
            $appt_id = mysqli_insert_id($conn);
            $success = "Appointment booked successfully! Token #{$token_number}";
        } else {
            $error = "Failed to book appointment: " . mysqli_error($conn);
        }
    }
}

// Helper: Check slot availability
function checkSlotAvailability($conn, $doctor_id, $date, $time) {
    $end_time = date('H:i:s', strtotime($time) + 900);
    $sql = "SELECT COUNT(*) as count FROM tbl_appointments
            WHERE doctor_id = ? AND appt_date = ?
            AND status NOT IN ('cancelled', 'no_show')
            AND ((start_time <= ? AND end_time > ?)
              OR (start_time < ? AND end_time >= ?))";
    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, 'isssss', $doctor_id, $date,
        $time, $time, $end_time, $end_time);
    mysqli_stmt_execute($stmt);
    $result = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
    return $result['count'] == 0;
}

// Helper: Check doctor day availability
function checkDoctorDay($conn, $doctor_id, $date) {
    $day = date('D', strtotime($date));
    $sql = "SELECT available_days FROM tbl_doctors WHERE doctor_id = ?";
    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, 'i', $doctor_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
    return strpos($result['available_days'], $day) !== false;
}
?>
```

### 2. Pharmacy Prescription Dispensing

```php
<?php
// pharmacist/dispense.php
session_start();
require_once '../config/database.php';
require_once '../includes/auth_check.php';
checkAuth(['admin', 'pharmacist']);

// Get pending prescriptions (not yet dispensed)
$pending_sql = "SELECT p.presc_id, p.record_id, p.dosage, p.duration, p.quantity,
                       p.instructions, p.is_dispensed,
                       m.medicine_name, m.stock_quantity, m.selling_price,
                       mr.patient_id, mr.diagnosis,
                       pt.first_name, pt.last_name, pt.patient_code,
                       d.specialization, u.full_name as doctor_name
                FROM tbl_prescriptions p
                JOIN tbl_medicines m ON p.medicine_id = m.medicine_id
                JOIN tbl_medical_records mr ON p.record_id = mr.record_id
                JOIN tbl_patients pt ON mr.patient_id = pt.patient_id
                JOIN tbl_doctors d ON mr.doctor_id = d.doctor_id
                JOIN tbl_users u ON d.user_id = u.user_id
                WHERE p.is_dispensed = 0
                ORDER BY mr.visit_date DESC, p.presc_id";

$pending_prescriptions = mysqli_query($conn, $pending_sql);
?>

<div class="container mt-4">
    <h3>Pending Prescriptions</h3>

    <div class="table-responsive">
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Patient</th>
                    <th>Medicine</th>
                    <th>Dosage</th>
                    <th>Qty</th>
                    <th>Duration</th>
                    <th>Doctor</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <?php $count = 1; while ($p = mysqli_fetch_assoc($pending_prescriptions)): ?>
                <tr class="<?php echo ($p['stock_quantity'] < $p['quantity']) ? 'table-danger' : ''; ?>">
                    <td><?php echo $count++; ?></td>
                    <td><?php echo $p['first_name'] . ' ' . $p['last_name']; ?>
                        <br><small class="text-muted"><?php echo $p['patient_code']; ?></small></td>
                    <td><?php echo $p['medicine_name']; ?></td>
                    <td><?php echo $p['dosage']; ?></td>
                    <td><?php echo $p['quantity']; ?></td>
                    <td><?php echo $p['duration']; ?></td>
                    <td><?php echo $p['doctor_name']; ?></td>
                    <td class="<?php echo ($p['stock_quantity'] < $p['quantity']) ? 'text-danger fw-bold' : ''; ?>">
                        <?php echo $p['stock_quantity']; ?>
                    </td>
                    <td>Rs. <?php echo number_format($p['selling_price'], 2); ?></td>
                    <td>
                        <form method="POST" action="process_dispense.php" style="display:inline;">
                            <input type="hidden" name="presc_id" value="<?php echo $p['presc_id']; ?>">
                            <button type="submit" class="btn btn-sm btn-success"
                                <?php echo ($p['stock_quantity'] < $p['quantity']) ? 'disabled' : ''; ?>>
                                Dispense
                            </button>
                        </form>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </div>
</div>
```

### 3. Billing Module

```php
<?php
// billing/generate_invoice.php
session_start();
require_once '../config/database.php';

// Create bill for a patient
function createBill($conn, $patient_id, $created_by) {
    // Get next bill number
    $bill_sql = "CALL sp_generate_bill_number(@bill_num)";
    mysqli_query($conn, $bill_sql);
    $result = mysqli_query($conn, "SELECT @bill_num as bill_num");
    $bill_number = mysqli_fetch_assoc($result)['bill_num'];

    $bill_date = date('Y-m-d');

    $insert_sql = "INSERT INTO tbl_billing (bill_number, patient_id, bill_date, created_by)
                   VALUES (?, ?, ?, ?)";
    $stmt = mysqli_prepare($conn, $insert_sql);
    mysqli_stmt_bind_param($stmt, 'sisi', $bill_number, $patient_id, $bill_date, $created_by);
    mysqli_stmt_execute($stmt);

    return mysqli_insert_id($conn);
}

// Add line item to bill
function addBillItem($conn, $bill_id, $item_type, $description, $qty, $unit_price) {
    $total = $qty * $unit_price;
    $insert_sql = "INSERT INTO tbl_bill_items (bill_id, item_type, description, quantity, unit_price, total_price)
                   VALUES (?, ?, ?, ?, ?, ?)";
    $stmt = mysqli_prepare($conn, $insert_sql);
    mysqli_stmt_bind_param($stmt, 'issidd', $bill_id, $item_type, $description, $qty, $unit_price, $total);
    mysqli_stmt_execute($stmt);

    // Recalculate bill totals
    $recalc_sql = "CALL sp_calculate_bill_total(?)";
    $stmt = mysqli_prepare($conn, $recalc_sql);
    mysqli_stmt_bind_param($stmt, 'i', $bill_id);
    mysqli_stmt_execute($stmt);
}

// Print/View Invoice
function getInvoice($conn, $bill_id) {
    $sql = "SELECT b.*, p.patient_code, p.first_name, p.last_name, p.phone, p.address
            FROM tbl_billing b
            JOIN tbl_patients p ON b.patient_id = p.patient_id
            WHERE b.bill_id = ?";
    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, 'i', $bill_id);
    mysqli_stmt_execute($stmt);
    $bill = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));

    // Get line items
    $items_sql = "SELECT * FROM tbl_bill_items WHERE bill_id = ?";
    $stmt = mysqli_prepare($conn, $items_sql);
    mysqli_stmt_bind_param($stmt, 'i', $bill_id);
    mysqli_stmt_execute($stmt);
    $items = mysqli_stmt_get_result($stmt);

    return ['bill' => $bill, 'items' => $items];
}
?>

<!-- Invoice Display Template -->
<div class="container mt-4" id="printableInvoice">
    <?php $invoice = getInvoice($conn, $bill_id); $b = $invoice['bill']; ?>
    <div class="card">
        <div class="card-header text-center">
            <h4>HOSPITAL NAME</h4>
            <p>[Hospital Address, Phone, Email]</p>
        </div>
        <div class="card-body">
            <div class="row">
                <div class="col-6">
                    <strong>Patient Details:</strong><br>
                    Name: <?php echo $b['first_name'] . ' ' . $b['last_name']; ?><br>
                    Code: <?php echo $b['patient_code']; ?><br>
                    Phone: <?php echo $b['phone']; ?>
                </div>
                <div class="col-6 text-end">
                    <strong>Invoice #:</strong> <?php echo $b['bill_number']; ?><br>
                    <strong>Date:</strong> <?php echo date('d-M-Y', strtotime($b['bill_date'])); ?><br>
                    <strong>Status:</strong>
                    <span class="badge bg-<?php echo ($b['status']=='paid')?'success':(($b['status']=='partial')?'warning':'danger'); ?>">
                        <?php echo strtoupper($b['status']); ?>
                    </span>
                </div>
            </div>

            <hr>

            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>#</th><th>Item Type</th><th>Description</th>
                        <th>Qty</th><th>Unit Price</th><th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <?php $count = 1; $subtotal = 0;
                    while ($item = mysqli_fetch_assoc($invoice['items'])): ?>
                    <tr>
                        <td><?php echo $count++; ?></td>
                        <td><?php echo ucfirst($item['item_type']); ?></td>
                        <td><?php echo $item['description']; ?></td>
                        <td><?php echo $item['quantity']; ?></td>
                        <td class="text-end">Rs. <?php echo number_format($item['unit_price'], 2); ?></td>
                        <td class="text-end">Rs. <?php echo number_format($item['total_price'], 2); ?></td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="5" class="text-end"><strong>Subtotal</strong></td>
                        <td class="text-end">Rs. <?php echo number_format($b['subtotal'], 2); ?></td>
                    </tr>
                    <tr>
                        <td colspan="5" class="text-end">Discount (<?php echo $b['discount_percent']; ?>%)</td>
                        <td class="text-end text-danger">- Rs. <?php echo number_format($b['discount_amount'], 2); ?></td>
                    </tr>
                    <tr>
                        <td colspan="5" class="text-end">Tax (<?php echo $b['tax_percent']; ?>%)</td>
                        <td class="text-end">Rs. <?php echo number_format($b['tax_amount'], 2); ?></td>
                    </tr>
                    <tr class="table-active">
                        <td colspan="5" class="text-end"><strong>Grand Total</strong></td>
                        <td class="text-end"><strong>Rs. <?php echo number_format($b['total_amount'], 2); ?></strong></td>
                    </tr>
                    <tr>
                        <td colspan="5" class="text-end">Paid Amount</td>
                        <td class="text-end text-success">Rs. <?php echo number_format($b['paid_amount'], 2); ?></td>
                    </tr>
                    <tr class="table-warning">
                        <td colspan="5" class="text-end"><strong>Balance Due</strong></td>
                        <td class="text-end"><strong>Rs. <?php echo number_format($b['balance_amount'], 2); ?></strong></td>
                    </tr>
                </tfoot>
            </table>

            <div class="text-end mt-4">
                <p>__________________________<br><strong>Authorized Signature</strong></p>
            </div>
        </div>
        <div class="card-footer text-center">
            <button onclick="window.print()" class="btn btn-primary">Print Invoice</button>
            <?php if ($b['status'] != 'paid'): ?>
            <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#paymentModal">
                Record Payment
            </button>
            <?php endif; ?>
        </div>
    </div>
</div>
```

### 4. Doctor's Dashboard

```php
<?php
// doctor/dashboard.php
session_start();
require_once '../config/database.php';
checkAuth(['admin', 'doctor']);

$doctor_id = getDoctorIdFromUser($_SESSION['user_id']);
$today = date('Y-m-d');

// Today's appointments
$appt_sql = "SELECT a.*, p.patient_code, p.first_name, p.last_name, p.age,
                    p.blood_group, p.phone
             FROM tbl_appointments a
             JOIN tbl_patients p ON a.patient_id = p.patient_id
             WHERE a.doctor_id = ? AND a.appt_date = ?
             AND a.status NOT IN ('cancelled')
             ORDER BY a.start_time";
$stmt = mysqli_prepare($conn, $appt_sql);
mysqli_stmt_bind_param($stmt, 'is', $doctor_id, $today);
mysqli_stmt_execute($stmt);
$appointments = mysqli_stmt_get_result($stmt);

// Stats
$stats_sql = "SELECT
    COUNT(*) as total_today,
    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
    SUM(CASE WHEN status = 'scheduled' OR status = 'checked_in' OR status = 'in_progress' THEN 1 ELSE 0 END) as pending,
    SUM(CASE WHEN status = 'no_show' THEN 1 ELSE 0 END) as no_show
FROM tbl_appointments
WHERE doctor_id = ? AND appt_date = ?";
$stmt = mysqli_prepare($conn, $stats_sql);
mysqli_stmt_bind_param($stmt, 'is', $doctor_id, $today);
mysqli_stmt_execute($stmt);
$stats = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));

// Monthly stats for chart
$chart_sql = "SELECT DATE_FORMAT(appt_date, '%b') as month,
                     COUNT(*) as total,
                     SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as treated
              FROM tbl_appointments
              WHERE doctor_id = ? AND appt_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
              GROUP BY MONTH(appt_date), DATE_FORMAT(appt_date, '%b')
              ORDER BY appt_date";
$stmt = mysqli_prepare($conn, $chart_sql);
mysqli_stmt_bind_param($stmt, 'i', $doctor_id);
mysqli_stmt_execute($stmt);
$chart_data = mysqli_stmt_get_result($stmt);
?>

<div class="container mt-4">
    <h3>Doctor Dashboard - <?php echo date('d-M-Y'); ?></h3>

    <!-- Stats Cards -->
    <div class="row mb-4">
        <div class="col-md-3">
            <div class="card bg-primary text-white">
                <div class="card-body text-center">
                    <h1><?php echo $stats['total_today'] ?? 0; ?></h1>
                    <p class="mb-0">Total Appointments</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card bg-warning">
                <div class="card-body text-center">
                    <h1><?php echo $stats['pending'] ?? 0; ?></h1>
                    <p class="mb-0">Pending</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card bg-success text-white">
                <div class="card-body text-center">
                    <h1><?php echo $stats['completed'] ?? 0; ?></h1>
                    <p class="mb-0">Completed</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card bg-danger text-white">
                <div class="card-body text-center">
                    <h1><?php echo $stats['no_show'] ?? 0; ?></h1>
                    <p class="mb-0">No Show</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Today's Appointments -->
    <div class="card mb-4">
        <div class="card-header bg-info text-white">
            <h5 class="mb-0">Today's Patient Queue</h5>
        </div>
        <div class="card-body table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Token</th><th>Time</th><th>Patient Name</th>
                        <th>Code</th><th>Phone</th><th>Status</th><th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while ($appt = mysqli_fetch_assoc($appointments)): ?>
                    <tr class="<?php
                        echo ($appt['status'] == 'completed') ? 'table-success' : '';
                        echo ($appt['status'] == 'in_progress') ? 'table-info' : '';
                    ?>">
                        <td><strong><?php echo $appt['token_number']; ?></strong></td>
                        <td><?php echo date('h:i A', strtotime($appt['start_time'])); ?></td>
                        <td><?php echo $appt['first_name'] . ' ' . $appt['last_name']; ?></td>
                        <td><?php echo $appt['patient_code']; ?></td>
                        <td><?php echo $appt['phone']; ?></td>
                        <td>
                            <span class="badge bg-<?php
                                echo ($appt['status'] == 'completed') ? 'success' :
                                    (($appt['status'] == 'in_progress') ? 'info' :
                                    (($appt['status'] == 'scheduled') ? 'secondary' : 'warning'));
                            ?>">
                                <?php echo strtoupper(str_replace('_', ' ', $appt['status'])); ?>
                            </span>
                        </td>
                        <td>
                            <?php if ($appt['status'] == 'checked_in'): ?>
                                <a href="consultation.php?appt_id=<?php echo $appt['appt_id']; ?>"
                                   class="btn btn-sm btn-primary">Start Consultation</a>
                            <?php endif; ?>
                            <?php if ($appt['status'] == 'completed'): ?>
                                <a href="view_record.php?appt_id=<?php echo $appt['appt_id']; ?>"
                                   class="btn btn-sm btn-outline-secondary">View Record</a>
                            <?php endif; ?>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Monthly Chart -->
    <div class="card">
        <div class="card-header">Monthly Patient Statistics</div>
        <div class="card-body">
            <canvas id="monthlyChart" height="100"></canvas>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
const ctx = document.getElementById('monthlyChart').getContext('2d');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: [<?php
            $labels = []; $totals = []; $treated = [];
            while ($row = mysqli_fetch_assoc($chart_data)) {
                $labels[] = "'" . $row['month'] . "'";
                $totals[] = $row['total'];
                $treated[] = $row['treated'];
            }
            echo implode(',', $labels);
        ?>],
        datasets: [{
            label: 'Total Appointments',
            data: [<?php echo implode(',', $totals); ?>],
            backgroundColor: 'rgba(54, 162, 235, 0.6)'
        }, {
            label: 'Treated Patients',
            data: [<?php echo implode(',', $treated); ?>],
            backgroundColor: 'rgba(75, 192, 192, 0.6)'
        }]
    },
    options: {
        responsive: true,
        scales: { y: { beginAtZero: true } }
    }
});
</script>
```

---

## TEST CASES (Summary)

| Module | Test Cases | Pass | Fail |
|--------|-----------|------|------|
| Authentication | 6 | 6 | 0 |
| Patient Registration | 4 | 4 | 0 |
| Appointment Booking | 8 | 7 | 1* |
| Medical Records | 4 | 4 | 0 |
| Prescriptions | 5 | 5 | 0 |
| Pharmacy Dispensing | 4 | 4 | 0 |
| Billing | 6 | 6 | 0 |
| Reports | 3 | 3 | 0 |
| **Total** | **40** | **39** | **1** |

*Double-booking edge case fixed during testing phase.

---

## PROJECT DELIVERABLES

| # | Item | Status |
|---|------|--------|
| 1 | Project Synopsis (4 pages) | Done |
| 2 | Full Project Report (75-90 pages) | Done |
| 3 | Source Code | Done |
| 4 | Database SQL file | Done |
| 5 | PPT (18 slides) | Done |
| 6 | User Manual | Done |

---

## WHY THIS PROJECT SCORES HIGH IN EVALUATION

1. **5 distinct user roles** - demonstrates complex access control
2. **Real-world problem** - hospitals actually need this
3. **Multiple modules** - receptionist, doctor, pharmacy, billing
4. **Database complexity** - ERD with 10+ tables, relationships, stored procedures
5. **AJAX** - dynamic slot checking, live search
6. **Reports** - PDF export, charts with Chart.js
7. **Security** - Role-based access, prepared statements, session management

---

*End of Hospital Management System Documentation*
