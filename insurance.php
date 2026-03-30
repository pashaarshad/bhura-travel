<?php
$pageTitle = "Travel Insurance — Compare & Protect Your Trip";
include 'includes/header.php';

$insuranceProviders = [
    ['name' => 'Cover-More', 'desc' => 'India\'s leading travel insurer. Comprehensive plans covering medical, cancellation, luggage, and more.', 'url' => '#', 'badge' => 'Top Rated', 'icon' => '🛡️'],
    ['name' => 'ICICI Lombard', 'desc' => 'Trusted by millions for travel insurance. Single-trip and annual multi-trip plans with 24/7 emergency assistance.', 'url' => '#', 'badge' => 'Trusted', 'icon' => '🏥'],
    ['name' => 'World Nomads', 'desc' => 'Insurance designed for adventurous travellers. Covers 200+ activities including hiking, diving, and skiing.', 'url' => '#', 'badge' => 'Adventure', 'icon' => '🎒'],
    ['name' => 'Allianz Travel', 'desc' => 'Global insurance giant with comprehensive travel protection. Pre-existing conditions covered on select plans.', 'url' => '#', 'badge' => 'Global', 'icon' => '🌐']
];
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Compare travel insurance from top providers<span class="orange-dot">.</span>
            </h1>

            <!-- Services Tabs -->
            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2"/></svg>
                    Flights
                </a>
                <a href="hotels.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z" stroke="currentColor" stroke-width="2"/></svg>
                    Stays
                </a>
                <a href="cars.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="kayak-tab">
                    <svg xmlns="http://www.w3.org/2000/svg" class="tab-icon" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
                    Tours
                </a>
            </div>

            <!-- Search Form -->
            <div class="kayak-search-bar">
                <div class="k-input-group location-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Where are you travelling?" class="k-input">
                </div>
                
                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <div class="date-display"><?php echo date('D d/n'); ?> — <?php echo date('D d/n', strtotime('+14 days')); ?></div>
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group guests-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <div class="guests-display">1 traveler</div>
                </div>

                <button class="k-search-btn">Get Quote</button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare with</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">PolicyBazaar</span>
                </label>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Coverfox</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/Safari.jpg" alt="Travel Insurance">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/River Cruise.jpg" alt="Protected Travel">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/Hiking & Trekking.jpg" alt="Adventure Cover">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Insurance Providers -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <h2 class="section-title" style="margin-bottom: 32px;">Top Insurance Providers</h2>
        <div class="providers-grid">
            <?php foreach ($insuranceProviders as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" rel="noopener" class="provider-card">
                <span class="provider-icon"><?php echo $link['icon']; ?></span>
                <span class="provider-badge"><?php echo $link['badge']; ?></span>
                <h3 class="provider-name"><?php echo $link['name']; ?></h3>
                <p class="provider-desc"><?php echo $link['desc']; ?></p>
                <span class="provider-link">Get Quote →</span>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- What's Covered Section -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">What Does Travel Insurance Cover?</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Standard coverage includes these key protections. Plans vary by provider.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                </div>
                <h3 class="why-title">Medical Emergency</h3>
                <p class="why-desc">Overseas medical treatment, hospital stays, and emergency evacuation.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </div>
                <h3 class="why-title">Luggage & Belongings</h3>
                <p class="why-desc">Lost, stolen, or damaged luggage and personal items during your trip.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </div>
                <h3 class="why-title">Trip Cancellation</h3>
                <p class="why-desc">Reimbursement for pre-paid, non-refundable trip costs if you can't travel.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <h3 class="why-title">Travel Delays</h3>
                <p class="why-desc">Additional accommodation and meals when flights are significantly delayed.</p>
            </div>
        </div>
    </div>
</section>

<!-- FAQ -->
<section class="faq-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Insurance FAQ</h2>
        </div>
        <div class="faq-grid">
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Do I really need travel insurance?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Yes. Medical costs overseas can be extremely expensive. Travel insurance provides essential financial protection.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>When should I buy travel insurance?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Buy it as soon as you book your trip. This ensures you're covered for cancellations from the moment you book.</div>
                </div>
            </div>
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Are adventure activities covered?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">It depends on the plan. Some providers like World Nomads cover 200+ adventure activities. Always check the policy details.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>What about pre-existing conditions?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Some insurers offer cover for pre-existing conditions, often for an additional premium. Always declare all pre-existing conditions.</div>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = answer.classList.contains('show');
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('show'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
    if (!isOpen) {
        answer.classList.add('show');
        icon.style.transform = 'rotate(180deg)';
    }
}
</script>

<?php include 'includes/footer.php'; ?>
