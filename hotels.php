<?php
$pageTitle = "Compare Hotel Deals — Search 100s of Sites";
require_once 'includes/header.php';
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Compare hotel deals from 100s of sites<span class="orange-dot">.</span>
            </h1>

            <!-- Services Tabs -->
            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2"/></svg>
                    Flights
                </a>
                <a href="#" class="kayak-tab active">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z" stroke="currentColor" stroke-width="2"/></svg>
                    Stays
                </a>
                <a href="cars.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="packages.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2"/></svg>
                    Packages
                </a>
            </div>

            <!-- Search Form -->
            <div class="kayak-search-bar">
                <div class="k-input-group location-group" style="flex: 2;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Enter a city, hotel, airport, address or landmark" value="Salem, Tamil Nadu, India" class="k-input">
                </div>
                
                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <input type="date" class="k-date-input" id="hotel-checkin" value="<?php echo date('Y-m-d'); ?>">
                    <span class="k-date-sep">–</span>
                    <input type="date" class="k-date-input" id="hotel-checkout" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group guests-group" style="position: relative;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <div class="guests-display k-dropdown-trigger" onclick="toggleDropdown('hotel-guests-dd')">
                        <span id="hotel-guests-text">1 room, 1 guest</span>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                    <!-- Guests Dropdown -->
                    <div class="k-dropdown" id="hotel-guests-dd">
                        <div class="k-dd-row">
                            <span>Rooms</span>
                            <div class="k-counter">
                                <button onclick="updateCount('h-rooms',-1)">−</button>
                                <span id="h-rooms">1</span>
                                <button onclick="updateCount('h-rooms',1)">+</button>
                            </div>
                        </div>
                        <div class="k-dd-row">
                            <span>Adults</span>
                            <div class="k-counter">
                                <button onclick="updateCount('h-adults',-1)">−</button>
                                <span id="h-adults">1</span>
                                <button onclick="updateCount('h-adults',1)">+</button>
                            </div>
                        </div>
                        <div class="k-dd-row">
                            <span>Children</span>
                            <div class="k-counter">
                                <button onclick="updateCount('h-children',-1)">−</button>
                                <span id="h-children">0</span>
                                <button onclick="updateCount('h-children',1)">+</button>
                            </div>
                        </div>
                    </div>
                </div>

                <button class="k-search-btn" id="search-hotels-btn">Search</button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare vs Bhuraro</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Booking.com</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <!-- Large Main Image -->
                <div class="collage-item large">
                    <img src="assets/images/affiliate/England.jpg" alt="Luxury Hotel">
                </div>
                <!-- Small Top Image -->
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Latin America.jpg" alt="Resort Pool">
                </div>
                <!-- Small Bottom Image -->
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/North America.jpg" alt="Hotel Room">
                </div>
            </div>
        </div>

    </div>
</section>

<?php require_once 'includes/footer.php'; ?>

