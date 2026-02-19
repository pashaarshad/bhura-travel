<?php
$pageTitle = "Holiday Packages — Flight + Hotel Deals";
include 'includes/header.php';

$packages = [
    ['dest' => 'Fiji', 'duration' => '7 nights', 'price' => 1299, 'was' => 1799, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'includes' => 'Flights + Resort + Breakfast', 'badge' => 'Best Seller'],
    ['dest' => 'Bali', 'duration' => '10 nights', 'price' => 1899, 'was' => 2499, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'includes' => 'Flights + Villa + Tours', 'badge' => 'Popular'],
    ['dest' => 'Thailand', 'duration' => '8 nights', 'price' => 1599, 'was' => 2199, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'includes' => 'Flights + Hotel + Day Tours', 'badge' => 'Great Value'],
    ['dest' => 'Gold Coast', 'duration' => '5 nights', 'price' => 999, 'was' => 1399, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop', 'includes' => 'Flights + Apartment + Theme Parks', 'badge' => 'Family']
];
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Holiday Packages</h1>
        <p>Save up to 40% when you bundle flights, hotels, and experiences together.</p>
    </div>
</section>

<!-- Packages Grid -->
<section class="deals-section">
    <div class="container">
        <div class="section-header">
            <div class="section-header-row">
                <div>
                    <span class="section-label">✈️ Flight + Hotel</span>
                    <h2 class="section-title">Package Deals from New Zealand</h2>
                    <p class="section-subtitle">All-inclusive packages curated for Kiwi travellers. Flights, hotels, and more in one booking.</p>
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
                            <span class="deal-price">$<?php echo $pkg['price']; ?> NZD</span>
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
