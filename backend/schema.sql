-- =========================================================================
-- CampusStock: Adithya Institute of Technology Inventory Management Schema
-- Database Target: MySQL 8.0+ / MariaDB
-- =========================================================================

CREATE DATABASE IF NOT EXISTS campusstock_ait_db;
USE campusstock_ait_db;

-- 1. Departments Table
CREATE TABLE IF NOT EXISTS departments (
    dept_id VARCHAR(20) PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL,
    head_of_dept VARCHAR(100) NOT NULL,
    location_building VARCHAR(100) NOT NULL,
    budget_allocation DECIMAL(12,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. User Roles & Accounts Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Administrator', 'Faculty', 'Lab Assistant', 'Store Keeper', 'Department Head', 'Student') NOT NULL,
    dept_id VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE SET NULL
);

-- 3. Asset Categories Table
CREATE TABLE IF NOT EXISTS categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

-- 4. Assets Inventory Table
CREATE TABLE IF NOT EXISTS assets (
    asset_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    dept_id VARCHAR(20) NOT NULL,
    category_id INT NOT NULL,
    serial_no VARCHAR(100) UNIQUE NOT NULL,
    total_quantity INT NOT NULL DEFAULT 1,
    available_quantity INT NOT NULL DEFAULT 1,
    location_room VARCHAR(100) NOT NULL,
    unit_cost DECIMAL(10,2) DEFAULT 0.00,
    status ENUM('Available', 'Issued', 'Low Stock', 'Maintenance', 'Retired') DEFAULT 'Available',
    min_threshold INT DEFAULT 5,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- 5. Asset Issue & Return Transactions Audit Log
CREATE TABLE IF NOT EXISTS transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    asset_id VARCHAR(50) NOT NULL,
    issued_by_user_id INT NOT NULL,
    recipient_name VARCHAR(100) NOT NULL,
    recipient_roll_no VARCHAR(50) NOT NULL,
    issue_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    due_date DATE NOT NULL,
    return_date TIMESTAMP NULL,
    condition_notes TEXT,
    status ENUM('ACTIVE_LOAN', 'RETURNED', 'OVERDUE') DEFAULT 'ACTIVE_LOAN',
    FOREIGN KEY (asset_id) REFERENCES assets(asset_id),
    FOREIGN KEY (issued_by_user_id) REFERENCES users(user_id)
);

-- =========================================================================
-- SEED INITIAL DATA
-- =========================================================================

INSERT INTO departments (dept_id, dept_name, head_of_dept, location_building, budget_allocation) VALUES
('CSE', 'Computer Science & Engineering', 'Dr. R. Sundaram', 'Block A', 1500000.00),
('AI&DS', 'Artificial Intelligence & Data Science', 'Dr. M. Priyadharshini', 'Block A', 2000000.00),
('ECE', 'Electronics & Communication', 'Dr. K. Anand', 'Block B', 1200000.00),
('MECH', 'Mechanical Engineering', 'Dr. V. Rajesh', 'Block C', 1800000.00),
('CIVIL', 'Civil Engineering', 'Dr. S. Kavitha', 'Block D', 1000000.00),
('EEE', 'Electrical & Electronics', 'Dr. P. Murugan', 'Block B', 1100000.00),
('MBA', 'Management Studies', 'Dr. N. Archana', 'Block E', 500000.00),
('LIB', 'Central Library', 'Mr. G. Saravanan', 'Central Block', 800000.00),
('SPORTS', 'Physical Education', 'Mr. A. Karthik', 'Sports Complex', 400000.00),
('ADMIN', 'Central Administration', 'Mr. T. Ramesh', 'Main Admin Block', 600000.00)
ON DUPLICATE KEY UPDATE dept_name=VALUES(dept_name);

INSERT INTO categories (category_name, description) VALUES
('Laboratory Equipment', 'Instruments, test rigs, oscilloscopes, CNC mills'),
('IT Hardware & Computing', 'Laptops, GPU workstations, servers, network routers'),
('Classroom Asset', 'Smart projectors, podiums, whiteboards'),
('Library Resource', 'Textbooks, journals, e-readers'),
('Sports Equipment', 'Cricket kits, badminton sets, gym machines')
ON DUPLICATE KEY UPDATE description=VALUES(description);
