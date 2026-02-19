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
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="currentColor" stroke-width="2"/></svg>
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
                <div class="k-input-group location-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Enter a city, hotel, airport, address or landmark" value="Salem, Tamil Nadu, India" class="k-input">
                </div>
                
                <div class="k-divider"></div>
                
                <div class="k-input-group date-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <div class="date-display">Wed 18/3 — Wed 25/3</div>
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group guests-group">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <div class="guests-display">1 room, 1 guest</div>
                </div>

                <button class="k-search-btn">Search</button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare vs KAYAK</span>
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
                    <img src="https://loremflickr.com/600/600/luxury,hotel/all" alt="Luxury Hotel">
                </div>
                <!-- Small Top Image -->
                <div class="collage-item small-top">
                    <img src="https://loremflickr.com/300/300/resort,pool/all" alt="Resort Pool">
                </div>
                <!-- Small Bottom Image -->
                <div class="collage-item small-bottom">
                    <img src="https://loremflickr.com/300/300/hotel,room/all" alt="Hotel Room">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Include standard footer -->
<?php require_once 'includes/footer.php'; ?>

<style>
/* Kayak-Style Override CSS */
.kayak-hero {
    padding: 60px 0 100px;
    background: #FAFAFA; /* Light grey background like Kayak */
    overflow: hidden;
}
.kayak-container {
    display: flex;
    align-items: center;
    gap: 48px;
}
.kayak-search-col {
    flex: 1.2;
    z-index: 2;
}

.kayak-visual-col {
    flex: 0.8;
    position: relative;
    height: 400px;
}

/* Headline */
.kayak-headline {
    font-size: 48px;
    font-weight: 800;
    color: #1a1a1a;
    line-height: 1.1;
    margin-bottom: 40px;
    letter-spacing: -1px;
}
.orange-dot {
    color: #FF690F; /* Kayak orange */
}

/* Tabs */
.kayak-tabs {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
}
.kayak-tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 80px;
    height: 72px;
    border-radius: 12px;
    background: white;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    color: #1a1a1a;
    font-size: 13px;
    font-weight: 600;
    transition: all 0.2s ease;
    border: 1px solid transparent;
}
.kayak-tab:hover {
    background: #f0f0f0;
}
.kayak-tab.active {
    background: #FF690F;
    color: white;
    box-shadow: 0 4px 12px rgba(255,105,15,0.3);
}
.tab-icon {
    width: 24px;
    height: 24px;
    margin-bottom: 6px;
}

/* Search Bar */
.kayak-search-bar {
    display: flex;
    align-items: center;
    background: white;
    padding: 6px;
    border-radius: 16px; /* Rounded pill shape */
    box-shadow: 0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.05); /* Subtle deep shadow */
    height: 64px;
    border: 1px solid #e0e0e0;
}
.k-input-group {
    display: flex;
    align-items: center;
    padding: 0 16px;
    flex: 1;
    gap: 12px;
    cursor: pointer;
    height: 100%;
}
.k-input-group:hover {
    background: #f5f5f5;
    border-radius: 12px;
}
.location-group { flex: 2; }
.search-icon {
    width: 20px;
    height: 20px;
    color: #555;
    flex-shrink: 0;
}
.k-input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 15px;
    font-weight: 600;
    color: #1a1a1a;
    background: transparent;
}
.date-display, .guests-display {
    font-size: 15px;
    font-weight: 600;
    color: #1a1a1a;
    white-space: nowrap;
}
.k-divider {
    width: 1px;
    height: 32px;
    background: #e0e0e0;
}
.k-search-btn {
    background: #FF690F;
    color: white;
    border: none;
    padding: 0 32px;
    height: 52px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s;
    margin-left: 6px;
}
.k-search-btn:hover {
    background: #e65500;
}

/* Compare Row */
.k-compare-row {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 13px;
    color: #555;
}
.k-compare-label {
    font-weight: 500;
}
.k-checkbox {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
}
.k-checkbox input { display: none; }
.k-checkbox .checkmark {
    width: 16px;
    height: 16px;
    border: 1px solid #ccc;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
}
.k-checkbox input:checked + .checkmark {
    background: #FF690F;
    border-color: #FF690F;
}
.k-checkbox input:checked + .checkmark::after {
    content: '✔';
    color: white;
    font-size: 10px;
}

/* Collage */
.collage-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 16px;
    height: 100%;
}
.collage-item {
    border-radius: 24px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}
.collage-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.large {
    grid-row: span 2;
    border-top-left-radius: 160px; /* Specific curved styling */
    border-bottom-left-radius: 24px;
}
.small-top {
    border-top-right-radius: 24px;
}
.small-bottom {
    border-bottom-right-radius: 160px; /* Curved bottom right styling */
}

/* Mobile responsive adjustments */
@media (max-width: 900px) {
    .kayak-container {
        flex-direction: column;
    }
    .kayak-visual-col {
        display: none; /* Hide visual on mobile to focus on search */
    }
    .kayak-search-bar {
        flex-direction: column;
        height: auto;
        padding: 16px;
        gap: 12px;
    }
    .k-divider { display: none; }
    .k-input-group { width: 100%; padding: 12px; background: #f5f5f5; border-radius: 8px; }
    .k-search-btn { width: 100%; }
}
</style>
