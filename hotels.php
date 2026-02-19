<?php
$pageTitle = "Hotel Deals";
include 'includes/header.php';

$hotelLinks = [
    [
        'name' => 'HotelsCombined',
        'desc' => 'Compare all the top travel sites in one simple search and find just what you’re after.',
        'url' => 'https://hotelscombined.tpm.li/P4BanGCF',
        'badge' => 'Best Comparison',
        'icon' => '🏨'
    ],
    [
        'name' => 'Booking.com',
        'desc' => 'Big savings on hotels in 120,000 destinations worldwide. Browse hotel reviews.',
        'url' => 'https://booking.tpm.li/Q2InlBCU',
        'badge' => 'Most Popular',
        'icon' => '🛌'
    ],
    [
        'name' => 'Agoda',
        'desc' => 'Great deals on hotels & accommodation in over 2M+ properties worldwide.',
        'url' => 'https://agoda.tpm.li/F1BanGCF',
        'badge' => 'Best in Asia',
        'icon' => '🏮'
    ],
    [
        'name' => 'Klook Hotels',
        'desc' => 'Find the best hotels and staycation deals. Earn rewards on every booking.',
        'url' => 'https://klook.tpm.li/87gS6fKW',
        'badge' => 'Reward Points',
        'icon' => '✨'
    ]
];
?>

<div class="search-results-page">
    <section class="help-hero">
        <div class="container">
            <h1>Find Your Perfect Stay</h1>
            <p>We compare 2M+ properties from hundreds of sites to find you the best price.</p>
        </div>
    </section>

    <main class="container" style="padding: 48px 0;">
        <h2 class="section-title">Top Hotel Providers</h2>
        <div class="help-grid">
            <?php foreach ($hotelLinks as $link): ?>
                <a href="<?php echo $link['url']; ?>" target="_blank" class="help-card" style="text-decoration:none;">
                    <span class="help-icon"><?php echo $link['icon']; ?></span>
                    <span class="hero-heroCardBadge"><?php echo $link['badge']; ?></span>
                    <h3><?php echo $link['name']; ?></h3>
                    <p style="color:#64748b; font-size:14px; margin-bottom:16px;"><?php echo $link['desc']; ?></p>
                    <span>View Rates →</span>
                </a>
            <?php endforeach; ?>
        </div>
    </main>
</div>

<?php include 'includes/footer.php'; ?>
