<?php
$pageTitle = "Car Hire & Airport Transfers — Bhuraro";
include 'includes/header.php';

$transferLinks = [
    [
        'name' => 'Kiwitaxi',
        'desc' => 'Private transfers worldwide. Reliable drivers and fixed prices. Pre-book your driver and enjoy stress-free travel.',
        'url' => 'https://kiwitaxi.tpm.li/3fq7J6vI',
        'badge' => 'Recommended',
        'icon' => '🚕'
    ],
    [
        'name' => 'GetTransfer.com',
        'desc' => 'Best prices for private transfers. Compare offers from verified local drivers. Airport, city and intercity transfers.',
        'url' => 'https://gettransfer.tpm.li/Q2InlBCU',
        'badge' => 'Best Value',
        'icon' => '🚙'
    ],
    [
        'name' => 'Klook Transport',
        'desc' => 'Car rentals, trains & buses from one platform. Explore with ease. Earn rewards on every booking.',
        'url' => 'https://klook.tpm.li/87gS6fKW',
        'badge' => 'All-in-One',
        'icon' => '🚆'
    ]
];
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Compare car hire & transfers worldwide<span class="orange-dot">.</span>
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
                <a href="cars.php" class="kayak-tab active">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
                    Tours
                </a>
            </div>

            <!-- Car Options -->
            <div class="k-trip-type">
                <select class="k-select-mini" id="car-dropoff-type">
                    <option>Same drop-off</option>
                    <option>Different drop-off</option>
                </select>
                <select class="k-select-mini" id="car-driver-age">
                    <option>Driver's age: 25-65</option>
                    <option>Driver's age: 18-24</option>
                    <option>Driver's age: 65+</option>
                </select>
            </div>

            <!-- Search Form -->
            <div class="kayak-search-bar">
                <div class="k-input-group location-group" style="flex: 2;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Pick-up location" value="Salem, Tamil Nadu, India" class="k-input">
                </div>
                
                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <input type="date" class="k-date-input" id="car-pickup-date" value="<?php echo date('Y-m-d'); ?>">
                    <select class="k-time-select" id="car-pickup-time">
                        <?php for($h=0; $h<24; $h++): ?>
                        <option value="<?php echo sprintf('%02d:00', $h); ?>" <?php echo ($h==12) ? 'selected' : ''; ?>><?php echo date('g A', mktime($h,0)); ?></option>
                        <?php endfor; ?>
                    </select>
                </div>

                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <span class="k-date-sep">–</span>
                    <input type="date" class="k-date-input" id="car-dropoff-date" value="<?php echo date('Y-m-d', strtotime('+3 days')); ?>">
                    <select class="k-time-select" id="car-dropoff-time">
                        <?php for($h=0; $h<24; $h++): ?>
                        <option value="<?php echo sprintf('%02d:00', $h); ?>" <?php echo ($h==12) ? 'selected' : ''; ?>><?php echo date('g A', mktime($h,0)); ?></option>
                        <?php endfor; ?>
                    </select>
                </div>

                <button class="k-search-btn">Search</button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare vs Bhuraro</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Booking.com</span>
                </label>
                <label class="k-checkbox" style="margin-left: auto;">
                    <input type="checkbox">
                    <span class="checkmark"></span>
                    <span class="label-text">SUVs only</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/USA.jpg" alt="Car Travel">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Europe.jpg" alt="Europe Roads">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/North America.jpg" alt="Road Trip">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Transfer Providers -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <h2 class="section-title" style="margin-bottom: 32px;">Transfer Providers</h2>
        <div class="providers-grid">
            <?php foreach ($transferLinks as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" rel="noopener" class="provider-card">
                <span class="provider-icon"><?php echo $link['icon']; ?></span>
                <span class="provider-badge"><?php echo $link['badge']; ?></span>
                <h3 class="provider-name"><?php echo $link['name']; ?></h3>
                <p class="provider-desc"><?php echo $link['desc']; ?></p>
                <span class="provider-link">Check Prices →</span>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Why Section -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Getting Around Made Easy</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Whether you need an airport pick-up or a road trip rental, we've got you covered.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 class="why-title">Fixed Prices</h3>
                <p class="why-desc">No surge pricing. Know the cost before you book.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <h3 class="why-title">24/7 Availability</h3>
                <p class="why-desc">Drivers available around the clock, even for early flights.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <h3 class="why-title">Verified Drivers</h3>
                <p class="why-desc">All drivers are vetted and reviewed by real travellers.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <h3 class="why-title">Compare Easily</h3>
                <p class="why-desc">Compare multiple transfer providers in one place.</p>
            </div>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
