<?php
$pageTitle = "Affiliate Program";
require_once 'includes/header.php';

// Read the JSON file
$jsonData = file_get_contents('data/affiliate_links.json');
$links = json_decode($jsonData, true);
?>

<!-- Affiliate Hero Section -->
<section class="affiliate-hero">
    <div class="affiliate-hero-overlay"></div>
    <div class="container affiliate-hero-content">
        <span class="hero-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Partner Program</span>
        <h1>Turn Your Passion Into <span class="accent">Earnings</span></h1>
        <p>Join the Bhura Travel Affiliate Program. Access 2,500+ brands and 50,000+ tours. Share your love for travel and earn commissions seamlessly.</p>
        <div class="affiliate-cta-group">
            <a href="#deals" class="btn-primary">Start Earning</a>
            <a href="#how-it-works" class="btn-secondary">How it Works</a>
        </div>
    </div>
</section>

<!-- Adventurous Navigation (Sticky) -->
<div class="adventure-nav-container" id="adventureNav">
    <div class="container">
        <nav class="adventure-nav">
            <a href="#deals" class="adventure-nav-link active">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01"/></svg>
                Deals
            </a>
            <a href="#destinations" class="adventure-nav-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Destinations
            </a>
            <a href="#styles" class="adventure-nav-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/></svg>
                Adventure Styles
            </a>
            <a href="#homepage" class="adventure-nav-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                General
            </a>
        </nav>
        
        <!-- The "Adventurous" Floating Action Button Context -->
        <button class="adventure-fab" onclick="toggleAdventureMenu()" aria-label="Explore Categories">
            <svg class="compass-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
        </button>
    </div>
</div>

<div class="container main-content">
    
    <!-- Deals Section -->
    <section id="deals" class="affiliate-section">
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
    <section id="destinations" class="affiliate-section">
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
    <section id="styles" class="affiliate-section">
        <div class="section-header">
            <span class="section-label">Travel Your Way</span>
            <h2 class="section-title">Adventure Styles</h2>
            <p class="section-subtitle">From safaris to river cruises, find the perfect niche.</p>
        </div>
        <div class="affiliate-grid">
            <?php foreach ($links['styles'] as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" class="affiliate-card card-style">
                <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
                <h3><?php echo htmlspecialchars($link['name']); ?></h3>
                <span class="copy-link-text">Get Link <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h13M12 5l7 7-7 7"/></svg></span>
            </a>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- Homepage/General -->
    <section id="homepage" class="affiliate-section">
        <div class="section-header">
            <span class="section-label">General Links</span>
            <h2 class="section-title">Bhura Travel Home</h2>
        </div>
        <div class="affiliate-banner">
            <div class="affiliate-banner-content">
                <h3>Bhura Travel Homepage</h3>
                <p>The main landing page for all things Bhura Travel.</p>
            </div>
            <a href="<?php echo $links['homepage'][0]['url']; ?>" target="_blank" class="btn-primary">
                Open Homepage <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;margin-left:4px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
        </div>
    </section>

</div>

<script>
    // Smooth scroll for nav links
    document.querySelectorAll('.adventure-nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Update active state
            document.querySelectorAll('.adventure-nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Sticky Nav Logic
    window.addEventListener('scroll', function() {
        const nav = document.getElementById('adventureNav');
        if (window.scrollY > 400) {
            nav.classList.add('is-sticky');
        } else {
            nav.classList.remove('is-sticky');
        }
    });

    function toggleAdventureMenu() {
        // Just a fun interaction for the compass button
        const btn = document.querySelector('.adventure-fab');
        btn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            btn.style.transform = 'none';
        }, 1000);
    }
</script>

<?php require_once 'includes/footer.php'; ?>
