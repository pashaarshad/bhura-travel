<?php
$pageTitle = "Tours & Activities — Discover Experiences";
include 'includes/header.php';

$tourProviders = [
    [
        'name' => 'Viator',
        'desc' => 'The world\'s largest selection of tours and activities. From walking tours to multi-day adventures in 2,500+ destinations.',
        'url' => '#',
        'badge' => 'Top Rated',
        'icon' => '🗺️'
    ],
    [
        'name' => 'TourRadar',
        'desc' => 'Multi-day organised tours from 2,500+ operators. Adventure, cultural, and luxury tours across every continent.',
        'url' => '#',
        'badge' => 'Multi-Day',
        'icon' => '🏔️'
    ],
    [
        'name' => 'Klook',
        'desc' => 'Activities, attractions & experiences at your destination. Skip-the-line passes, theme parks, and local gems.',
        'url' => 'https://klook.tpm.li/87gS6fKW',
        'badge' => 'Best in Asia',
        'icon' => '🎫'
    ],
    [
        'name' => 'GetYourGuide',
        'desc' => 'Book unforgettable experiences — culinary tours, boat trips, city passes and much more worldwide.',
        'url' => '#',
        'badge' => 'Experiences',
        'icon' => '🌍'
    ]
];

$popularTours = [
    ['name' => 'Bali Rice Terraces', 'location' => 'Bali, Indonesia', 'price' => 45, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'type' => 'Day Trip'],
    ['name' => 'Sydney Harbour Cruise', 'location' => 'Sydney, Australia', 'price' => 89, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop', 'type' => 'Cruise'],
    ['name' => 'Bangkok Temple Tour', 'location' => 'Bangkok, Thailand', 'price' => 35, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'type' => 'Cultural'],
    ['name' => 'Fiji Island Hopping', 'location' => 'Nadi, Fiji', 'price' => 120, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'type' => 'Adventure']
];
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Tours & Activities</h1>
        <p>Discover unforgettable experiences — from day trips to multi-day adventures worldwide.</p>
    </div>
</section>

<!-- Tour Providers -->
<section style="background: var(--color-bg-light);">
    <div class="container">
        <div class="providers-grid">
            <?php foreach ($tourProviders as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" rel="noopener" class="provider-card">
                <span class="provider-icon"><?php echo $link['icon']; ?></span>
                <span class="provider-badge"><?php echo $link['badge']; ?></span>
                <h3 class="provider-name"><?php echo $link['name']; ?></h3>
                <p class="provider-desc"><?php echo $link['desc']; ?></p>
                <span class="provider-link">Browse Tours →</span>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Popular Tours -->
<section class="deals-section">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">Popular Tours & Experiences</h2>
            <p class="section-subtitle">Top-rated activities from destinations Kiwis love.</p>
        </div>
        <div class="deals-grid">
            <?php foreach ($popularTours as $tour): ?>
            <div class="deal-card">
                <div class="deal-img-wrap">
                    <img src="<?php echo $tour['img']; ?>" alt="<?php echo $tour['name']; ?>">
                    <span class="deal-badge deal-badge-special"><?php echo $tour['type']; ?></span>
                </div>
                <div class="deal-body">
                    <h3 class="deal-title"><?php echo $tour['name']; ?></h3>
                    <p class="deal-desc"><?php echo $tour['location']; ?></p>
                    <div class="deal-footer">
                        <div>
                            <span class="deal-price-label">From</span>
                            <span class="deal-price">$<?php echo $tour['price']; ?> NZD</span>
                        </div>
                        <button class="deal-cta">View Tour →</button>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
