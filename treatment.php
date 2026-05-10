<?php
/**
 * BHURARO — Treatment Detail Page
 * Displays full info about a specific treatment + hospitals offering it.
 */
require_once 'includes/medical-db.php';
$treatments = getTreatments();
$slug = $_GET['slug'] ?? '';
$treatment = getTreatmentBySlug($slug);

if (!$treatment) {
    header('Location: medical-tourism.php');
    exit;
}

$pageTitle = $treatment['name'] . ' in India — Cost, Hospitals & Guide | Bhuraro';
$metaDescription = $treatment['tagline'] . ' Compare top hospitals, prices starting from ' . $treatment['cost_range_usd'] . '. Book treatment + travel on Bhuraro.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';

$db = initMedicalTables();
// Get hospitals offering this treatment
$stmt = $db->prepare("SELECT * FROM hospitals WHERE status='approved' AND JSON_CONTAINS(treatments, ?) ORDER BY FIELD(listing_plan,'featured','premium','free') LIMIT 20");
$stmt->execute([json_encode($slug)]);
$hospitals = $stmt->fetchAll();
?>

<!-- Treatment Hero -->
<section class="treat-hero">
    <div class="container">
        <div class="med-hero-badge"><?php echo $treatment['icon']; ?> Treatment Guide</div>
        <h1><?php echo htmlspecialchars($treatment['name']); ?> in India</h1>
        <p class="treat-hero-tagline"><?php echo htmlspecialchars($treatment['tagline']); ?></p>
        <div style="display:flex; gap:16px; flex-wrap:wrap;">
            <a href="medical-tourism.php#inquiry" class="med-btn med-btn-primary">Get Free Quote →</a>
            <a href="#hospitals" class="med-btn med-btn-outline">View Hospitals</a>
        </div>
        <div class="treat-info-grid">
            <div class="treat-info-box">
                <div class="treat-info-box-label">Cost Range</div>
                <div class="treat-info-box-value"><?php echo htmlspecialchars($treatment['cost_range_usd']); ?></div>
            </div>
            <div class="treat-info-box">
                <div class="treat-info-box-label">You Save</div>
                <div class="treat-info-box-value"><?php echo htmlspecialchars($treatment['savings']); ?></div>
            </div>
            <div class="treat-info-box">
                <div class="treat-info-box-label">Recovery</div>
                <div class="treat-info-box-value" style="font-size:14px;"><?php echo htmlspecialchars($treatment['recovery_time']); ?></div>
            </div>
            <div class="treat-info-box">
                <div class="treat-info-box-label">Top City</div>
                <div class="treat-info-box-value" style="font-size:16px;"><?php echo htmlspecialchars($treatment['top_cities'][0] ?? 'Delhi'); ?></div>
            </div>
        </div>
    </div>
</section>

<!-- Treatment Content -->
<section class="med-section">
    <div class="container" style="max-width:900px;">
        <h2 class="med-section-title">Why Choose India for <?php echo htmlspecialchars($treatment['name']); ?>?</h2>
        <p style="font-size:16px; line-height:1.8; color:#475569; margin-bottom:40px;">
            <?php echo htmlspecialchars($treatment['why_india']); ?>
        </p>

        <h3 style="font-size:22px; font-weight:700; color:#0A192F; margin-bottom:20px;">Popular Procedures</h3>
        <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap:12px; margin-bottom:48px;">
            <?php foreach ($treatment['popular_procedures'] as $proc): ?>
            <div style="background:#F1F5F9; padding:14px 18px; border-radius:10px; font-size:14px; font-weight:600; color:#334155;">
                ✓ <?php echo htmlspecialchars($proc); ?>
            </div>
            <?php endforeach; ?>
        </div>

        <h3 style="font-size:22px; font-weight:700; color:#0A192F; margin-bottom:16px;">What to Expect</h3>
        <p style="font-size:16px; line-height:1.8; color:#475569; margin-bottom:40px;">
            <?php echo htmlspecialchars($treatment['what_to_expect']); ?>
        </p>

        <h3 style="font-size:22px; font-weight:700; color:#0A192F; margin-bottom:16px;">Top Cities for <?php echo htmlspecialchars($treatment['name']); ?></h3>
        <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:48px;">
            <?php foreach ($treatment['top_cities'] as $city): ?>
            <a href="hospitals.php?city=<?php echo urlencode($city); ?>&treatment=<?php echo urlencode($slug); ?>" style="background:#0B3C5D; color:#fff; padding:10px 20px; border-radius:8px; font-size:14px; font-weight:700; text-decoration:none; transition:all 0.3s;">
                📍 <?php echo htmlspecialchars($city); ?>
            </a>
            <?php endforeach; ?>
        </div>

        <div style="font-size:14px; color:#64748B; background:#F8FAFC; padding:20px; border-radius:12px; border:1px solid #E2E8F0;">
            <strong>💡 <?php echo htmlspecialchars($treatment['accreditation_note']); ?></strong>
        </div>
    </div>
</section>

<!-- Hospitals for this Treatment -->
<section class="med-section med-section-alt" id="hospitals">
    <div class="container">
        <h2 class="med-section-title">Hospitals Offering <?php echo htmlspecialchars($treatment['name']); ?></h2>
        <p class="med-section-sub">Verified, licensed hospitals ready to treat international patients.</p>

        <?php if (empty($hospitals)): ?>
        <div style="text-align:center; padding:60px 20px; background:#fff; border-radius:16px; border:1px solid #E2E8F0;">
            <div style="font-size:48px; margin-bottom:16px;">🏥</div>
            <h3 style="font-size:20px; color:#0A192F; margin:0 0 8px;">Hospitals Coming Soon</h3>
            <p style="color:#64748B; margin:0 0 24px;">We're onboarding verified hospitals. Submit your inquiry now and we'll match you with the best options.</p>
            <a href="medical-tourism.php#inquiry" class="med-btn med-btn-primary">Submit Inquiry →</a>
        </div>
        <?php else: ?>
        <div class="hosp-grid">
            <?php foreach ($hospitals as $h):
                $hTreatments = json_decode($h['treatments'] ?? '[]', true) ?: [];
            ?>
            <div class="hosp-card <?php echo $h['listing_plan'] === 'featured' ? 'hosp-card-featured' : ''; ?>">
                <?php if ($h['listing_plan'] === 'featured'): ?>
                <div class="hosp-card-badge">⭐ Featured Hospital</div>
                <?php elseif ($h['listing_plan'] === 'premium'): ?>
                <div class="hosp-card-badge" style="background:linear-gradient(135deg,#6366F1,#4F46E5);">Premium</div>
                <?php endif; ?>
                <div class="hosp-card-body">
                    <h3><?php echo htmlspecialchars($h['name']); ?></h3>
                    <div class="hosp-card-city">📍 <?php echo htmlspecialchars($h['city']); ?><?php echo $h['state'] ? ', ' . htmlspecialchars($h['state']) : ''; ?></div>
                    <?php if ($h['accreditation']): ?>
                    <div class="hosp-card-accred">🏅 <?php echo htmlspecialchars($h['accreditation']); ?></div>
                    <?php endif; ?>
                    <div class="hosp-card-treatments">
                        <?php foreach (array_slice($hTreatments, 0, 4) as $ts):
                            $tData = getTreatmentBySlug($ts); ?>
                        <span class="hosp-card-treat-tag"><?php echo $tData ? $tData['icon'] . ' ' . $tData['name'] : $ts; ?></span>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div class="hosp-card-footer">
                    <span class="hosp-card-price"><?php echo $h['profile_views']; ?> views</span>
                    <a href="hospital-profile.php?slug=<?php echo urlencode($h['slug']); ?>" class="treat-card-link">View Profile →</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
    </div>
</section>

<!-- CTA -->
<section style="background:linear-gradient(135deg, #0B3C5D, #051A2C); padding:60px 0; text-align:center; color:#fff;">
    <div class="container">
        <h2 style="font-size:28px; font-weight:800; margin:0 0 12px;">Ready to Start Your Medical Journey?</h2>
        <p style="color:#94A3B8; font-size:16px; margin:0 0 28px;">Get a free quote from top hospitals. No obligation.</p>
        <a href="medical-tourism.php#inquiry" class="med-btn med-btn-primary">Get Free Quote →</a>
    </div>
</section>

<div class="container" style="max-width:800px;">
    <div class="med-disclaimer">
        <strong>⚠️ Medical Disclaimer:</strong> Bhuraro is a travel and hospital discovery platform. We do not provide medical advice, diagnosis, or treatment recommendations. All medical decisions should be made in consultation with qualified healthcare professionals.
    </div>
</div>

<?php require_once 'includes/footer.php'; ?>
