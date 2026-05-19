<?php
/**
 * BHURARO Partnership ID System — Database Schema & Helpers
 * Supports all Bhuraro verticals: Medical, Flights, Cars, Tours, Hotels, Transfers, Insurance, Cruises, SIM-cards.
 * Partner types map 1:1 with Travelpayouts connected programs + Medical Tourism.
 */
require_once __DIR__ . '/config.php';

/**
 * All supported partner types — single source of truth.
 * Mapped to Travelpayouts connected programs + Medical Tourism.
 * Add new types here and they instantly appear everywhere (registration, dashboard, admin, billing).
 */
function getPartnerTypes() {
    return [
        // ── Medical Tourism Partners ──
        'HOSP' => ['label' => 'Hospital',              'icon' => '🏥', 'color' => '#10B981', 'group' => 'Medical'],
        'CLIN' => ['label' => 'Clinic',                'icon' => '🏨', 'color' => '#0EA5E9', 'group' => 'Medical'],

        // ── Flights (Aviasales, AirHelp, Compensair) ──
        'FLGT' => ['label' => 'Flights',               'icon' => '✈️', 'color' => '#F59E0B', 'group' => 'Travel'],

        // ── Car & Bike Rentals (Economybookings, QEEQ, Localrent, GetRentacar) ──
        'CARS' => ['label' => 'Car & Bike Rentals',    'icon' => '🚗', 'color' => '#EF4444', 'group' => 'Travel'],

        // ── Tours & Activities (TicketNetwork, Tiqets, Klook, WeGoTrip, SEARADAR) ──
        'TOUR' => ['label' => 'Tours & Activities',    'icon' => '🗺️', 'color' => '#8B5CF6', 'group' => 'Travel'],

        // ── Hotels & Accommodations ──
        'HTLS' => ['label' => 'Hotels & Accommodation','icon' => '🏠', 'color' => '#EC4899', 'group' => 'Travel'],

        // ── Transfers & Airport Services (GetTransfer, intui.travel, Kiwitaxi, Welcome Pickups) ──
        'TRNS' => ['label' => 'Transfers & Airport',   'icon' => '🚐', 'color' => '#06B6D4', 'group' => 'Travel'],

        // ── Insurance (EKTA, Compensair) ──
        'INSR' => ['label' => 'Insurance',             'icon' => '🛡️', 'color' => '#F97316', 'group' => 'Services'],

        // ── Cruises (SEARADAR) ──
        'CRUS' => ['label' => 'Cruises',               'icon' => '🚢', 'color' => '#0284C7', 'group' => 'Travel'],

        // ── Trains & Buses (Klook) ──
        'RAIL' => ['label' => 'Trains & Buses',        'icon' => '🚆', 'color' => '#15803D', 'group' => 'Travel'],

        // ── SIM-cards & eSIM (Drimsim, Yesim, Airalo) ──
        'TELE' => ['label' => 'SIM-cards & eSIM',      'icon' => '📱', 'color' => '#7C3AED', 'group' => 'Services'],

        // ── Other Services (NordVPN, Radical Storage) ──
        'OTHR' => ['label' => 'Other Services',        'icon' => '📦', 'color' => '#64748B', 'group' => 'Services'],
    ];
}

function initMedicalTables() {
    $db = getDbConnection();

    // Hospitals / Partners table — flexible partner_type (VARCHAR, not ENUM)
    $db->exec("CREATE TABLE IF NOT EXISTS `hospitals` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `partner_id` VARCHAR(20) UNIQUE COMMENT 'BHU-HOSP-XXXXX format',
        `partner_type` VARCHAR(10) DEFAULT 'HOSP' COMMENT 'HOSP, CLIN, TRVL, ENTR, WELL, etc.',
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
        `consent_agreed` TINYINT(1) DEFAULT 0,
        `consent_date` DATETIME NULL,
        `consent_ip` VARCHAR(45) NULL,
        `approved_at` DATETIME NULL,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_status (`status`),
        INDEX idx_city (`city`),
        INDEX idx_plan (`listing_plan`),
        INDEX idx_partner_id (`partner_id`),
        INDEX idx_partner_type (`partner_type`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Safely add new columns if table already exists
    $existingCols = [];
    try {
        $cols = $db->query("SHOW COLUMNS FROM hospitals")->fetchAll(PDO::FETCH_COLUMN);
        $existingCols = array_map('strtolower', $cols);
    } catch (Exception $e) {}

    $newCols = [
        'partner_id'     => "VARCHAR(20) UNIQUE COMMENT 'BHU-HOSP-XXXXX' AFTER `id`",
        'partner_type'   => "VARCHAR(10) DEFAULT 'HOSP' COMMENT 'HOSP,CLIN,TRVL,ENTR,WELL' AFTER `partner_id`",
        'consent_agreed' => "TINYINT(1) DEFAULT 0 AFTER `profile_views`",
        'consent_date'   => "DATETIME NULL AFTER `consent_agreed`",
        'consent_ip'     => "VARCHAR(45) NULL AFTER `consent_date`",
        'approved_at'    => "DATETIME NULL AFTER `consent_ip`",
    ];

    foreach ($newCols as $col => $def) {
        if (!in_array(strtolower($col), $existingCols)) {
            try { $db->exec("ALTER TABLE hospitals ADD COLUMN `$col` $def"); } catch (Exception $e) {}
        }
    }

    // If partner_type is still an ENUM, alter it to VARCHAR for flexibility
    try {
        $typeCol = $db->query("SHOW COLUMNS FROM hospitals LIKE 'partner_type'")->fetch();
        if ($typeCol && stripos($typeCol['Type'], 'enum') !== false) {
            $db->exec("ALTER TABLE hospitals MODIFY COLUMN `partner_type` VARCHAR(10) DEFAULT 'HOSP'");
        }
    } catch (Exception $e) {}

    // Patient inquiries table
    $db->exec("CREATE TABLE IF NOT EXISTS `medical_inquiries` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `hospital_id` INT NOT NULL,
        `partner_id` VARCHAR(20) COMMENT 'Denormalized for billing',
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
        `lead_fee` DECIMAL(10,2) DEFAULT 0.00,
        `admin_notes` TEXT,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_hospital (`hospital_id`),
        INDEX idx_partner (`partner_id`),
        INDEX idx_status (`status`),
        INDEX idx_treatment (`treatment_slug`),
        FOREIGN KEY (`hospital_id`) REFERENCES `hospitals`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Add partner_id + lead_fee to inquiries if missing
    try {
        $inqCols = $db->query("SHOW COLUMNS FROM medical_inquiries")->fetchAll(PDO::FETCH_COLUMN);
        $inqCols = array_map('strtolower', $inqCols);
        if (!in_array('partner_id', $inqCols)) {
            try { $db->exec("ALTER TABLE medical_inquiries ADD COLUMN `partner_id` VARCHAR(20) COMMENT 'Denormalized' AFTER `hospital_id`"); } catch (Exception $e) {}
        }
        if (!in_array('lead_fee', $inqCols)) {
            try { $db->exec("ALTER TABLE medical_inquiries ADD COLUMN `lead_fee` DECIMAL(10,2) DEFAULT 0.00 AFTER `status`"); } catch (Exception $e) {}
        }
    } catch (Exception $e) {}

    // Hospital invoices table
    $db->exec("CREATE TABLE IF NOT EXISTS `hospital_invoices` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `invoice_number` VARCHAR(30) NOT NULL UNIQUE,
        `partner_id` VARCHAR(20) NOT NULL,
        `hospital_id` INT NOT NULL,
        `billing_month` VARCHAR(7) NOT NULL COMMENT 'YYYY-MM format',
        `total_leads` INT DEFAULT 0,
        `total_amount` DECIMAL(10,2) DEFAULT 0.00,
        `payment_status` ENUM('pending','paid','overdue') DEFAULT 'pending',
        `generated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `paid_at` DATETIME NULL,
        INDEX idx_partner (`partner_id`),
        INDEX idx_month (`billing_month`),
        FOREIGN KEY (`hospital_id`) REFERENCES `hospitals`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Invoice line items
    $db->exec("CREATE TABLE IF NOT EXISTS `invoice_line_items` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `invoice_id` INT NOT NULL,
        `inquiry_id` INT NOT NULL,
        `lead_fee` DECIMAL(10,2) NOT NULL,
        `description` VARCHAR(255),
        FOREIGN KEY (`invoice_id`) REFERENCES `hospital_invoices`(`id`) ON DELETE CASCADE,
        FOREIGN KEY (`inquiry_id`) REFERENCES `medical_inquiries`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    return $db;
}

// ──────────────────────────────────────────────────────────────
//  PARTNERSHIP ID GENERATOR
// ──────────────────────────────────────────────────────────────

/**
 * Generate the next Partnership ID.
 * Format: BHU-{TYPE}-{5-digit zero-padded number}
 */
function generatePartnershipId($db, $type = 'HOSP') {
    $prefix = 'BHU-' . $type . '-';
    // Get current max number for this type
    $stmt = $db->prepare("SELECT partner_id FROM hospitals WHERE partner_type = ? ORDER BY id DESC LIMIT 1");
    $stmt->execute([$type]);
    $last = $stmt->fetchColumn();

    if ($last) {
        $numPart = (int)substr($last, strlen($prefix));
        $next = $numPart + 1;
    } else {
        $next = 1;
    }

    return $prefix . str_pad($next, 5, '0', STR_PAD_LEFT);
}

/**
 * Get lead fee based on hospital plan
 */
function getLeadFee($plan) {
    $fees = [
        'free'     => 10.00,
        'premium'  => 8.00,
        'featured' => 6.00,
    ];
    return $fees[$plan] ?? 10.00;
}

/**
 * Get plan details
 */
function getPlanDetails($plan) {
    $plans = [
        'free' => [
            'name'       => 'Free (Basic)',
            'cost'       => 0,
            'lead_fee'   => 10,
            'features'   => ['Standard listing', 'Profile page', 'Lead inbox', 'Max 10 leads/month'],
            'badge'      => '🆓',
            'color'      => '#64748B',
        ],
        'premium' => [
            'name'       => 'Premium',
            'cost'       => 49,
            'lead_fee'   => 8,
            'features'   => ['Priority placement', 'Premium badge', 'Unlimited leads', 'Basic analytics'],
            'badge'      => '⭐',
            'color'      => '#F59E0B',
        ],
        'featured' => [
            'name'       => 'Featured',
            'cost'       => 99,
            'lead_fee'   => 6,
            'features'   => ['Top of search pages', 'Featured on home', 'Full analytics', 'Dedicated support'],
            'badge'      => '💎',
            'color'      => '#8B5CF6',
        ],
    ];
    return $plans[$plan] ?? $plans['free'];
}

// ──────────────────────────────────────────────────────────────
//  DATA ACCESS HELPERS
// ──────────────────────────────────────────────────────────────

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
 * Get a hospital by Partnership ID
 */
function getHospitalByPartnerId($partnerId) {
    $db = getDbConnection();
    $stmt = $db->prepare("SELECT * FROM hospitals WHERE partner_id = ?");
    $stmt->execute([$partnerId]);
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
