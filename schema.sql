-- makerhatch MySQL 8 starter schema for an ICDSoft-compatible PHP application.
-- Customer-to-maker fabrication payments are intentionally excluded.

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  role ENUM('customer', 'maker', 'admin') NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(120) NOT NULL,
  username VARCHAR(80) UNIQUE,
  avatar_path VARCHAR(255),
  account_status ENUM('pending', 'active', 'suspended', 'removed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE password_resets (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_password_reset_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_password_resets_user (user_id),
  INDEX idx_password_resets_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE email_verifications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  verified_at DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_email_verification_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_email_verifications_user (user_id),
  INDEX idx_email_verifications_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE customer_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  address_line VARCHAR(255),
  business_phone VARCHAR(40),
  city VARCHAR(100),
  state_region VARCHAR(100),
  postal_code VARCHAR(20),
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_customer_profile_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE maker_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  shop_name VARCHAR(160) NOT NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  bio TEXT,
  years_experience TINYINT UNSIGNED DEFAULT 0,
  offer_shipping BOOLEAN DEFAULT FALSE,
  offer_training BOOLEAN DEFAULT FALSE,
  completed_makes INT UNSIGNED DEFAULT 0,
  is_logged_in BOOLEAN DEFAULT FALSE,
  estimated_response_minutes INT UNSIGNED,
  address_city VARCHAR(100),
  address_region VARCHAR(100),
  business_phone VARCHAR(40),
  postal_code VARCHAR(20),
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  availability_json JSON,
  verification_status ENUM('none', 'identity', 'shop_photos', 'insurance_uploaded') DEFAULT 'none',
  membership_plan ENUM('free', 'premium_19', 'premium_29', 'premium_49') DEFAULT 'free',
  approval_status ENUM('pending', 'approved', 'suspended', 'removed') DEFAULT 'pending',
  is_featured BOOLEAN DEFAULT FALSE,
  profile_views INT UNSIGNED DEFAULT 0,
  featured_at TIMESTAMP NULL,
  stripe_customer_id VARCHAR(120),
  stripe_subscription_id VARCHAR(120),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_maker_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE service_categories (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE maker_services (
  maker_id BIGINT UNSIGNED NOT NULL,
  category_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (maker_id, category_id),
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES service_categories(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE maker_machines (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  maker_id BIGINT UNSIGNED NOT NULL,
  machine_name VARCHAR(160) NOT NULL,
  machine_type VARCHAR(100),
  notes VARCHAR(255),
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE portfolio_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  maker_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(160) NOT NULL,
  image_path VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE job_requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT UNSIGNED NOT NULL,
  category_id BIGINT UNSIGNED,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  budget_range VARCHAR(80),
  timeline_range ENUM('rush_24_hours', '48_hours', '3_days', '5_days', '7_days'),
  quantity INT UNSIGNED DEFAULT 1,
  reference_image_path VARCHAR(255),
  deadline VARCHAR(120),
  status ENUM('draft', 'sent', 'closed', 'rebooked') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES service_categories(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE leads (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  job_request_id BIGINT UNSIGNED NOT NULL,
  maker_id BIGINT UNSIGNED NOT NULL,
  lead_price_cents INT UNSIGNED DEFAULT 0,
  status ENUM('new', 'accepted', 'declined', 'credited') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_request_id) REFERENCES job_requests(id) ON DELETE CASCADE,
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE message_threads (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  job_request_id BIGINT UNSIGNED NOT NULL,
  customer_id BIGINT UNSIGNED NOT NULL,
  maker_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_request_id) REFERENCES job_requests(id),
  FOREIGN KEY (customer_id) REFERENCES users(id),
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE messages (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  thread_id BIGINT UNSIGNED NOT NULL,
  sender_id BIGINT UNSIGNED NOT NULL,
  body TEXT NOT NULL,
  attachment_path VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (thread_id) REFERENCES message_threads(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE reviews (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  maker_id BIGINT UNSIGNED NOT NULL,
  customer_id BIGINT UNSIGNED NOT NULL,
  gear_rating TINYINT UNSIGNED NOT NULL CHECK (gear_rating BETWEEN 1 AND 5),
  body TEXT,
  moderation_status ENUM('pending', 'published', 'hidden', 'disputed') DEFAULT 'pending',
  held_by_admin_id BIGINT UNSIGNED,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES users(id),
  FOREIGN KEY (held_by_admin_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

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

CREATE TABLE review_disputes (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  review_id BIGINT UNSIGNED NOT NULL,
  maker_id BIGINT UNSIGNED NOT NULL,
  reason TEXT NOT NULL,
  status ENUM('open', 'accepted', 'rejected') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE cms_entries (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  type ENUM('tutorial', 'plan', 'idea', 'legal', 'ad') NOT NULL,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  body LONGTEXT,
  media_path VARCHAR(255),
  price_cents INT UNSIGNED DEFAULT 0,
  status ENUM('draft', 'review', 'published') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE ad_campaigns (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  maker_id BIGINT UNSIGNED,
  advertiser_name VARCHAR(160) NOT NULL,
  placement VARCHAR(120) NOT NULL,
  stripe_payment_intent_id VARCHAR(120),
  starts_at DATETIME NOT NULL,
  ends_at DATETIME NOT NULL,
  budget_cents INT UNSIGNED NOT NULL,
  status ENUM('draft', 'active', 'paused', 'complete') DEFAULT 'draft',
  FOREIGN KEY (maker_id) REFERENCES maker_profiles(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE sponsor_text_ads (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sponsor_name VARCHAR(160) NOT NULL,
  headline VARCHAR(180) NOT NULL,
  body TEXT NOT NULL,
  placement ENUM('maker_training_rail', 'quote_calculator', 'search_results_text', 'category_page', 'newsletter') NOT NULL,
  target_url VARCHAR(255),
  monthly_budget_cents INT UNSIGNED NOT NULL,
  stripe_customer_id VARCHAR(120),
  stripe_subscription_id VARCHAR(120),
  starts_at DATE,
  ends_at DATE,
  impressions INT UNSIGNED DEFAULT 0,
  clicks INT UNSIGNED DEFAULT 0,
  status ENUM('draft', 'active', 'paused', 'complete') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE training_videos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  category ENUM('shipping_tips', 'landing_jobs', 'quote_calculator', 'maker_tools') NOT NULL,
  access_level ENUM('free', 'maker_members', 'premium_makers', 'draft') DEFAULT 'draft',
  video_path VARCHAR(255) NOT NULL,
  thumbnail_path VARCHAR(255),
  attachment_path VARCHAR(255),
  sponsor_text_ad_id BIGINT UNSIGNED,
  duration_seconds INT UNSIGNED,
  status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (sponsor_text_ad_id) REFERENCES sponsor_text_ads(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
