<?php
$pageTitle = "Car Hire & Transfers";
include 'includes/header.php';

$transferLinks = [
    [
        'name' => 'Kiwitaxi',
        'desc' => 'Private transfers worldwide. Reliable drivers and fixed prices.',
        'url' => 'https://kiwitaxi.tpm.li/3fq7J6vI',
        'badge' => 'Recommended',
        'icon' => '🚕'
    ],
    [
        'name' => 'GetTransfer.com',
        'desc' => 'Best prices for transfers. Compare offers from verify drivers.',
        'url' => 'https://gettransfer.tpm.li/Q2InlBCU',
        'badge' => 'Best Value',
        'icon' => '🚙'
    ],
    [
        'name' => 'Klook Transport',
        'desc' => 'Car Rentals, Trains & Buses. Explore with ease.',
        'url' => 'https://klook.tpm.li/87gS6fKW',
        'badge' => 'All-in-One',
        'icon' => '🚆'
    ]
];
?>

<div class="search-results-page">
    <section class="help-hero">
        <div class="container">
            <h1>Car Hire & Airport Transfers</h1>
            <p>Compare the best deals for airport transfers, car rentals, and city transportation worldwide.</p>
        </div>
    </section>

    <main class="container" style="padding: 48px 0;">
        <h2 class="section-title">Airport Transfers & Taxis</h2>
        <div class="help-grid">
            <?php foreach ($transferLinks as $link): ?>
                <a href="<?php echo $link['url']; ?>" target="_blank" class="help-card" style="text-decoration:none;">
                    <span class="help-icon"><?php echo $link['icon']; ?></span>
                    <span class="hero-heroCardBadge"><?php echo $link['badge']; ?></span>
                    <h3><?php echo $link['name']; ?></h3>
                    <p style="color:#64748b; font-size:14px; margin-bottom:16px;"><?php echo $link['desc']; ?></p>
                    <span>Check Prices →</span>
                </a>
            <?php endforeach; ?>
        </div>
    </main>
</div>

<?php include 'includes/footer.php'; ?>
