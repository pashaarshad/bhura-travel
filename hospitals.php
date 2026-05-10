<?php
/**
 * BHURARO — Hospitals Directory Page
 * Lists all approved hospitals with filtering by city and treatment.
 */
$pageTitle = 'Hospitals in India for Medical Tourism | Bhuraro';
$metaDescription = 'Browse verified hospitals in India offering dental, hair transplant, IVF, cosmetic and orthopedic treatments for international patients. Compare and connect on Bhuraro.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';
require_once 'includes/medical-db.php';
$treatments = getTreatments();
$db = initMedicalTables();

$filterCity = trim($_GET['city'] ?? '');
$filterTreatment = trim($_GET['treatment'] ?? '');

$sql = "SELECT * FROM hospitals WHERE status = 'approved'";
$params = [];
if ($filterCity) { $sql .= " AND city = ?"; $params[] = $filterCity; }
if ($filterTreatment) { $sql .= " AND JSON_CONTAINS(treatments, ?)"; $params[] = json_encode($filterTreatment); }
$sql .= " ORDER BY FIELD(listing_plan, 'featured', 'premium', 'free'), profile_views DESC LIMIT 50";
$stmt = $db->prepare($sql);
$stmt->execute($params);
$hospitals = $stmt->fetchAll();

// Get unique cities for filter
$cities = $db->query("SELECT DISTINCT city FROM hospitals WHERE status='approved' ORDER BY city")->fetchAll(PDO::FETCH_COLUMN);
?>

<section class="treat-hero" style="padding:60px 0 40px;">
    <div class="container">
        <div class="med-hero-badge">🏥 Hospital Directory</div>
        <h1 style="font-size:36px;">
            <?php if ($filterTreatment):
                $t = getTreatmentBySlug($filterTreatment);
                echo htmlspecialchars($t ? $t['name'] : $filterTreatment) . ' Hospitals';
            else:
                echo 'All Verified Hospitals';
            endif; ?>
            <?php if ($filterCity): echo ' in ' . htmlspecialchars($filterCity); endif; ?>
        </h1>
        <p class="treat-hero-tagline">Only verified, licensed hospitals are listed. Compare and connect with confidence.</p>
    </div>
</section>

<section class="med-section">
    <div class="container">
        <!-- Filters -->
        <form method="GET" style="display:flex; gap:16px; margin-bottom:40px; flex-wrap:wrap; align-items:flex-end;">
            <div style="flex:1; min-width:200px;">
                <label class="inq-label">City</label>
                <select name="city" class="inq-select" style="max-width:300px;">
                    <option value="">All Cities</option>
                    <?php foreach ($cities as $c): ?>
                    <option <?php echo $filterCity === $c ? 'selected' : ''; ?>><?php echo htmlspecialchars($c); ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div style="flex:1; min-width:200px;">
                <label class="inq-label">Treatment</label>
                <select name="treatment" class="inq-select" style="max-width:300px;">
                    <option value="">All Treatments</option>
                    <?php foreach ($treatments as $t): ?>
                    <option value="<?php echo $t['slug']; ?>" <?php echo $filterTreatment === $t['slug'] ? 'selected' : ''; ?>>
                        <?php echo $t['icon'] . ' ' . htmlspecialchars($t['name']); ?>
                    </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <button type="submit" class="med-btn med-btn-primary" style="padding:14px 28px; font-size:14px;">Filter →</button>
            <?php if ($filterCity || $filterTreatment): ?>
            <a href="hospitals.php" style="padding:14px 20px; color:#64748B; text-decoration:none; font-weight:600;">Clear</a>
            <?php endif; ?>
        </form>

        <?php if (empty($hospitals)): ?>
        <div style="text-align:center; padding:80px 20px; background:#fff; border-radius:16px; border:1px solid #E2E8F0;">
            <div style="font-size:60px; margin-bottom:16px;">🔍</div>
            <h3 style="font-size:22px; color:#0A192F; margin:0 0 10px;">No Hospitals Found</h3>
            <p style="color:#64748B; margin:0 0 28px; max-width:400px; margin-left:auto; margin-right:auto;">
                We're actively onboarding hospitals. Submit your inquiry and we'll match you with the best options.
            </p>
            <a href="medical-tourism.php#inquiry" class="med-btn med-btn-primary">Submit Inquiry →</a>
        </div>
        <?php else: ?>
        <div class="hosp-grid">
            <?php foreach ($hospitals as $h):
                $hTreatments = json_decode($h['treatments'] ?? '[]', true) ?: [];
                if ($h['slug'] === 'bhuraro-general-pool') continue;
            ?>
            <div class="hosp-card <?php echo $h['listing_plan'] === 'featured' ? 'hosp-card-featured' : ''; ?>">
                <?php if ($h['listing_plan'] === 'featured'): ?>
                <div class="hosp-card-badge">⭐ Featured</div>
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
                        <?php foreach (array_slice($hTreatments, 0, 3) as $ts):
                            $tData = getTreatmentBySlug($ts); ?>
                        <span class="hosp-card-treat-tag"><?php echo $tData ? $tData['icon'] . ' ' . $tData['name'] : $ts; ?></span>
                        <?php endforeach; ?>
                    </div>
                    <?php if ($h['description']): ?>
                    <p style="font-size:13px; color:#64748B; line-height:1.5; margin:0;">
                        <?php echo htmlspecialchars(mb_substr($h['description'], 0, 120)) . (mb_strlen($h['description']) > 120 ? '...' : ''); ?>
                    </p>
                    <?php endif; ?>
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

<?php require_once 'includes/footer.php'; ?>
