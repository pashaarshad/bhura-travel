<?php
/**
 * BHURARO — Medical Inquiry API
 * Handles patient inquiry form submissions via AJAX.
 */
header('Content-Type: application/json');
require_once __DIR__ . '/../includes/medical-db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'Invalid request method.']);
    exit;
}

$db = initMedicalTables();

$name      = trim($_POST['patient_name'] ?? '');
$email     = trim($_POST['patient_email'] ?? '');
$whatsapp  = trim($_POST['patient_whatsapp'] ?? '');
$country   = trim($_POST['patient_country'] ?? '');
$treatment = trim($_POST['treatment_slug'] ?? '');
$budget    = trim($_POST['budget_range'] ?? '');
$age       = (int)($_POST['age'] ?? 0);
$travelDate= trim($_POST['travel_date'] ?? '');
$history   = trim($_POST['medical_history'] ?? '');
$urgency   = trim($_POST['urgency'] ?? 'flexible');
$language  = trim($_POST['preferred_language'] ?? 'English');
$hospitalId= (int)($_POST['hospital_id'] ?? 0);

// Validation
if (empty($name) || empty($email) || empty($country) || empty($treatment)) {
    echo json_encode(['success' => false, 'error' => 'Name, email, country, and treatment are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Invalid email address.']);
    exit;
}

// If no specific hospital, assign to first approved hospital offering this treatment
if ($hospitalId <= 0) {
    $stmt = $db->prepare("SELECT id FROM hospitals WHERE status='approved' AND JSON_CONTAINS(treatments, ?) ORDER BY FIELD(listing_plan,'featured','premium','free') LIMIT 1");
    $stmt->execute([json_encode($treatment)]);
    $row = $stmt->fetch();
    $hospitalId = $row ? $row['id'] : 0;

    // If still no hospital, create a "general pool" entry with hospital_id = 0
    // We need to temporarily remove the FK constraint or handle it
    if ($hospitalId <= 0) {
        // Check if placeholder hospital exists
        $stmt = $db->query("SELECT id FROM hospitals WHERE slug = 'bhuraro-general-pool'");
        $row = $stmt->fetch();
        if ($row) {
            $hospitalId = $row['id'];
        } else {
            $db->exec("INSERT INTO hospitals (slug, name, email, phone, password, city, treatments, status) VALUES ('bhuraro-general-pool', 'Bhuraro General Pool', 'admin@bhuraro.com', '', '" . password_hash('internal', PASSWORD_DEFAULT) . "', 'All India', '[]', 'approved')");
            $hospitalId = $db->lastInsertId();
        }
    }
}

// Handle file upload
$reportPath = '';
if (isset($_FILES['report_file']) && $_FILES['report_file']['error'] === UPLOAD_ERR_OK) {
    $uploadDir = __DIR__ . '/../assets/images/medical-reports/';
    if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
    $fileName = time() . '_report_' . basename($_FILES['report_file']['name']);
    if (move_uploaded_file($_FILES['report_file']['tmp_name'], $uploadDir . $fileName)) {
        $reportPath = 'assets/images/medical-reports/' . $fileName;
    }
}

try {
    $stmt = $db->prepare("INSERT INTO medical_inquiries (hospital_id, patient_name, patient_email, patient_whatsapp, patient_country, age, treatment_slug, budget_range, travel_date, medical_history, report_file, urgency, preferred_language, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')");
    $stmt->execute([
        $hospitalId, $name, $email, $whatsapp, $country,
        $age ?: null, $treatment, $budget,
        $travelDate ?: null, $history, $reportPath,
        $urgency, $language
    ]);

    echo json_encode(['success' => true, 'message' => 'Inquiry submitted successfully.']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Failed to submit inquiry. Please try again.']);
}
