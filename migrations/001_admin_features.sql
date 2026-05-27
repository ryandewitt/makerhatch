-- makerhatch migration 001: admin features, account status, profile metrics.
-- Run this once against an existing MySQL 8 database.
-- Do not run the full schema.sql over an existing production database.

ALTER TABLE users
  ADD COLUMN account_status ENUM('pending', 'active', 'suspended', 'removed') DEFAULT 'active' AFTER avatar_path;

ALTER TABLE customer_profiles
  ADD COLUMN business_phone VARCHAR(40) AFTER address_line;

ALTER TABLE maker_profiles
  ADD COLUMN business_phone VARCHAR(40) AFTER address_region,
  ADD COLUMN postal_code VARCHAR(20) AFTER business_phone,
  ADD COLUMN approval_status ENUM('pending', 'approved', 'suspended', 'removed') DEFAULT 'pending' AFTER membership_plan,
  ADD COLUMN profile_views INT UNSIGNED DEFAULT 0 AFTER is_featured;

ALTER TABLE reviews
  ADD COLUMN held_by_admin_id BIGINT UNSIGNED NULL AFTER moderation_status,
  ADD CONSTRAINT fk_reviews_held_by_admin
    FOREIGN KEY (held_by_admin_id) REFERENCES users(id) ON DELETE SET NULL;

CREATE TABLE site_events (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED,
  event_type VARCHAR(80) NOT NULL,
  subject_type VARCHAR(80),
  subject_id BIGINT UNSIGNED,
  metadata_json JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_site_events_type_created (event_type, created_at),
  INDEX idx_site_events_subject (subject_type, subject_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE admin_audit_log (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT UNSIGNED NOT NULL,
  action VARCHAR(120) NOT NULL,
  subject_type VARCHAR(80) NOT NULL,
  subject_id BIGINT UNSIGNED NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
