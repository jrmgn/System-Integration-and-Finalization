
DROP TABLE IF EXISTS inventories CASCADE;
DROP TABLE IF EXISTS warehouses CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

CREATE TABLE profiles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(100) NOT NULL DEFAULT 'driver',
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE warehouses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    used_space INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventories (
    id SERIAL PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    warehouse_id INT REFERENCES warehouses(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO profiles (name, role, status, created_at, updated_at) VALUES
('Jermeyn', 'driver', 'active', '2026-05-21 13:59:00', '2026-05-21 13:59:00'),
('Alice Santos', 'driver', 'Active', '2026-05-22 11:00:00', '2026-05-22 11:00:00'),
('Michael Khong', 'driver', 'On Route', '2026-05-22 11:00:00', '2026-05-22 11:00:00'),
('Danielle Reyes', 'driver', 'Active', '2026-05-22 11:00:00', '2026-05-22 11:00:00'),
('Gabriel Mendoza', 'driver', 'On Break', '2026-05-22 11:00:00', '2026-05-22 11:00:00');

INSERT INTO warehouses (name, capacity, used_space) VALUES
('East Coastal Depot', 5000, 450),
('Main Hub', 10000, 900),
('North Sorting Facility', 8000, 3650),
('South Distribution Hub', 12000, 5000),
('West Regional Center', 15000, 8420);

INSERT INTO inventories (item_name, sku, quantity, warehouse_id) VALUES
('Industrial Telemetry Sensors', 'SKU-TEL-001', 5000, 4),
('Automotive Fleet Brake Pads', 'SKU-BRK-992', 4250, 4),
('Logistics Route Tracker Nodes', 'SKU-GPS-551', 9000, 5);