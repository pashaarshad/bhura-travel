<?php
$pageTitle = "Compare Hotels — Find the Best Rates";
include 'includes/header.php';

$hotelLinks = [
    [
        'name' => 'HotelsCombined',
        'desc' => 'Compare all the top travel sites in one simple search and find just what you\'re after. Great for finding the lowest rate.',
        'url' => 'https://hotelscombined.tpm.li/P4BanGCF',
        'badge' => 'Best Comparison',
        'icon' => '🏨'
    ],
    [
        'name' => 'Booking.com',
        'desc' => 'Big savings on hotels in 120,000+ destinations worldwide. Free cancellation on most rooms. Read reviews from real guests.',
        'url' => 'https://booking.tpm.li/Q2InlBCU',
        'badge' => 'Most Popular',
        'icon' => '🛌'
    ],
    [
        'name' => 'Agoda',
        'desc' => 'Great deals on hotels & accommodation in over 2M+ properties worldwide. Especially strong in Asia & the Pacific.',
        'url' => 'https://agoda.tpm.li/F1BanGCF',
        'badge' => 'Best in Asia',
        'icon' => '🏮'
    ],
    [
        'name' => 'Klook Hotels',
        'desc' => 'Find the best hotels and staycation deals. Earn Klook rewards on every booking. Ideal for activities + hotel combos.',
        'url' => 'https://klook.tpm.li/87gS6fKW',
        'badge' => 'Reward Points',
        'icon' => '✨'
    ]
];
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Find Your Perfect Stay</h1>
        <p>We compare 2M+ properties from hundreds of booking sites to find you the best price.</p>
    </div>
</section>

<!-- Hotel Providers -->
<section style="background: var(--color-bg-light);">
    <div class="container">
        <div class="providers-grid">
            <?php foreach ($hotelLinks as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" rel="noopener" class="provider-card">
                <span class="provider-icon"><?php echo $link['icon']; ?></span>
                <span class="provider-badge"><?php echo $link['badge']; ?></span>
                <h3 class="provider-name"><?php echo $link['name']; ?></h3>
                <p class="provider-desc"><?php echo $link['desc']; ?></p>
                <span class="provider-link">View Rates →</span>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Why Compare Section -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Why Compare Hotels with Bhuraro?</h2>
            <p class="section-subtitle" style="margin: 0 auto;">We search hundreds of hotel sites at once so you don't have to.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <h3 class="why-title">One Search</h3>
                <p class="why-desc">Search hundreds of hotel booking sites simultaneously.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                </div>
                <h3 class="why-title">Best Prices</h3>
                <p class="why-desc">Find the lowest price for the same hotel across all sites.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 class="why-title">Trusted Partners</h3>
                <p class="why-desc">We only partner with reputable booking platforms.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <h3 class="why-title">Free to Use</h3>
                <p class="why-desc">Bhuraro is completely free. No booking fees added.</p>
            </div>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
