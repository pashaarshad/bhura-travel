<?php
$pageTitle = "Tours & Activities — Bhuraro";
require_once 'includes/header.php';

// Read affiliate data
$jsonData = file_get_contents('data/affiliate_links.json');
$links = json_decode($jsonData, true);

// Helper function to get local image based on name
function getTourImage($name) {
    // Direct mapping: image filename matches the item name
    $imagePath = 'assets/images/affiliate/' . $name . '.jpg';
    if (file_exists($imagePath)) {
        return $imagePath;
    }
    // Try .webp extension
    $imagePath = 'assets/images/affiliate/' . $name . '.webp';
    if (file_exists($imagePath)) {
        return $imagePath;
    }
    // Fallback for special cases
    $nameLC = strtolower($name);
    if (strpos($nameLC, 'australia') !== false) {
        return 'assets/images/affiliate/Australia orNew Zealand.jpg';
    } elseif (strpos($nameLC, 'last minute') !== false) {
        return 'assets/images/affiliate/Last Minute.webp';
    }
    // Default fallback
    return 'assets/images/affiliate/Europe.jpg';
}
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                Discover amazing tours & activities<span class="orange-dot">.</span>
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
                <a href="cars.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="kayak-tab active">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
                    Tours
                </a>
            </div>

            <!-- Search Form (Simplified: location only) -->
            <div class="kayak-search-bar" id="tours-search-bar">
                <div class="k-input-group location-group" style="flex:1; position: relative;">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <input type="text" placeholder="Where do you want to go?" class="k-input" id="tours-location-input" autocomplete="off">
                    <div class="autocomplete-dropdown" id="tours-location-results" style="display:none; position:absolute; top:100%; left:0; right:0; background:#fff; border:1px solid #ddd; border-radius:0 0 10px 10px; max-height:260px; overflow-y:auto; z-index:100; box-shadow:0 8px 24px rgba(0,0,0,.12);"></div>
                </div>

                <button class="k-search-btn" id="search-tours-btn">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                </button>
            </div>

            <script>
            (function() {
                var toursInput = document.getElementById('tours-location-input');
                var toursResults = document.getElementById('tours-location-results');
                var searchToursBtn = document.getElementById('search-tours-btn');
                if (!toursInput) return;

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
                    var val = toursInput.value.trim().toLowerCase();
                    if (val.length < 1 || !window._bhuraroLocationsReady) {
                        toursResults.style.display = 'none';
                        return;
                    }
                    var matches = window._bhuraroLocations.filter(function(a) {
                        return a.city.toLowerCase().indexOf(val) !== -1 ||
                               a.name.toLowerCase().indexOf(val) !== -1 ||
                               a.country.toLowerCase().indexOf(val) !== -1 ||
                               a.code.toLowerCase().indexOf(val) !== -1;
                    }).slice(0, 10);
                    if (matches.length === 0) { toursResults.style.display = 'none'; return; }
                    toursResults.innerHTML = matches.map(function(m) {
                        return '<div class="autocomplete-item" style="padding:12px 16px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;transition:background .15s;" onmouseover="this.style.background=\'#f5f5f5\'" onmouseout="this.style.background=\'#fff\'" data-city="' + m.city + '" data-country="' + m.country + '">' +
                            '<strong>' + m.city + '</strong>, ' + m.country + ' <span style="color:#999;font-size:12px;">(' + m.code + ')</span></div>';
                    }).join('');
                    toursResults.style.display = 'block';
                    toursResults.querySelectorAll('.autocomplete-item').forEach(function(item) {
                        item.addEventListener('mousedown', function(e) {
                            e.preventDefault();
                            toursInput.value = item.getAttribute('data-city') + ', ' + item.getAttribute('data-country');
                            toursResults.style.display = 'none';
                        });
                    });
                }

                toursInput.addEventListener('input', showSuggestions);
                toursInput.addEventListener('focus', showSuggestions);

                document.addEventListener('click', function(e) {
                    if (!e.target.closest('#tours-search-bar')) toursResults.style.display = 'none';
                });

                if (searchToursBtn) {
                    searchToursBtn.addEventListener('click', function() {
                        var q = toursInput.value.trim();
                        if (!q) { alert('Please enter a destination.'); return; }
                        var tourRadarUrl = 'https://www.tourradar.com/d/' + encodeURIComponent(q.split(',')[0].toLowerCase().replace(/\s+/g,'-')) +
                            '?utm_source=partner-traveller-1352228&utm_medium=ambassador&utm_campaign=destination';
                        window.open(tourRadarUrl, '_blank');
                    });
                }
            })();
            </script>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare with</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Viator</span>
                </label>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">TourRadar</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/Asia.jpg" alt="Asia Temple">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Europe.jpg" alt="Europe Landmarks">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/Hiking & Trekking.jpg" alt="Hiking Adventure">
                </div>
            </div>
        </div>

    </div>
</section>

<!-- Tours Content -->
<section style="padding: 64px 0; background: #FAFAFA;">
    <div class="container">
        
        <!-- Special Offers -->
        <h2 class="section-title" style="margin-bottom: 32px;">Special Offers</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['deals'] as $deal): ?>
            <div class="tour-card">
                <div class="tour-img-wrap">
                    <img src="<?php echo getTourImage($deal['name']); ?>" alt="<?php echo htmlspecialchars($deal['name']); ?>">
                </div>
                <div class="tour-content">
                    <h3><?php echo htmlspecialchars($deal['name']); ?></h3>
                    <p>Exclusive weekly deals and limited time offers.</p>
                    <a href="<?php echo $deal['url']; ?>" target="_blank" class="k-search-btn" style="display: inline-block; text-align: center; padding: 12px 24px; font-size: 14px; text-decoration: none;">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <div style="height: 64px;"></div>

        <!-- Popular Destinations -->
        <h2 class="section-title" style="margin-bottom: 32px;">Popular Destinations</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['destinations'] as $dest): ?>
            <div class="tour-card">
                <div class="tour-img-wrap">
                    <img src="<?php echo getTourImage($dest['name']); ?>" alt="<?php echo htmlspecialchars($dest['name']); ?>">
                </div>
                <div class="tour-content">
                    <h3><?php echo htmlspecialchars($dest['name']); ?></h3>
                    <p>Explore the best tours in <?php echo htmlspecialchars($dest['name']); ?>.</p>
                    <a href="<?php echo $dest['url']; ?>" target="_blank" class="k-search-btn" style="display: inline-block; text-align: center; padding: 12px 24px; font-size: 14px; text-decoration: none;">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        
        <div style="height: 64px;"></div>

        <!-- Adventure Styles -->
        <h2 class="section-title" style="margin-bottom: 32px;">Adventure Styles</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['styles'] as $style): ?>
            <div class="tour-card">
                <div class="tour-img-wrap">
                    <img src="<?php echo getTourImage($style['name']); ?>" alt="<?php echo htmlspecialchars($style['name']); ?>">
                </div>
                <div class="tour-content">
                    <h3><?php echo htmlspecialchars($style['name']); ?></h3>
                    <p>Experience unique adventures like <?php echo htmlspecialchars($style['name']); ?>.</p>
                    <a href="<?php echo $style['url']; ?>" target="_blank" class="k-search-btn" style="display: inline-block; text-align: center; padding: 12px 24px; font-size: 14px; text-decoration: none;">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

    </div>
</section>

<style>
.tour-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #e0e0e0;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
}
.tour-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
}
.tour-img-wrap {
    height: 200px;
    overflow: hidden;
}
.tour-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}
.tour-card:hover .tour-img-wrap img {
    transform: scale(1.05);
}
.tour-content {
    padding: 24px;
    flex: 1;
    display: flex;
    flex-direction: column;
}
.tour-content h3 {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 8px;
}
.tour-content p {
    font-size: 14px;
    color: #666;
    margin-bottom: 24px;
    flex: 1;
}
</style>

<?php require_once 'includes/footer.php'; ?>
