<?php
$pageTitle = "Affiliate Program — Bhuraro";
require_once 'includes/header.php';

// Read the JSON file
$jsonData = file_get_contents('data/affiliate_links.json');
$links = json_decode($jsonData, true);
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Turn your passion into earnings<span class="orange-dot">.</span>
            </h1>

            <!-- Services Tabs -->
            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="currentColor" stroke-width="2"/></svg>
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
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
                    Tours
                </a>
            </div>

            <!-- CTA Buttons -->
            <div style="display: flex; gap: 16px; margin-top: 16px;">
                <a href="#deals" class="k-search-btn" style="text-decoration: none; display: flex; align-items: center; justify-content: center;">Start Earning</a>
                <a href="#how-it-works" class="k-search-btn" style="text-decoration: none; display: flex; align-items: center; justify-content: center; background: white; color: #1a1a1a; border: 1px solid #e0e0e0;">How it Works</a>
            </div>

            <div class="k-compare-row">
                <span class="k-compare-label">Access 2,500+ brands and 50,000+ tours</span>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/generated/europe_landmark.jpg" alt="Travel Affiliates">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/generated/travel_deals.jpg" alt="Earn">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/generated/asia_temple.jpg" alt="Partners">
                </div>
            </div>
        </div>

    </div>
</section>

<div class="container" style="padding: 64px 0;">
    
    <!-- Deals Section -->
    <section id="deals" style="margin-bottom: 64px;">
        <div class="section-header">
            <span class="section-label">Exclusive Offers</span>
            <h2 class="section-title">Hot Deals & Last Minute</h2>
            <p class="section-subtitle">Promote these high-converting links to your audience looking for the best prices.</p>
        </div>
        <div class="affiliate-grid">
            <?php foreach ($links['deals'] as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" class="affiliate-card card-deal">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <h3><?php echo htmlspecialchars($link['name']); ?></h3>
                <span class="copy-link-text">Get Link <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h13M12 5l7 7-7 7"/></svg></span>
            </a>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- Destinations Section -->
    <section id="destinations" style="margin-bottom: 64px;">
        <div class="section-header">
            <span class="section-label">Explore the World</span>
            <h2 class="section-title">Popular Destinations</h2>
            <p class="section-subtitle">Link directly to the regions your audience dreams about.</p>
        </div>
        <div class="affiliate-grid-dense">
            <?php foreach ($links['destinations'] as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" class="affiliate-card card-dest">
                <div class="card-bg-gradient"></div>
                <div class="card-content">
                    <h3><?php echo htmlspecialchars($link['name']); ?></h3>
                    <span class="copy-link-text">View Page</span>
                </div>
            </a>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- Adventure Styles Section -->
    <section id="styles" style="margin-bottom: 64px;">
        <div class="section-header">
            <span class="section-label">Travel Your Way</span>
            <h2 class="section-title">Adventure Styles</h2>
            <p class="section-subtitle">From safaris to river cruises, find the perfect niche.</p>
        </div>
        <div class="affiliate-grid">
            <?php foreach ($links['styles'] as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" class="affiliate-card card-style">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <h3><?php echo htmlspecialchars($link['name']); ?></h3>
                <span class="copy-link-text">Get Link <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h13M12 5l7 7-7 7"/></svg></span>
            </a>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- Homepage/General -->
    <section id="homepage">
        <div class="section-header">
            <span class="section-label">General Links</span>
            <h2 class="section-title">Bhuraro Travel Home</h2>
        </div>
        <div style="background: white; border: 1px solid #e0e0e0; padding: 32px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between;">
            <div>
                <h3 style="font-size: 20px; font-weight: 700; color: #1a1a1a; margin-bottom: 8px;">Bhuraro Travel Homepage</h3>
                <p style="color: #666;">The main landing page for all things Bhuraro Travel.</p>
            </div>
            <a href="<?php echo $links['homepage'][0]['url']; ?>" target="_blank" class="k-search-btn" style="text-decoration: none; white-space: nowrap;">
                Open Homepage
            </a>
        </div>
    </section>

</div>

<?php require_once 'includes/footer.php'; ?>
