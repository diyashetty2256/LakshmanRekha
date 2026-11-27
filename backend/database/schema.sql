CREATE DATABASE IF NOT EXISTS saferoute_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE saferoute_db;
CREATE TABLE IF NOT EXISTS users (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('user','admin') NOT NULL DEFAULT 'user',
 trusted_contact_name VARCHAR(120) NULL,
 trusted_contact_phone VARCHAR(30) NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS hazard_reports (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 category ENUM('dark','harassment','isolated','dogs') NOT NULL,
 severity ENUM('low','medium','high') NOT NULL,
 status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 reviewed_at TIMESTAMP NULL,
 reviewed_by BIGINT UNSIGNED NULL,
 CONSTRAINT fk_report_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS trips (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 user_id BIGINT UNSIGNED NOT NULL,
 origin VARCHAR(255) NOT NULL,
 destination VARCHAR(255) NOT NULL,
 travel_mode ENUM('walk','bike','car') NOT NULL DEFAULT 'walk',
 status ENUM('active','checked_in','ended','sos') NOT NULL DEFAULT 'active',
 share_token VARCHAR(80) NOT NULL UNIQUE,
 started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 checked_in_at TIMESTAMP NULL,
 CONSTRAINT fk_trip_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS route_searches (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 user_id BIGINT UNSIGNED NULL,
 origin_label VARCHAR(500) NOT NULL,
 destination_label VARCHAR(500) NOT NULL,
 travel_mode ENUM('walk','bike','car') NOT NULL,
 distance_km DECIMAL(10,2) NOT NULL,
 duration_minutes INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_route_search_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
 INDEX idx_route_search_user_created (user_id, created_at)
);
