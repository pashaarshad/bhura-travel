<?php
$pageTitle = "Car Hire & Airport Transfers — Bhuraro";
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

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Compare car hire & transfers worldwide<span class="orange-dot">.</span>
            </h1>

            <!-- Services Tabs -->
            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2"/></svg>
                    Flights
                </a>
                <!-- <a href="hotels.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z" stroke="currentColor" stroke-width="2"/></svg>
                    Stays
                </a> -->
                <a href="cars.php" class="kayak-tab active">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="kayak-tab">
                    <svg xmlns="http://www.w3.org/2000/svg" class="tab-icon" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
                    Tours
                </a>
            </div>

            <!-- Search Form (Simplified: location only) -->
            <div class="kayak-search-bar" id="cars-search-bar">
                <div class="k-input-group location-group" style="flex:1; position: relative;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Pick-up location?" class="k-input" id="cars-location-input" autocomplete="off">
                    <div class="autocomplete-dropdown" id="cars-location-results" style="display:none; position:absolute; top:100%; left:0; right:0; background:#fff; border:1px solid #ddd; border-radius:0 0 10px 10px; max-height:260px; overflow-y:auto; z-index:100; box-shadow:0 8px 24px rgba(0,0,0,.12);"></div>
                </div>

                <button class="k-search-btn" id="search-cars-btn">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                </button>
            </div>

            <script>
            (function() {
                var carsInput = document.getElementById('cars-location-input');
                var carsResults = document.getElementById('cars-location-results');
                var searchCarsBtn = document.getElementById('search-cars-btn');
                if (!carsInput) return;

                // Use global cache so data loads once across pages
                if (!window._bhuraroLocations) {
                    window._bhuraroLocations = [];
                    window._bhuraroLocationsReady = false;
                    fetch('data/airports.json')
                        .then(function(r) { return r.json(); })
                        .then(function(d) {
                            window._bhuraroLocations = d.airports || d;
                            window._bhuraroLocationsReady = true;
                        });
                }

                function showSuggestions() {
                    var val = carsInput.value.trim().toLowerCase();
                    if (val.length < 1 || !window._bhuraroLocationsReady) {
                        carsResults.style.display = 'none';
                        return;
                    }
                    var matches = window._bhuraroLocations.filter(function(a) {
                        return a.city.toLowerCase().indexOf(val) !== -1 ||
                               a.name.toLowerCase().indexOf(val) !== -1 ||
                               a.country.toLowerCase().indexOf(val) !== -1 ||
                               a.code.toLowerCase().indexOf(val) !== -1;
                    }).slice(0, 10);
                    if (matches.length === 0) { carsResults.style.display = 'none'; return; }
                    carsResults.innerHTML = matches.map(function(m) {
                        return '<div class="autocomplete-item" style="padding:12px 16px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;transition:background .15s;" onmouseover="this.style.background=\'#f5f5f5\'" onmouseout="this.style.background=\'#fff\'" data-city="' + m.city + '" data-country="' + m.country + '">' +
                            '<strong>' + m.city + '</strong>, ' + m.country + ' <span style="color:#999;font-size:12px;">(' + m.code + ')</span></div>';
                    }).join('');
                    carsResults.style.display = 'block';
                    carsResults.querySelectorAll('.autocomplete-item').forEach(function(item) {
                        item.addEventListener('mousedown', function(e) {
                            e.preventDefault();
                            carsInput.value = item.getAttribute('data-city') + ', ' + item.getAttribute('data-country');
                            carsResults.style.display = 'none';
                        });
                    });
                }

                carsInput.addEventListener('input', showSuggestions);
                carsInput.addEventListener('focus', showSuggestions);

                document.addEventListener('click', function(e) {
                    if (!e.target.closest('#cars-search-bar')) carsResults.style.display = 'none';
                });

                if (searchCarsBtn) {
                    searchCarsBtn.addEventListener('click', function() {
                        var q = carsInput.value.trim();
                        if (!q) { alert('Please enter a pick-up location.'); return; }
                        var kiwitaxiUrl = 'https://kiwitaxi.tpm.li/3fq7J6vI?query=' + encodeURIComponent(q);
                        window.open(kiwitaxiUrl, '_blank');
                    });
                }
            })();
            </script>
        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/USA.jpg" alt="Car Travel">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Europe.jpg" alt="Europe Roads">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/North America.jpg" alt="Road Trip">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Transfer Providers -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        <h2 class="section-title" style="margin-bottom: 32px;">Transfer Providers</h2>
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
