-- MealMind Database Schema
-- Engine: InnoDB, Charset: utf8mb4

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `recommendation_logs`;
DROP TABLE IF EXISTS `custom_dishes`;
DROP TABLE IF EXISTS `meal_history`;
DROP TABLE IF EXISTS `meals`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `user_preferences`;
DROP TABLE IF EXISTS `users`;

-- ============================================================
-- USERS
-- ============================================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` CHAR(25) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- USER PREFERENCES (one-to-one with users)
-- ============================================================
CREATE TABLE IF NOT EXISTS `user_preferences` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` CHAR(25) NOT NULL,
  `household_size` ENUM('JUST_ME', 'COUPLE', 'FAMILY', 'JOINT_FAMILY') NOT NULL DEFAULT 'JUST_ME',
  `food_type` ENUM('PURE_VEG', 'VEG_EGG', 'NON_VEG') NOT NULL DEFAULT 'PURE_VEG',
  `cooking_style` JSON DEFAULT NULL,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_preferences_user` (`user_id`),
  CONSTRAINT `fk_user_preferences_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `meal_type` ENUM('BREAKFAST', 'LUNCH', 'DINNER', 'ANY') NOT NULL,
  `veg_type` ENUM('VEG', 'NON_VEG', 'BOTH') NOT NULL DEFAULT 'VEG',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_categories_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- MEALS
-- ============================================================
CREATE TABLE IF NOT EXISTS `meals` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `category_id` INT UNSIGNED NOT NULL,
  `is_veg` TINYINT(1) NOT NULL DEFAULT 1,
  `has_egg` TINYINT(1) NOT NULL DEFAULT 0,
  `is_egg_based` TINYINT(1) NOT NULL DEFAULT 0,
  `is_side` TINYINT(1) NOT NULL DEFAULT 0,
  `side_type` ENUM('CHUTNEY', 'GRAVY') DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `is_custom` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_meals_category` (`category_id`),
  KEY `idx_meals_veg_egg` (`is_veg`, `has_egg`),
  KEY `idx_meals_side` (`is_side`),
  CONSTRAINT `fk_meals_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- MEAL HISTORY
-- ============================================================
CREATE TABLE IF NOT EXISTS `meal_history` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` CHAR(25) NOT NULL,
  `meal_id` INT UNSIGNED NOT NULL,
  `meal_type` ENUM('BREAKFAST', 'LUNCH', 'DINNER') NOT NULL,
  `served_date` DATE NOT NULL,
  `confirmed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_meal_history_user_date` (`user_id`, `served_date`),
  KEY `idx_meal_history_user_meal_date` (`user_id`, `meal_id`, `served_date`),
  CONSTRAINT `fk_meal_history_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_meal_history_meal` FOREIGN KEY (`meal_id`) REFERENCES `meals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- CUSTOM DISHES
-- ============================================================
CREATE TABLE IF NOT EXISTS `custom_dishes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` CHAR(25) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `meal_type` ENUM('BREAKFAST', 'LUNCH', 'DINNER') NOT NULL,
  `is_veg` TINYINT(1) NOT NULL DEFAULT 1,
  `category_id` INT UNSIGNED DEFAULT NULL,
  `added_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_custom_dishes_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_custom_dishes_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- RECOMMENDATION LOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS `recommendation_logs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` CHAR(25) NOT NULL,
  `meal_id` INT UNSIGNED NOT NULL,
  `meal_type` ENUM('BREAKFAST', 'LUNCH', 'DINNER') NOT NULL,
  `was_confirmed` TINYINT(1) NOT NULL DEFAULT 0,
  `was_rejected` TINYINT(1) NOT NULL DEFAULT 0,
  `session_date` DATE NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_recommendation_logs_user_session` (`user_id`, `session_date`),
  CONSTRAINT `fk_recommendation_logs_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_recommendation_logs_meal` FOREIGN KEY (`meal_id`) REFERENCES `meals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
