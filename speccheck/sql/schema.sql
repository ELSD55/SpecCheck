-- SpecCheck database schema (MySQL 8 / MariaDB 10.5+)
-- Usage:  mysql -u root -p < sql/schema.sql  &&  mysql -u root -p speccheck < sql/seed.sql

CREATE DATABASE IF NOT EXISTS speccheck CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE speccheck;

DROP TABLE IF EXISTS history, saved_builds, shared_builds, prices, build_presets,
                     productivity_apps, mobile_games, games, phone_chips, hardware, clients;

-- Anonymous visitors. The browser keeps a random token; only its SHA-256 hash is stored.
CREATE TABLE clients (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    token_hash  CHAR(64) NOT NULL UNIQUE,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_seen   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- CPUs and GPUs. `score` is the relative performance index used by the FPS formulas.
CREATE TABLE hardware (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    type          ENUM('cpu','gpu') NOT NULL,
    name          VARCHAR(100) NOT NULL,
    brand         VARCHAR(20)  NOT NULL,
    score         DECIMAL(4,2) NOT NULL,
    tdp           SMALLINT UNSIGNED NULL,
    cores         SMALLINT UNSIGNED NULL,
    gaming_score  TINYINT UNSIGNED NULL,
    prod_score    TINYINT UNSIGNED NULL,
    multi_score   TINYINT UNSIGNED NULL,
    UNIQUE KEY uq_type_name (type, name),
    KEY idx_name (name)
) ENGINE=InnoDB;

CREATE TABLE phone_chips (
    id     INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name   VARCHAR(100) NOT NULL UNIQUE,
    brand  VARCHAR(20)  NOT NULL,
    score  DECIMAL(4,2) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE games (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    demand      ENUM('low','medium','high','ultra') NOT NULL,
    sort_order  SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    featured    TINYINT(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE mobile_games (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    demand      ENUM('low','medium','high','ultra') NOT NULL,
    sort_order  SMALLINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE productivity_apps (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    category    VARCHAR(20)  NOT NULL,
    cpu_weight  DECIMAL(3,2) NOT NULL,
    gpu_weight  DECIMAL(3,2) NOT NULL,
    ram_min     TINYINT UNSIGNED NOT NULL
) ENGINE=InnoDB;

-- One row per price observation, so trends come from real recorded changes.
CREATE TABLE prices (
    id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    hardware_id  INT UNSIGNED NOT NULL,
    price_usd    DECIMAL(8,2) NOT NULL,
    recorded_on  DATE NOT NULL,
    UNIQUE KEY uq_hw_day (hardware_id, recorded_on),
    CONSTRAINT fk_price_hw FOREIGN KEY (hardware_id) REFERENCES hardware(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE build_presets (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    use_case    ENUM('gaming','productivity','balanced','budget') NOT NULL,
    resolution  ENUM('1080p','1440p','4k') NOT NULL,
    cpu_name    VARCHAR(100) NOT NULL,
    gpu_name    VARCHAR(100) NOT NULL,
    ram_gb      SMALLINT UNSIGNED NOT NULL,
    price_usd   DECIMAL(8,2) NOT NULL,
    KEY idx_lookup (use_case, resolution)
) ENGINE=InnoDB;

CREATE TABLE saved_builds (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    client_id   INT UNSIGNED NOT NULL,
    name        VARCHAR(60)  NOT NULL,
    cpu         VARCHAR(100) NOT NULL,
    gpu         VARCHAR(100) NOT NULL,
    ram_gb      SMALLINT UNSIGNED NOT NULL,
    resolution  ENUM('720p','1080p','1440p','4K') NOT NULL DEFAULT '1080p',
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_client (client_id, created_at),
    CONSTRAINT fk_sb_client FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE history (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    client_id   INT UNSIGNED NOT NULL,
    cpu         VARCHAR(100) NOT NULL,
    gpu         VARCHAR(100) NOT NULL,
    ram_gb      SMALLINT UNSIGNED NOT NULL,
    resolution  ENUM('720p','1080p','1440p','4K') NOT NULL DEFAULT '1080p',
    avg_fps     SMALLINT UNSIGNED NOT NULL,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_client (client_id, created_at),
    CONSTRAINT fk_h_client FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Short share links (replaces the long base64 ?build= URLs)
CREATE TABLE shared_builds (
    code        CHAR(8) PRIMARY KEY,
    cpu         VARCHAR(100) NOT NULL,
    gpu         VARCHAR(100) NOT NULL,
    ram_gb      SMALLINT UNSIGNED NOT NULL,
    resolution  ENUM('720p','1080p','1440p','4K') NOT NULL DEFAULT '1080p',
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
