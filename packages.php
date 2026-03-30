<?php
$pageTitle = "Holiday Packages — Flight + Hotel Deals";
include 'includes/header.php';

$packages = [
    ['dest' => 'Dubai', 'duration' => '7 nights', 'price' => 45999, 'was' => 65999, 'img' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=400&fit=crop', 'includes' => 'Flights + Resort + Breakfast', 'badge' => 'Best Seller'],
    ['dest' => 'Bali', 'duration' => '10 nights', 'price' => 55999, 'was' => 79999, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'includes' => 'Flights + Villa + Tours', 'badge' => 'Popular'],
    ['dest' => 'Thailand', 'duration' => '8 nights', 'price' => 39999, 'was' => 59999, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'includes' => 'Flights + Hotel + Day Tours', 'badge' => 'Great Value'],
    ['dest' => 'Maldives', 'duration' => '5 nights', 'price' => 89999, 'was' => 129999, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'includes' => 'Flights + Water Villa + All-Inclusive', 'badge' => 'Luxury']
];
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Save up to 40% with holiday packages<span class="orange-dot">.</span>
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
                    <input type="text" placeholder="Where do you want to go?" class="k-input">
                </div>
                
                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <div class="date-display"><?php echo date('D d/n'); ?> — <?php echo date('D d/n', strtotime('+7 days')); ?></div>
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group guests-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <div class="guests-display">2 travelers</div>
                </div>

                <button class="k-search-btn">Search</button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare with</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Expedia</span>
                </label>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">TripAdvisor</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/Latin America.jpg" alt="Resort Package">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/South Korea.jpg" alt="Luxury Hotel">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/Asia.jpg" alt="Asia Tour">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Packages Grid -->
<section class="deals-section">
    <div class="container">
        <div class="section-header">
            <div class="section-header-row">
                <div>
                    <span class="section-label">✈️ Flight + Hotel</span>
                    <h2 class="section-title">Package Deals from India</h2>
                    <p class="section-subtitle">All-inclusive packages curated for you. Flights, hotels, and more in one booking.</p>
                </div>
                <button class="view-all-btn">View all packages →</button>
            </div>
        </div>
        <div class="deals-grid">
            <?php foreach ($packages as $pkg): ?>
            <div class="deal-card">
                <div class="deal-img-wrap">
                    <img src="<?php echo $pkg['img']; ?>" alt="<?php echo $pkg['dest']; ?>">
                    <span class="deal-badge deal-badge-special"><?php echo $pkg['badge']; ?></span>
                    <span class="deal-save-tag"><?php echo $pkg['duration']; ?></span>
                </div>
                <div class="deal-body">
                    <h3 class="deal-title"><?php echo $pkg['dest']; ?> Package</h3>
                    <p class="deal-desc"><?php echo $pkg['includes']; ?></p>
                    <div class="deal-footer">
                        <div>
                            <span class="deal-price-label">Per person from</span>
                            <span class="deal-price">₹<?php echo number_format($pkg['price']); ?></span>
                        </div>
                        <button class="deal-cta">View Package →</button>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Why Packages -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Why Book a Package?</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Bundling saves money and time — everything booked in one go.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                </div>
                <h3 class="why-title">Save Up to 40%</h3>
                <p class="why-desc">Bundled prices are almost always cheaper than booking separately.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <h3 class="why-title">Save Time</h3>
                <p class="why-desc">Book flights, hotels, and activities in one place, one transaction.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <h3 class="why-title">Curated Itineraries</h3>
                <p class="why-desc">Hand-picked combinations designed for the best experience.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 class="why-title">Protected Bookings</h3>
                <p class="why-desc">Book through trusted partner platforms with buyer protection.</p>
            </div>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
