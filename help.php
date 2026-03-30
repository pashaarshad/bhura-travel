<?php
$pageTitle = "Help Center | Bhuraro";
include 'includes/header.php';
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                How can we help<span class="orange-dot">?</span>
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
                <div class="k-input-group location-group" style="flex: 4;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <input type="text" placeholder="Search for help topics..." class="k-input">
                </div>

                <button class="k-search-btn">Search</button>
            </div>

            <!-- Quick links -->
            <div class="k-compare-row">
                <span class="k-compare-label">Need help with:</span>
                <a href="index.php" style="color: #00BCD4; font-weight: 600; font-size: 13px;">Flights</a>
                <a href="help.php" style="color: #00BCD4; font-weight: 600; font-size: 13px;">Hotels</a>
                <a href="cars.php" style="color: #00BCD4; font-weight: 600; font-size: 13px;">Car Hire</a>
                <a href="help.php" style="color: #00BCD4; font-weight: 600; font-size: 13px;">Bookings</a>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/In-depth Cultural.jpg" alt="Help Center">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/South Korea.jpg" alt="Support">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/England.jpg" alt="Assistance">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Help Topics -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <div style="max-width: 800px; margin: 0 auto;">
            
            <!-- Booking Question Dropdown -->
            <div style="background: white; border: 1px solid #e0e0e0; padding: 16px 24px; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 48px; cursor: pointer;">
                <div style="display: flex; align-items: center; gap: 12px; font-weight: 600; color: #444;">
                    <span style="color: #00BCD4;">📋</span>
                    Got a question about a booking?
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" style="color: #888;"><polyline points="6 9 12 15 18 9"/></svg>
            </div>

            <h2 class="section-title" style="margin-bottom: 24px;">Browse articles by topic</h2>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Searching</h3>
                    <a href="index.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="2"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Prices</h3>
                    <a href="index.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Bookings</h3>
                    <a href="help.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Travelling</h3>
                    <a href="tours.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">About</h3>
                    <a href="about.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
                <div class="help-topic-card">
                    <div class="help-topic-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#00BCD4" stroke-width="2" width="24" height="24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: #1a1a1a;">Privacy, Trust and Online Safety</h3>
                    <a href="privacy.php" style="color: #00BCD4; font-weight: 600; font-size: 14px; text-decoration: none;">Learn more →</a>
                </div>
            </div>

            <!-- Still need help -->
            <div style="margin-top: 64px; text-align: center; padding: 48px 32px; background: white; border-radius: 16px; border: 1px solid #e0e0e0;">
                <h2 style="font-size: 24px; font-weight: 700; margin-bottom: 12px; color: #1a1a1a;">Still need help?</h2>
                <p style="color: #666; margin-bottom: 24px;">If you couldn't find the answer you're looking for, please contact our support team.</p>
                <a href="mailto:support@bhuraro.com" class="k-search-btn" style="display: inline-block; text-decoration: none; padding: 12px 32px;">Contact Us: support@bhuraro.com</a>
            </div>

        </div>
    </div>
</section>

<style>
.help-topic-card {
    border: 1px solid #e0e0e0;
    border-radius: 16px;
    padding: 24px;
    background: white;
    transition: all 0.2s ease;
}
.help-topic-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.05);
}
.help-topic-icon {
    width: 48px;
    height: 48px;
    background: #E0F7FA;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
}
</style>

<?php include 'includes/footer.php'; ?>
