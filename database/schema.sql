-- ============================================
-- Agricultural Management System
-- Database Schema
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS agricultural_management_system;

USE agricultural_management_system;


-- ============================================
-- 1. Users
-- ============================================

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'farmer') NOT NULL DEFAULT 'farmer',
    address VARCHAR(255),
    status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);


-- ============================================
-- 2. Farms
-- ============================================

CREATE TABLE farms (
    farm_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    farm_name VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    land_area DECIMAL(10,2) NOT NULL,
    land_unit VARCHAR(20) NOT NULL DEFAULT 'Ropani',
    soil_type VARCHAR(50),
    irrigation_available BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- ============================================
-- 3. Crop Categories
-- ============================================

CREATE TABLE crop_categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Initial crop categories

INSERT INTO crop_categories (category_name, description)
VALUES
('Cereal', 'Rice, wheat, maize and other cereal crops'),
('Vegetable', 'Vegetable crops'),
('Fruit', 'Fruit crops'),
('Legume', 'Beans, lentils and other legumes'),
('Cash Crop', 'Commercial crops'),
('Spice', 'Spice crops'),
('Other', 'Other agricultural crops');


-- ============================================
-- 4. Crops
-- ============================================

CREATE TABLE crops (
    crop_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    category_id INT NOT NULL,
    crop_name VARCHAR(100) NOT NULL,
    seed_type VARCHAR(100),
    planting_date DATE,
    expected_harvest_date DATE,

    crop_status ENUM(
        'planned',
        'planted',
        'growing',
        'ready_for_harvest',
        'harvested'
    ) DEFAULT 'planned',

    quantity_or_area DECIMAL(10,2),
    unit VARCHAR(20),
    notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (farm_id)
        REFERENCES farms(farm_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    FOREIGN KEY (category_id)
        REFERENCES crop_categories(category_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);


-- ============================================
-- 5. Agricultural Activities
-- ============================================

CREATE TABLE activities (
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_id INT NOT NULL,

    activity_type ENUM(
        'irrigation',
        'fertilizer',
        'pesticide',
        'weeding',
        'ploughing',
        'seeding',
        'pruning',
        'other'
    ) NOT NULL,

    activity_date DATE NOT NULL,
    description TEXT,
    quantity DECIMAL(10,2),
    unit VARCHAR(20),
    cost DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- ============================================
-- 6. Harvests
-- ============================================

CREATE TABLE harvests (
    harvest_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_id INT NOT NULL,
    harvest_date DATE NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    quality VARCHAR(50),
    selling_price DECIMAL(12,2),
    total_revenue DECIMAL(12,2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- ============================================
-- 7. Expenses
-- ============================================

CREATE TABLE expenses (
    expense_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    amount DECIMAL(12,2) NOT NULL,
    expense_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (farm_id)
        REFERENCES farms(farm_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);


-- ============================================
-- 8. Income
-- ============================================

CREATE TABLE income (
    income_id INT AUTO_INCREMENT PRIMARY KEY,
    farm_id INT NOT NULL,
    crop_id INT NULL,
    source VARCHAR(100) NOT NULL,
    description TEXT,
    amount DECIMAL(12,2) NOT NULL,
    income_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (farm_id)
        REFERENCES farms(farm_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    FOREIGN KEY (crop_id)
        REFERENCES crops(crop_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);


-- ============================================
-- 9. Inventory
-- ============================================

CREATE TABLE inventory (
    inventory_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    current_quantity DECIMAL(10,2) NOT NULL DEFAULT 0,
    unit VARCHAR(20) NOT NULL,
    minimum_quantity DECIMAL(10,2) DEFAULT 0,
    purchase_date DATE,
    expiry_date DATE NULL,
    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- ============================================
-- 10. Inventory Transactions
-- ============================================

CREATE TABLE inventory_transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    inventory_id INT NOT NULL,

    transaction_type ENUM(
        'purchase',
        'usage',
        'adjustment'
    ) NOT NULL,

    quantity DECIMAL(10,2) NOT NULL,
    transaction_date DATE NOT NULL,
    reference VARCHAR(255),
    notes TEXT,

    FOREIGN KEY (inventory_id)
        REFERENCES inventory(inventory_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- ============================================
-- Check tables
-- ============================================

SHOW TABLES;


-- Check initial crop categories

SELECT * FROM crop_categories;