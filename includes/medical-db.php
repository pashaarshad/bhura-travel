<?php
/**
 * BHURARO Medical Tourism — Database Schema & Helpers
 * Auto-creates all tables needed for the medical tourism feature.
 */
require_once __DIR__ . '/config.php';

function initMedicalTables() {
    $db = getDbConnection();

    // Hospitals table
    $db->exec("CREATE TABLE IF NOT EXISTS `hospitals` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `slug` VARCHAR(255) NOT NULL UNIQUE,
        `name` VARCHAR(255) NOT NULL,
        `email` VARCHAR(150) NOT NULL,
        `phone` VARCHAR(30),
        `whatsapp` VARCHAR(30),
        `password` VARCHAR(255) NOT NULL,
        `city` VARCHAR(100) NOT NULL,
        `state` VARCHAR(100),
        `address` TEXT,
        `description` TEXT,
        `treatments` TEXT COMMENT 'JSON array of treatment slugs',
        `accreditation` VARCHAR(255) COMMENT 'NABH, JCI, etc.',
        `registration_cert` VARCHAR(255) COMMENT 'File path',
        `photos` TEXT COMMENT 'JSON array of image paths',
        `doctors` TEXT COMMENT 'JSON array of doctor objects',
        `listing_plan` ENUM('free','premium','featured') DEFAULT 'free',
        `status` ENUM('pending','approved','rejected','suspended') DEFAULT 'pending',
        `profile_views` INT DEFAULT 0,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_status (`status`),
        INDEX idx_city (`city`),
        INDEX idx_plan (`listing_plan`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Patient inquiries table
    $db->exec("CREATE TABLE IF NOT EXISTS `medical_inquiries` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `hospital_id` INT NOT NULL,
        `patient_name` VARCHAR(150) NOT NULL,
        `patient_email` VARCHAR(150) NOT NULL,
        `patient_whatsapp` VARCHAR(30),
        `patient_country` VARCHAR(80) NOT NULL,
        `age` INT,
        `gender` ENUM('male','female','other'),
        `treatment_slug` VARCHAR(100) NOT NULL,
        `budget_range` VARCHAR(80),
        `travel_date` DATE,
        `medical_history` TEXT,
        `report_file` VARCHAR(255),
        `urgency` ENUM('within_1_month','within_3_months','flexible') DEFAULT 'flexible',
        `preferred_language` VARCHAR(50) DEFAULT 'English',
        `status` ENUM('new','contacted','converted','closed') DEFAULT 'new',
        `admin_notes` TEXT,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_hospital (`hospital_id`),
        INDEX idx_status (`status`),
        INDEX idx_treatment (`treatment_slug`),
        FOREIGN KEY (`hospital_id`) REFERENCES `hospitals`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    return $db;
}

/**
 * Get treatments data
 */
function getTreatments() {
    $file = __DIR__ . '/../data/treatments.json';
    if (!file_exists($file)) return [];
    return json_decode(file_get_contents($file), true) ?: [];
}

/**
 * Get a single treatment by slug
 */
function getTreatmentBySlug($slug) {
    $treatments = getTreatments();
    foreach ($treatments as $t) {
        if ($t['slug'] === $slug) return $t;
    }
    return null;
}

/**
 * Get approved hospitals, optionally filtered
 */
function getApprovedHospitals($city = null, $treatment = null, $limit = 50) {
    $db = getDbConnection();
    $sql = "SELECT * FROM hospitals WHERE status = 'approved'";
    $params = [];

    if ($city) {
        $sql .= " AND city = ?";
        $params[] = $city;
    }
    if ($treatment) {
        $sql .= " AND JSON_CONTAINS(treatments, ?)";
        $params[] = json_encode($treatment);
    }

    $sql .= " ORDER BY FIELD(listing_plan, 'featured', 'premium', 'free'), profile_views DESC LIMIT ?";
    $params[] = (int)$limit;

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    return $stmt->fetchAll();
}

/**
 * Get a single hospital by slug
 */
function getHospitalBySlug($slug) {
    $db = getDbConnection();
    $stmt = $db->prepare("SELECT * FROM hospitals WHERE slug = ? AND status = 'approved'");
    $stmt->execute([$slug]);
    return $stmt->fetch();
}

/**
 * Increment hospital profile views
 */
function incrementHospitalViews($id) {
    $db = getDbConnection();
    $stmt = $db->prepare("UPDATE hospitals SET profile_views = profile_views + 1 WHERE id = ?");
    $stmt->execute([$id]);
}
