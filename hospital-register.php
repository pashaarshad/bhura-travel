<?php
/**
 * BHURARO — Hospital Registration Page
 * Hospitals fill this form to get listed on Bhuraro medical tourism.
 */
$pageTitle = 'List Your Hospital on Bhuraro — Medical Tourism Partner';
$metaDescription = 'Register your hospital on Bhuraro to receive international patient leads. Free listing available. Reach patients from UK, USA, UAE, and more.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';
require_once 'includes/medical-db.php';
$treatments = getTreatments();
$db = initMedicalTables();

$success = false;
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['register_hospital'])) {
    $name = trim($_POST['hospital_name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $whatsapp = trim($_POST['whatsapp'] ?? '');
    $password = $_POST['password'] ?? '';
    $city = trim($_POST['city'] ?? '');
    $state = trim($_POST['state'] ?? '');
    $address = trim($_POST['address'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $accreditation = trim($_POST['accreditation'] ?? '');
    $selectedTreatments = $_POST['treatments'] ?? [];

    if (empty($name) || empty($email) || empty($password) || empty($city) || empty($selectedTreatments)) {
        $error = 'Please fill all required fields.';
    } else {
        $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $name)) . '-' . strtolower($city);
        $hashedPw = password_hash($password, PASSWORD_DEFAULT);
        $treatmentsJson = json_encode(array_values($selectedTreatments));

        // Handle certificate upload
        $certPath = '';
        if (isset($_FILES['registration_cert']) && $_FILES['registration_cert']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = __DIR__ . '/assets/images/hospitals/';
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
            $certName = time() . '_cert_' . basename($_FILES['registration_cert']['name']);
            if (move_uploaded_file($_FILES['registration_cert']['tmp_name'], $uploadDir . $certName)) {
                $certPath = 'assets/images/hospitals/' . $certName;
            }
        }

        try {
            $stmt = $db->prepare("INSERT INTO hospitals (slug, name, email, phone, whatsapp, password, city, state, address, description, treatments, accreditation, registration_cert, listing_plan, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'free', 'pending')");
            $stmt->execute([$slug, $name, $email, $phone, $whatsapp, $hashedPw, $city, $state, $address, $description, $treatmentsJson, $accreditation, $certPath]);
            $success = true;
        } catch (PDOException $e) {
            if (strpos($e->getMessage(), 'Duplicate') !== false) {
                $error = 'A hospital with this name and city already exists.';
            } else {
                $error = 'Registration failed. Please try again.';
            }
        }
    }
}
?>

<section class="treat-hero" style="padding:60px 0 40px;">
    <div class="container" style="text-align:center;">
        <div class="med-hero-badge">🏥 Hospital Partner Program</div>
        <h1 style="font-size:36px;">List Your Hospital on Bhuraro</h1>
        <p class="treat-hero-tagline" style="margin-left:auto; margin-right:auto;">
            Reach international patients from UK, USA, UAE, Canada & Africa. Free listing to start. Get verified leads.
        </p>
    </div>
</section>

<section class="med-section">
    <div class="container">
        <?php if ($success): ?>
        <div style="max-width:600px; margin:0 auto; text-align:center; padding:60px 30px; background:#F0FDF4; border-radius:20px; border:1px solid #BBF7D0;">
            <div style="font-size:60px; margin-bottom:20px;">✅</div>
            <h2 style="font-size:28px; font-weight:800; color:#15803D; margin:0 0 12px;">Registration Submitted!</h2>
            <p style="color:#166534; font-size:16px; line-height:1.7; margin:0 0 24px;">
                Our team will review your hospital details and verify your documents. You'll receive an email notification once your listing is approved (usually within 48 hours).
            </p>
            <a href="medical-tourism.php" class="med-btn med-btn-primary">← Back to Medical Tourism</a>
        </div>
        <?php else: ?>
        <div class="reg-form">
            <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 8px;">Hospital Registration Form</h2>
            <p style="color:#64748B; font-size:15px; margin:0 0 32px;">Fill the form below. Fields marked * are required. Your listing will be reviewed before going live.</p>

            <?php if ($error): ?>
            <div style="background:#FEF2F2; color:#B91C1C; padding:16px; border-radius:10px; margin-bottom:24px; font-weight:600; border:1px solid #FECACA;">⚠️ <?php echo htmlspecialchars($error); ?></div>
            <?php endif; ?>

            <form method="POST" enctype="multipart/form-data">
                <div class="inq-row">
                    <div class="inq-field full">
                        <label class="inq-label">Hospital / Clinic Name *</label>
                        <input type="text" name="hospital_name" class="inq-input" required placeholder="e.g. Apollo Dental Clinic">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Contact Email *</label>
                        <input type="email" name="email" class="inq-input" required placeholder="contact@hospital.com">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Login Password *</label>
                        <input type="password" name="password" class="inq-input" required placeholder="Min 6 characters" minlength="6">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Phone</label>
                        <input type="tel" name="phone" class="inq-input" placeholder="+91 98765 43210">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">WhatsApp</label>
                        <input type="tel" name="whatsapp" class="inq-input" placeholder="+91 98765 43210">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">City *</label>
                        <input type="text" name="city" class="inq-input" required placeholder="e.g. Delhi">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">State</label>
                        <input type="text" name="state" class="inq-input" placeholder="e.g. Delhi NCR">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field full">
                        <label class="inq-label">Full Address</label>
                        <input type="text" name="address" class="inq-input" placeholder="Street address, area, pin code">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field full">
                        <label class="inq-label">Treatments Offered *</label>
                        <div style="display:flex; flex-wrap:wrap; gap:12px;">
                            <?php foreach ($treatments as $t): ?>
                            <label style="display:flex; align-items:center; gap:8px; background:#F8FAFC; padding:10px 16px; border-radius:10px; border:1.5px solid #E2E8F0; cursor:pointer; font-size:14px; font-weight:600; transition:all 0.2s;">
                                <input type="checkbox" name="treatments[]" value="<?php echo $t['slug']; ?>" style="accent-color:#00BCD4;">
                                <?php echo $t['icon'] . ' ' . htmlspecialchars($t['name']); ?>
                            </label>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Accreditation</label>
                        <select name="accreditation" class="inq-select">
                            <option value="">Select if applicable</option>
                            <option>NABH Accredited</option>
                            <option>JCI Accredited</option>
                            <option>NABH + JCI</option>
                            <option>ISO Certified</option>
                            <option>None / Applying</option>
                        </select>
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Registration Certificate</label>
                        <input type="file" name="registration_cert" class="inq-input" accept=".pdf,.jpg,.jpeg,.png" style="padding:11px 14px;">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field full">
                        <label class="inq-label">Hospital Description</label>
                        <textarea name="description" class="inq-textarea" rows="4" placeholder="Brief description of your hospital, specialties, years of experience, number of beds, etc."></textarea>
                    </div>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:16px; margin-top:12px;">
                    <a href="medical-tourism.php" style="padding:16px 24px; color:#64748B; text-decoration:none; font-weight:600;">Cancel</a>
                    <button type="submit" name="register_hospital" class="inq-submit">🏥 Submit Registration</button>
                </div>
            </form>
        </div>
        <?php endif; ?>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
