<?php
$pageTitle = "Car Hire & Airport Transfers";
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

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Car Hire & Airport Transfers</h1>
        <p>Compare the best deals for airport transfers, car rentals, and city transportation worldwide.</p>
    </div>
</section>

<!-- Transfer Providers -->
<section style="background: var(--color-bg-light);">
    <div class="container">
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
