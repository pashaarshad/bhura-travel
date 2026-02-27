<?php
$pageTitle = "About Us | Bhuraro";
include 'includes/header.php';
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                See Mother Earth 🌍<span class="orange-dot">.</span>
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
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
                    Tours
                </a>
            </div>

            <!-- CTA Buttons instead of search bar -->
            <div style="display: flex; gap: 16px; margin-top: 16px;">
                <a href="index.php" class="k-search-btn" style="text-decoration: none; display: flex; align-items: center; justify-content: center;">Plan Your Trip</a>
                <a href="#about-story" class="k-search-btn" style="text-decoration: none; display: flex; align-items: center; justify-content: center; background: white; color: #1a1a1a; border: 1px solid #e0e0e0;">Learn More</a>
            </div>
        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/Europe.jpg" alt="Travel the World">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Asia.jpg" alt="Asia">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/Africa.jpg" alt="Adventure">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- About Content -->
<section id="about-story" style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <div style="max-width: 800px; margin: 0 auto;">
            <div style="text-align: left; font-size: 18px; line-height: 1.8; color: #555;">
                <p style="margin-bottom: 24px;">
                    Our founder learned early that the magic of life lies in the journey, not just the destination. After 12 years in hospitality, we saw how complicated travel planning can be — and we knew it could be easier, more joyful, and accessible for everyone.
                </p>
                <p style="margin-bottom: 24px;">
                    That's why Bhuraro brings everything together in one place — flights, hotels, activities, and experiences — making travel simple for families, dreamers, and adventurers.
                </p>
                <p style="margin-bottom: 24px;">
                    Our mission is to help everyone see more, do more, and live more because travel allows us to see the world, celebrate life, embrace humanity, and build trust.
                </p>
                <p style="font-weight: 700; font-size: 20px; color: #1a1a1a;">
                    From dreams to destinations — travel with trust, travel with Bhuraro.
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Why Bhuraro -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Why Travellers Choose Us</h2>
            <p class="section-subtitle" style="margin: 0 auto;">One search is all you need. Here's what makes Bhuraro different.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <h3 class="why-title">One Search, All Travel</h3>
                <p class="why-desc">Compare flights, hotels, cars, tours and insurance from 500+ providers in a single search.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                </div>
                <h3 class="why-title">Transparent Pricing</h3>
                <p class="why-desc">No hidden fees or surprises. See the final price upfront with full fare breakdowns.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 class="why-title">Trusted Partners</h3>
                <p class="why-desc">We work with top-rated airlines, hotels, and tour operators you already know and trust.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </div>
                <h3 class="why-title">Smart AI Filters</h3>
                <p class="why-desc">Our AI-powered filters help you find exactly what you need — fast, accurate, and tailored to you.</p>
            </div>
        </div>
    </div>
</section>

<!-- Our Partners Section -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <div style="max-width: 800px; margin: 0 auto; text-align: center;">
            <h2 class="section-title">Our Trusted Partners</h2>
            <p style="color: #666; margin-bottom: 32px;">We compare prices from hundreds of trusted travel providers worldwide.</p>
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 32px; align-items: center; padding: 32px; background: white; border-radius: 16px; border: 1px solid #e0e0e0;">
                <span style="font-size: 18px; font-weight: 700; color: #FF6C00;">Aviasales</span>
                <span style="font-size: 18px; font-weight: 700; color: #003580;">Booking.com</span>
                <span style="font-size: 18px; font-weight: 700; color: #FF5722;">Klook</span>
                <span style="font-size: 18px; font-weight: 700; color: #1A8B9D;">HotelsCombined</span>
                <span style="font-size: 18px; font-weight: 700; color: #E8490F;">TourRadar</span>
                <span style="font-size: 18px; font-weight: 700; color: #00BCD4;">Viator</span>
                <span style="font-size: 18px; font-weight: 700; color: #4CAF50;">GetTransfer</span>
                <span style="font-size: 18px; font-weight: 700; color: #0C2D83;">IndiGo</span>
                <span style="font-size: 18px; font-weight: 700; color: #DA2128;">Air India</span>
                <span style="font-size: 18px; font-weight: 700; color: #50286B;">Vistara</span>
            </div>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
