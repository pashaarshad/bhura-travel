<?php
/**
 * BHURARO — Hospital Profile Page
 * Shows full hospital details, doctors, treatments, and inquiry form.
 */
require_once 'includes/medical-db.php';
$db = initMedicalTables();
$slug = $_GET['slug'] ?? '';

$stmt = $db->prepare("SELECT * FROM hospitals WHERE slug = ? AND status = 'approved'");
$stmt->execute([$slug]);
$hospital = $stmt->fetch();

if (!$hospital) { header('Location: hospitals.php'); exit; }

// Increment views
incrementHospitalViews($hospital['id']);

$pageTitle = htmlspecialchars($hospital['name']) . ' — Medical Tourism Hospital | Bhuraro';
$metaDescription = 'View ' . $hospital['name'] . ' in ' . $hospital['city'] . '. Verified hospital offering affordable treatments for international patients. Book on Bhuraro.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';

$treatments = getTreatments();
$hTreatments = json_decode($hospital['treatments'] ?? '[]', true) ?: [];
$doctors = json_decode($hospital['doctors'] ?? '[]', true) ?: [];
$photos = json_decode($hospital['photos'] ?? '[]', true) ?: [];
?>

<section class="treat-hero" style="padding:60px 0 40px;">
    <div class="container">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
            <?php if ($hospital['listing_plan'] === 'featured'): ?>
            <span style="background:#F59E0B; color:#fff; padding:4px 14px; border-radius:50px; font-size:12px; font-weight:700;">⭐ Featured Hospital</span>
            <?php endif; ?>
            <?php if ($hospital['accreditation']): ?>
            <span style="background:rgba(255,255,255,0.1); color:#00BCD4; padding:4px 14px; border-radius:50px; font-size:12px; font-weight:700; border:1px solid rgba(0,188,212,0.3);">🏅 <?php echo htmlspecialchars($hospital['accreditation']); ?></span>
            <?php endif; ?>
        </div>
        <h1 style="font-size:36px;"><?php echo htmlspecialchars($hospital['name']); ?></h1>
        <p class="treat-hero-tagline">📍 <?php echo htmlspecialchars($hospital['city']); ?><?php echo $hospital['state'] ? ', ' . htmlspecialchars($hospital['state']) : ''; ?> · <?php echo $hospital['profile_views']; ?> profile views</p>
    </div>
</section>

<section class="med-section">
    <div class="container" style="display:grid; grid-template-columns:1.5fr 1fr; gap:40px; align-items:start;">
        <!-- Left: Hospital Details -->
        <div>
            <?php if ($hospital['description']): ?>
            <h2 style="font-size:22px; font-weight:800; color:#0A192F; margin:0 0 16px;">About This Hospital</h2>
            <p style="font-size:15px; color:#475569; line-height:1.8; margin:0 0 40px;">
                <?php echo nl2br(htmlspecialchars($hospital['description'])); ?>
            </p>
            <?php endif; ?>

            <h3 style="font-size:20px; font-weight:700; color:#0A192F; margin:0 0 16px;">Treatments Offered</h3>
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:40px;">
                <?php foreach ($hTreatments as $ts):
                    $tData = getTreatmentBySlug($ts); ?>
                <a href="treatment.php?slug=<?php echo urlencode($ts); ?>" style="background:#F1F5F9; color:#334155; padding:10px 18px; border-radius:10px; font-size:14px; font-weight:600; text-decoration:none; transition:all 0.2s; display:flex; align-items:center; gap:6px;">
                    <?php echo $tData ? $tData['icon'] . ' ' . htmlspecialchars($tData['name']) : $ts; ?>
                </a>
                <?php endforeach; ?>
            </div>

            <?php if (!empty($doctors)): ?>
            <h3 style="font-size:20px; font-weight:700; color:#0A192F; margin:0 0 16px;">Our Doctors</h3>
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap:16px; margin-bottom:40px;">
                <?php foreach ($doctors as $doc): ?>
                <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:14px; padding:20px; text-align:center;">
                    <div style="width:60px; height:60px; background:#0B3C5D; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; font-size:24px; color:#fff;">👨‍⚕️</div>
                    <h4 style="font-size:16px; font-weight:700; color:#0A192F; margin:0 0 4px;"><?php echo htmlspecialchars($doc['name'] ?? ''); ?></h4>
                    <p style="font-size:13px; color:#64748B; margin:0 0 4px;"><?php echo htmlspecialchars($doc['qualification'] ?? ''); ?></p>
                    <p style="font-size:12px; color:#94A3B8; margin:0;"><?php echo htmlspecialchars($doc['experience'] ?? ''); ?></p>
                </div>
                <?php endforeach; ?>
            </div>
            <?php endif; ?>

            <div style="display:flex; gap:16px; flex-wrap:wrap;">
                <?php if ($hospital['phone']): ?>
                <a href="tel:<?php echo $hospital['phone']; ?>" class="med-btn med-btn-dark" style="font-size:14px; padding:12px 24px;">📞 Call Hospital</a>
                <?php endif; ?>
                <?php if ($hospital['whatsapp']): ?>
                <a href="https://wa.me/<?php echo preg_replace('/[^0-9]/', '', $hospital['whatsapp']); ?>" target="_blank" class="med-btn med-btn-primary" style="font-size:14px; padding:12px 24px; background:#25D366;">💬 WhatsApp</a>
                <?php endif; ?>
            </div>
        </div>

        <!-- Right: Inquiry Form -->
        <div class="inquiry-form" style="position:sticky; top:100px;">
            <h2 style="font-size:22px;">📩 Send Inquiry to <?php echo htmlspecialchars($hospital['name']); ?></h2>
            <p class="inquiry-form-sub">Get a personalized quote within 24 hours.</p>

            <div id="profile-inq-success" style="display:none; background:#F0FDF4; color:#15803D; padding:16px; border-radius:10px; margin-bottom:16px; font-weight:600; border:1px solid #BBF7D0;">✅ Inquiry sent! The hospital will contact you soon.</div>

            <form id="profile-inquiry-form">
                <input type="hidden" name="hospital_id" value="<?php echo $hospital['id']; ?>">
                <div style="margin-bottom:16px;">
                    <label class="inq-label">Full Name *</label>
                    <input type="text" name="patient_name" class="inq-input" required placeholder="Your name">
                </div>
                <div style="margin-bottom:16px;">
                    <label class="inq-label">Email *</label>
                    <input type="email" name="patient_email" class="inq-input" required placeholder="your@email.com">
                </div>
                <div style="margin-bottom:16px;">
                    <label class="inq-label">WhatsApp</label>
                    <input type="tel" name="patient_whatsapp" class="inq-input" placeholder="+44 7700 900000">
                </div>
                <div style="margin-bottom:16px;">
                    <label class="inq-label">Country *</label>
                    <select name="patient_country" class="inq-select" required>
                        <option value="">Select country</option>
                        <option>United Kingdom</option><option>United States</option><option>Canada</option>
                        <option>Australia</option><option>UAE</option><option>Other</option>
                    </select>
                </div>
                <div style="margin-bottom:16px;">
                    <label class="inq-label">Treatment *</label>
                    <select name="treatment_slug" class="inq-select" required>
                        <option value="">Select</option>
                        <?php foreach ($hTreatments as $ts):
                            $tData = getTreatmentBySlug($ts); ?>
                        <option value="<?php echo $ts; ?>"><?php echo $tData ? $tData['icon'] . ' ' . $tData['name'] : $ts; ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div style="margin-bottom:16px;">
                    <label class="inq-label">Brief Description</label>
                    <textarea name="medical_history" class="inq-textarea" rows="3" placeholder="Describe your condition..."></textarea>
                </div>
                <button type="submit" class="inq-submit" style="width:100%;">Send Inquiry →</button>
            </form>
        </div>
    </div>
</section>

<div class="container" style="max-width:800px;">
    <div class="med-disclaimer">
        <strong>⚠️ Medical Disclaimer:</strong> Bhuraro connects patients with hospitals. We do not provide medical advice or guarantee outcomes. Consult with qualified healthcare professionals before making medical decisions.
    </div>
</div>

<script>
document.getElementById('profile-inquiry-form').addEventListener('submit', function(e) {
    e.preventDefault();
    var form = this;
    fetch('api/medical-inquiry.php', { method: 'POST', body: new FormData(form) })
        .then(function(r) { return r.json(); })
        .then(function(res) {
            if (res.success) {
                document.getElementById('profile-inq-success').style.display = 'block';
                form.reset();
            } else { alert(res.error || 'Something went wrong.'); }
        });
});
</script>

<?php require_once 'includes/footer.php'; ?>
