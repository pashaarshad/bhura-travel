<?php
/**
 * BHURARO — Medical Tourism Landing Page
 * SEO-optimized gateway for international patients seeking treatment in India.
 */
$pageTitle = 'Medical Tourism in India — Affordable Treatment | Bhuraro';
$metaDescription = 'Find top hospitals in India for dental, hair transplant, IVF, cosmetic & orthopedic surgery. Save 60-80% on treatment costs. Book flights, hotels & transfers — all on Bhuraro.';
$metaKeywords = 'medical tourism India, cheap dental treatment India, hair transplant India, IVF India cost, affordable surgery India, Bhuraro medical tourism, hospitals India international patients';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';
require_once 'includes/medical-db.php';

$treatments = getTreatments();
$db = initMedicalTables();

// Count approved hospitals
$hospCount = $db->query("SELECT COUNT(*) FROM hospitals WHERE status='approved'")->fetchColumn();
$inqCount  = $db->query("SELECT COUNT(*) FROM medical_inquiries")->fetchColumn();
?>

<!-- Medical Tourism JSON-LD -->
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Bhuraro Medical Tourism",
    "url": "<?php echo htmlspecialchars(rtrim(SITE_URL,'/') . '/medical-tourism.php'); ?>",
    "description": "Bhuraro connects international patients with verified hospitals in India for affordable dental, hair transplant, IVF, cosmetic and orthopedic treatments.",
    "areaServed": ["United Kingdom", "United States", "Canada", "Australia", "UAE", "Europe", "Africa"],
    "parentOrganization": {
        "@type": "TravelAgency",
        "name": "Bhuraro",
        "url": "<?php echo htmlspecialchars(SITE_URL); ?>"
    }
}
</script>

<!-- Hero Section -->
<section class="med-hero">
    <div class="container">
        <div class="med-hero-grid">
            <div>
                <div class="med-hero-badge">🏥 Medical Tourism Platform</div>
                <h1>World-Class Treatment in India.<br><span>Save 60–80%</span> on Costs.</h1>
                <p class="med-hero-sub">
                    Compare verified hospitals, book your treatment, flight, hotel & airport transfer — all in one place. Only on Bhuraro.
                </p>
                <div style="display:flex; gap:16px; flex-wrap:wrap;">
                    <a href="#treatments" class="med-btn med-btn-primary">Browse Treatments →</a>
                    <a href="hospital-register.php" class="med-btn med-btn-outline">List Your Hospital</a>
                </div>
                <div class="med-hero-stats">
                    <div class="med-hero-stat">
                        <span class="med-hero-stat-num"><?php echo max($hospCount, 30); ?>+</span>
                        <span class="med-hero-stat-label">Verified Hospitals</span>
                    </div>
                    <div class="med-hero-stat">
                        <span class="med-hero-stat-num">5</span>
                        <span class="med-hero-stat-label">Treatment Categories</span>
                    </div>
                    <div class="med-hero-stat">
                        <span class="med-hero-stat-num">60–80%</span>
                        <span class="med-hero-stat-label">Cost Savings</span>
                    </div>
                </div>
            </div>
            <div class="med-hero-visual">
                <?php
                $heroCards = [
                    ['🦷', 'Dental', 'From $200'],
                    ['💇', 'Hair Transplant', 'From $800'],
                    ['👶', 'IVF & Fertility', 'From $2,500'],
                    ['✨', 'Cosmetic Surgery', 'From $1,500'],
                ];
                foreach ($heroCards as $c): ?>
                <div class="med-hero-card">
                    <div class="med-hero-card-icon"><?php echo $c[0]; ?></div>
                    <h3><?php echo $c[1]; ?></h3>
                    <p><?php echo $c[2]; ?></p>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</section>

<!-- How It Works -->
<section class="med-section med-section-alt">
    <div class="container">
        <h2 class="med-section-title centered">How Bhuraro Medical Tourism Works</h2>
        <p class="med-section-sub centered">From your first search to your airport transfer — we handle everything.</p>
        <div class="steps-grid">
            <?php
            $steps = [
                ['1', 'Choose Treatment', 'Browse our verified treatment categories and compare hospitals, doctors & prices.'],
                ['2', 'Submit Inquiry', 'Fill a simple form with your details. Hospitals respond within 24 hours with a quote.'],
                ['3', 'Book Your Trip', 'Once confirmed, book your flight, hotel & airport cab — all on Bhuraro.'],
                ['4', 'Get Treated', 'Travel to India, receive world-class care, and fly home healthy.'],
            ];
            foreach ($steps as $s): ?>
            <div class="step-card">
                <div class="step-num"><?php echo $s[0]; ?></div>
                <h3><?php echo $s[1]; ?></h3>
                <p><?php echo $s[2]; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Treatments Grid -->
<section class="med-section" id="treatments">
    <div class="container">
        <h2 class="med-section-title">Popular Treatments</h2>
        <p class="med-section-sub">Start with the most in-demand medical tourism treatments in India.</p>
        <div class="treat-grid">
            <?php foreach ($treatments as $t): ?>
            <div class="treat-card">
                <div class="treat-card-img">
                    <img src="<?php echo htmlspecialchars($t['hero_image']); ?>" alt="<?php echo htmlspecialchars($t['name']); ?> in India" loading="lazy">
                    <span class="treat-card-savings">Save <?php echo htmlspecialchars($t['savings']); ?></span>
                </div>
                <div class="treat-card-body">
                    <div class="treat-card-icon"><?php echo $t['icon']; ?></div>
                    <h3><?php echo htmlspecialchars($t['name']); ?></h3>
                    <p><?php echo htmlspecialchars($t['tagline']); ?></p>
                    <div class="treat-card-meta">
                        <span class="treat-card-price"><?php echo htmlspecialchars($t['cost_range_usd']); ?></span>
                        <a href="treatment.php?slug=<?php echo urlencode($t['slug']); ?>" class="treat-card-link">
                            Learn More →
                        </a>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Trust Signals -->
<section class="med-section med-section-alt">
    <div class="container">
        <h2 class="med-section-title centered">Why Patients Trust Bhuraro</h2>
        <p class="med-section-sub centered">We prioritize your safety, transparency, and peace of mind.</p>
        <div class="trust-grid">
            <?php
            $trustItems = [
                ['🛡️', 'Verified Hospitals Only', 'Every hospital is checked for valid registration, licenses, and accreditation before listing.'],
                ['💰', 'Transparent Pricing', 'Real starting prices displayed. No hidden fees. Get detailed quotes before you travel.'],
                ['✈️', 'Complete Travel Booking', 'Book flight, hotel & airport cab alongside your treatment — only Bhuraro offers this.'],
                ['📋', 'NABH & JCI Accredited', 'We highlight accreditation badges so you can choose hospitals meeting international standards.'],
                ['💬', 'WhatsApp Support', 'Connect with hospitals directly via WhatsApp. Ask questions before committing.'],
                ['🔒', 'Medical Disclaimer', 'Bhuraro is a travel platform. We connect you with hospitals — we do not provide medical advice.'],
            ];
            foreach ($trustItems as $item): ?>
            <div class="trust-card">
                <div class="trust-card-icon"><?php echo $item[0]; ?></div>
                <h3><?php echo $item[1]; ?></h3>
                <p><?php echo $item[2]; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Quick Inquiry Section -->
<section class="med-section" id="inquiry">
    <div class="container" style="max-width:800px;">
        <div class="inquiry-form">
            <h2>📩 Get a Free Treatment Quote</h2>
            <p class="inquiry-form-sub">Submit your details and receive quotes from verified hospitals within 24 hours.</p>

            <div id="inq-success" style="display:none; background:#F0FDF4; color:#15803D; padding:18px; border-radius:12px; margin-bottom:24px; font-weight:600; border:1px solid #BBF7D0;">
                ✅ Your inquiry has been submitted! Hospitals will contact you within 24 hours.
            </div>
            <div id="inq-error" style="display:none; background:#FEF2F2; color:#B91C1C; padding:18px; border-radius:12px; margin-bottom:24px; font-weight:600; border:1px solid #FECACA;"></div>

            <form id="medical-inquiry-form">
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Full Name *</label>
                        <input type="text" name="patient_name" class="inq-input" required placeholder="Your full name">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Email *</label>
                        <input type="email" name="patient_email" class="inq-input" required placeholder="your@email.com">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">WhatsApp Number</label>
                        <input type="tel" name="patient_whatsapp" class="inq-input" placeholder="+44 7700 900000">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Country *</label>
                        <select name="patient_country" class="inq-select" required>
                            <option value="">Select your country</option>
                            <option>United Kingdom</option><option>United States</option>
                            <option>Canada</option><option>Australia</option>
                            <option>UAE</option><option>Saudi Arabia</option>
                            <option>Germany</option><option>France</option>
                            <option>Nigeria</option><option>Kenya</option>
                            <option>South Africa</option><option>Other</option>
                        </select>
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Treatment *</label>
                        <select name="treatment_slug" class="inq-select" required>
                            <option value="">Select treatment</option>
                            <?php foreach ($treatments as $t): ?>
                            <option value="<?php echo $t['slug']; ?>"><?php echo $t['icon'] . ' ' . htmlspecialchars($t['name']); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Budget Range</label>
                        <select name="budget_range" class="inq-select">
                            <option value="">Select budget</option>
                            <option>Under $1,000</option><option>$1,000 – $3,000</option>
                            <option>$3,000 – $5,000</option><option>$5,000 – $10,000</option>
                            <option>$10,000+</option>
                        </select>
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field">
                        <label class="inq-label">Age</label>
                        <input type="number" name="age" class="inq-input" placeholder="e.g. 35" min="1" max="120">
                    </div>
                    <div class="inq-field">
                        <label class="inq-label">Preferred Travel Date</label>
                        <input type="date" name="travel_date" class="inq-input">
                    </div>
                </div>
                <div class="inq-row">
                    <div class="inq-field full">
                        <label class="inq-label">Brief Medical History / Notes</label>
                        <textarea name="medical_history" class="inq-textarea" placeholder="Briefly describe your condition or what you're looking for..."></textarea>
                    </div>
                </div>
                <button type="submit" class="inq-submit">Submit Free Inquiry →</button>
            </form>
        </div>

        <div class="med-disclaimer">
            <strong>⚠️ Medical Disclaimer:</strong> Bhuraro is a travel and hospital discovery platform. We do not provide medical advice, diagnosis, or treatment recommendations. All medical decisions should be made in consultation with qualified healthcare professionals. Bhuraro does not guarantee medical outcomes.
        </div>
    </div>
</section>

<!-- CTA: Book Travel -->
<section style="background:linear-gradient(135deg, #0B3C5D, #051A2C); padding:60px 0; text-align:center; color:#fff;">
    <div class="container">
        <h2 style="font-size:32px; font-weight:800; margin:0 0 12px;">Already Confirmed Your Treatment?</h2>
        <p style="color:#94A3B8; font-size:16px; margin:0 0 32px; max-width:500px; margin-left:auto; margin-right:auto;">Book your flight, hotel, and airport transfer right here on Bhuraro.</p>
        <div style="display:flex; gap:16px; justify-content:center; flex-wrap:wrap;">
            <a href="index.php" class="med-btn med-btn-primary">✈️ Book Flight</a>
            <a href="cars.php" class="med-btn med-btn-outline">🚗 Book Airport Transfer</a>
        </div>
    </div>
</section>

<script>
document.getElementById('medical-inquiry-form').addEventListener('submit', function(e) {
    e.preventDefault();
    var form = this;
    var data = new FormData(form);
    var successEl = document.getElementById('inq-success');
    var errorEl = document.getElementById('inq-error');
    successEl.style.display = 'none';
    errorEl.style.display = 'none';

    fetch('api/medical-inquiry.php', { method: 'POST', body: data })
        .then(function(r) { return r.json(); })
        .then(function(res) {
            if (res.success) {
                successEl.style.display = 'block';
                form.reset();
                successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                errorEl.textContent = '⚠️ ' + (res.error || 'Something went wrong.');
                errorEl.style.display = 'block';
            }
        })
        .catch(function() {
            errorEl.textContent = '⚠️ Network error. Please try again.';
            errorEl.style.display = 'block';
        });
});
</script>

<?php require_once 'includes/footer.php'; ?>
