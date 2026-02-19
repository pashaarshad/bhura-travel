<?php
$pageTitle = "One Search. All Travel. Travel with Trust.";
include 'includes/header.php';
?>

<!-- Hero Section -->
<section class="hero">
    <div class="container">
        <div class="hero-content">
            <div class="hero-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Trusted by 100,000+ travellers
            </div>
            <h1 class="hero-headline">One Search. <span class="accent">All Travel.</span></h1>
            <p class="hero-subheadline">Compare 500+ airlines & 2M+ properties. Transparent pricing. Smart AI filtering.</p>

            <!-- Hero Tabs -->
            <div class="hero-tabs">
                <button class="hero-tab active" data-tab="flights">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                    Flights
                </button>
                <button class="hero-tab" data-tab="hotels">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>
                    Hotels
                </button>
                <button class="hero-tab" data-tab="cars">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>
                    Cars
                </button>
                <button class="hero-tab" data-tab="tours">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                    Tours
                </button>
                <button class="hero-tab" data-tab="packages">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                    Packages
                </button>
                <button class="hero-tab" data-tab="insurance">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Insurance
                </button>
            </div>

            <!-- Flight Search Card -->
            <div class="hero-tab-content active" id="tab-flights">
                <div class="search-card">
                    <div class="trip-options">
                        <label class="trip-option"><input type="radio" name="tripType" value="round-trip" checked> Round-trip</label>
                        <label class="trip-option"><input type="radio" name="tripType" value="one-way"> One-way</label>
                        <label class="trip-option"><input type="radio" name="tripType" value="multi-city"> Multi-city</label>
                    </div>
                    <div class="search-fields">
                        <div class="search-field" style="position:relative;">
                            <span class="search-field-label">From</span>
                            <input type="text" id="origin-input" class="search-field-input" placeholder="Origin City / Airport" autocomplete="off">
                            <div id="origin-results" class="autocomplete-dropdown"></div>
                        </div>
                        <div class="search-field" style="position:relative;">
                            <span class="search-field-label">To</span>
                            <input type="text" id="destination-input" class="search-field-input" placeholder="Destination City / Airport" autocomplete="off">
                            <div id="destination-results" class="autocomplete-dropdown"></div>
                        </div>
                        <div class="search-field">
                            <span class="search-field-label">Depart</span>
                            <input type="date" id="depart-date" class="search-field-input" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                        </div>
                        <div class="search-field" id="return-field">
                            <span class="search-field-label">Return</span>
                            <input type="date" id="return-date" class="search-field-input" value="<?php echo date('Y-m-d', strtotime('+14 days')); ?>">
                        </div>
                        <div class="search-field">
                            <span class="search-field-label">Travelers</span>
                            <input type="number" id="adults-count" class="search-field-input" value="1" min="1" max="9">
                        </div>
                        <button id="search-flights-btn" class="search-btn">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <!-- Hotels Tab -->
            <div class="hero-tab-content" id="tab-hotels">
                <div class="search-card">
                    <div class="search-fields">
                        <div class="search-field">
                            <span class="search-field-label">Destination</span>
                            <input type="text" class="search-field-input" placeholder="City, hotel, or area" id="hotel-destination">
                        </div>
                        <div class="search-field">
                            <span class="search-field-label">Check-in</span>
                            <input type="date" class="search-field-input" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>" id="hotel-checkin">
                        </div>
                        <div class="search-field">
                            <span class="search-field-label">Check-out</span>
                            <input type="date" class="search-field-input" value="<?php echo date('Y-m-d', strtotime('+14 days')); ?>" id="hotel-checkout">
                        </div>
                        <div class="search-field">
                            <span class="search-field-label">Guests</span>
                            <input type="number" class="search-field-input" value="2" min="1" max="10" id="hotel-guests">
                        </div>
                        <button class="search-btn" onclick="window.location.href='hotels.php'">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <!-- Cars Tab -->
            <div class="hero-tab-content" id="tab-cars">
                <div class="hero-cards-grid">
                    <div class="hero-card">
                        <span class="hero-card-badge">Popular</span>
                        <h3 class="hero-card-title">🚕 Airport Transfers</h3>
                        <p class="hero-card-desc">Get from A to B with reliable private transfers at fixed prices.</p>
                        <a href="cars.php" class="hero-card-btn">View Deals</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Essential</span>
                        <h3 class="hero-card-title">🚙 Car Hire</h3>
                        <p class="hero-card-desc">Explore at your own pace with the best car rental rates worldwide.</p>
                        <a href="cars.php" class="hero-card-btn">Compare Now</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">New</span>
                        <h3 class="hero-card-title">🚆 Trains & Buses</h3>
                        <p class="hero-card-desc">Compare rail and bus routes across Europe, Asia and beyond.</p>
                        <a href="cars.php" class="hero-card-btn">Explore Routes</a>
                    </div>
                </div>
            </div>

            <!-- Tours Tab -->
            <div class="hero-tab-content" id="tab-tours">
                <div class="hero-cards-grid">
                    <div class="hero-card">
                        <span class="hero-card-badge">Trending</span>
                        <h3 class="hero-card-title">🏝️ Day Trips</h3>
                        <p class="hero-card-desc">Explore top-rated day trips and activities at every destination.</p>
                        <a href="tours.php" class="hero-card-btn">Browse Tours</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Popular</span>
                        <h3 class="hero-card-title">🗺️ Multi-Day Tours</h3>
                        <p class="hero-card-desc">Curated multi-day itineraries from trusted tour operators worldwide.</p>
                        <a href="tours.php" class="hero-card-btn">View Tours</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Adventure</span>
                        <h3 class="hero-card-title">🎿 Outdoor & Sports</h3>
                        <p class="hero-card-desc">Diving, hiking, skiing — find your next outdoor adventure.</p>
                        <a href="tours.php" class="hero-card-btn">Discover</a>
                    </div>
                </div>
            </div>

            <!-- Packages Tab -->
            <div class="hero-tab-content" id="tab-packages">
                <div class="hero-cards-grid">
                    <div class="hero-card">
                        <span class="hero-card-badge">Best Value</span>
                        <h3 class="hero-card-title">✈️ Flight + Hotel</h3>
                        <p class="hero-card-desc">Save up to 40% when you bundle your flight and hotel together.</p>
                        <a href="packages.php" class="hero-card-btn">View Packages</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">All-Inclusive</span>
                        <h3 class="hero-card-title">🏖️ Holiday Packages</h3>
                        <p class="hero-card-desc">All-inclusive resort packages to the world's best beach destinations.</p>
                        <a href="packages.php" class="hero-card-btn">Explore</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Custom</span>
                        <h3 class="hero-card-title">🎒 Build Your Trip</h3>
                        <p class="hero-card-desc">Mix flights, hotels, tours and cars into your perfect trip.</p>
                        <a href="packages.php" class="hero-card-btn">Start Building</a>
                    </div>
                </div>
            </div>

            <!-- Insurance Tab -->
            <div class="hero-tab-content" id="tab-insurance">
                <div class="hero-cards-grid">
                    <div class="hero-card">
                        <span class="hero-card-badge">Essential</span>
                        <h3 class="hero-card-title">🛡️ Travel Insurance</h3>
                        <p class="hero-card-desc">Compare travel insurance from top providers with instant quotes.</p>
                        <a href="insurance.php" class="hero-card-btn">Get Quote</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Popular</span>
                        <h3 class="hero-card-title">🏥 Medical Cover</h3>
                        <p class="hero-card-desc">Comprehensive medical coverage for international travel.</p>
                        <a href="insurance.php" class="hero-card-btn">Compare Plans</a>
                    </div>
                    <div class="hero-card">
                        <span class="hero-card-badge">Recommended</span>
                        <h3 class="hero-card-title">✈️ Trip Protection</h3>
                        <p class="hero-card-desc">Cancellation, delay and baggage protection for peace of mind.</p>
                        <a href="insurance.php" class="hero-card-btn">Learn More</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Services Strip -->
<section class="services-strip">
    <div class="container">
        <div class="services-grid">
            <a href="index.php" class="service-link">
                <span class="service-link-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                </span>
                Flights
            </a>
            <a href="hotels.php" class="service-link">
                <span class="service-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
                </span>
                Hotels
            </a>
            <a href="cars.php" class="service-link">
                <span class="service-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/></svg>
                </span>
                Cars & Transfers
            </a>
            <a href="tours.php" class="service-link">
                <span class="service-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/></svg>
                </span>
                Tours & Activities
            </a>
            <a href="insurance.php" class="service-link">
                <span class="service-link-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                Travel Insurance
            </a>
        </div>
    </div>
</section>

<!-- Deals Section -->
<section class="deals-section">
    <div class="container">
        <div class="section-header">
            <div class="section-header-row">
                <div>
                    <span class="section-label">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z"/></svg>
                        Hot Deals
                    </span>
                    <h2 class="section-title">Flight Deals from New Zealand</h2>
                    <p class="section-subtitle">The lowest prices departing within the next three months. Act fast — these won't last.</p>
                </div>
                <button class="view-all-btn">View all deals →</button>
            </div>
        </div>
        <div class="deals-grid">
            <?php
            $deals = [
                ['city' => 'Nadi', 'country' => 'Fiji', 'price' => 399, 'was' => 549, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'badge' => 'hot', 'save' => '27%', 'desc' => 'Direct flights from Auckland'],
                ['city' => 'Bali', 'country' => 'Indonesia', 'price' => 649, 'was' => 899, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'badge' => 'save', 'save' => '28%', 'desc' => 'Via Singapore or Kuala Lumpur'],
                ['city' => 'Sydney', 'country' => 'Australia', 'price' => 299, 'was' => 399, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop', 'badge' => 'hot', 'save' => '25%', 'desc' => 'Multiple daily departures'],
                ['city' => 'Bangkok', 'country' => 'Thailand', 'price' => 799, 'was' => 1099, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'badge' => 'special', 'save' => '27%', 'desc' => 'Thai Airways & Air NZ']
            ];
            foreach ($deals as $d):
            ?>
            <div class="deal-card" onclick="window.location.href='flights_search.php?destination=<?php echo urlencode($d['city']); ?>'">
                <div class="deal-img-wrap">
                    <img src="<?php echo $d['img']; ?>" alt="<?php echo $d['city']; ?>">
                    <span class="deal-badge deal-badge-<?php echo $d['badge']; ?>">
                        <?php echo $d['badge'] === 'hot' ? '🔥 Hot Deal' : ($d['badge'] === 'save' ? 'Big Savings' : '⭐ Special'); ?>
                    </span>
                    <span class="deal-save-tag">Save <?php echo $d['save']; ?></span>
                </div>
                <div class="deal-body">
                    <h3 class="deal-title"><?php echo $d['city']; ?></h3>
                    <p class="deal-desc"><?php echo $d['desc']; ?></p>
                    <div class="deal-footer">
                        <div>
                            <span class="deal-price-label">One way from</span>
                            <span class="deal-price">$<?php echo $d['price']; ?> NZD</span>
                        </div>
                        <button class="deal-cta">View Deal →</button>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Popular Destinations -->
<section class="destinations-section">
    <div class="container">
        <div class="section-header">
            <span class="section-label">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                Popular Destinations
            </span>
            <h2 class="section-title">Where Kiwis Love to Go</h2>
            <p class="section-subtitle">Trending destinations from New Zealand — from tropical islands to vibrant cities.</p>
        </div>
        <div class="destinations-grid">
            <?php
            $destinations = [
                ['name' => 'Fiji', 'price' => 399, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop'],
                ['name' => 'Australia', 'price' => 299, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop'],
                ['name' => 'Bali', 'price' => 649, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop'],
                ['name' => 'Thailand', 'price' => 799, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop'],
                ['name' => 'Dubai', 'price' => 1199, 'img' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=400&fit=crop']
            ];
            foreach ($destinations as $dest):
            ?>
            <div class="dest-card" onclick="window.location.href='flights_search.php?destination=<?php echo urlencode($dest['name']); ?>'">
                <img src="<?php echo $dest['img']; ?>" alt="<?php echo $dest['name']; ?>">
                <div class="dest-overlay">
                    <h3 class="dest-name"><?php echo $dest['name']; ?></h3>
                    <p class="dest-starting">From <strong>$<?php echo $dest['price']; ?> NZD</strong></p>
                    <span class="dest-explore-btn">Explore →</span>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Promo Banner -->
<section class="promo-section">
    <div class="container">
        <div class="promo-banner">
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1248&auto=format&fit=crop" alt="Hotels">
            <div class="promo-banner-overlay"></div>
            <div class="promo-banner-content">
                <span class="promo-tag">Hotels & Accommodation</span>
                <h2 class="promo-title">Compare 2M+ Properties Worldwide</h2>
                <p class="promo-desc">From luxury resorts to budget stays — compare hotel deals from hundreds of booking sites in one search.</p>
                <button class="promo-cta" onclick="window.location.href='hotels.php'">
                    Find your room →
                </button>
            </div>
        </div>
    </div>
</section>

<!-- Popular Routes -->
<section class="routes-section">
    <div class="container">
        <div class="section-header">
            <div class="section-header-row">
                <div>
                    <span class="section-label">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                        Popular Routes
                    </span>
                    <h2 class="section-title">Trending Flight Routes</h2>
                    <p class="section-subtitle">Most searched routes from New Zealand right now</p>
                </div>
                <button class="view-all-btn">View all routes →</button>
            </div>
        </div>
        <div class="routes-grid">
            <?php
            $routes = [
                ['from' => 'Auckland', 'to' => 'Nadi', 'price' => 399, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'airline' => 'Fiji Airways'],
                ['from' => 'Auckland', 'to' => 'Sydney', 'price' => 299, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop', 'airline' => 'Jetstar'],
                ['from' => 'Auckland', 'to' => 'Bali', 'price' => 649, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'airline' => 'Air New Zealand'],
                ['from' => 'Auckland', 'to' => 'Bangkok', 'price' => 799, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'airline' => 'Thai Airways'],
                ['from' => 'Auckland', 'to' => 'Singapore', 'price' => 699, 'img' => 'https://images.unsplash.com/photo-1525625239513-3932cf8e8431?q=80&w=400&fit=crop', 'airline' => 'Singapore Airlines'],
                ['from' => 'Wellington', 'to' => 'Melbourne', 'price' => 329, 'img' => 'https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=400&fit=crop', 'airline' => 'Qantas']
            ];
            foreach ($routes as $r):
            ?>
            <div class="route-card" onclick="window.location.href='flights_search.php?origin=<?php echo urlencode($r['from']); ?>&destination=<?php echo urlencode($r['to']); ?>'">
                <div class="route-card-img">
                    <img src="<?php echo $r['img']; ?>" alt="<?php echo $r['to']; ?>">
                    <div class="route-price-tag">
                        <span class="route-price-from">from</span>
                        <span class="route-price-amount">$<?php echo $r['price']; ?></span>
                    </div>
                </div>
                <div class="route-card-body">
                    <div class="route-path">
                        <span class="route-city"><?php echo $r['from']; ?></span>
                        <span class="route-arrow">→</span>
                        <span class="route-city"><?php echo $r['to']; ?></span>
                    </div>
                    <span class="route-airline"><?php echo $r['airline']; ?></span>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Why Bhuraro -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <span class="section-label" style="justify-content: center;">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                Why Bhuraro
            </span>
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

<!-- FAQ Section -->
<section class="faq-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Frequently Asked Questions</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Everything you need to know about travelling with Bhuraro.</p>
        </div>
        <div class="faq-grid">
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>How does Bhuraro work?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Bhuraro is a next-generation travel aggregator that searches across 500+ airlines, 2M+ hotel properties, car rental companies, and tour operators to find you the best prices — all in one search. We redirect you to our trusted partners to complete your booking.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>How can I find the cheapest flight?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Use our smart comparison engine to search across multiple airlines and travel providers simultaneously. Our AI-powered filtering helps you find the best deals based on price, duration, and your preferences.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Is Bhuraro free to use?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Yes, Bhuraro is completely free for travellers. We earn a small commission from our partners when you book through our links. This means you always get unbiased results at the same prices you'd find elsewhere.</div>
                </div>
            </div>
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Does Bhuraro compare hotels too?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Yes! Bhuraro searches and compares over 2 million hotel properties from hundreds of booking sites to find you the best accommodation deals worldwide.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>What about car hire and tours?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">We compare car hire prices from all major brands and local suppliers, plus curated tours and activities through partners like Viator and TourRadar.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Do I book directly on Bhuraro?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Bhuraro compares prices and redirects you to the provider's website to complete your booking. This ensures you always deal directly with trusted airlines, hotels, and tour operators.</div>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = answer.classList.contains('show');
    
    // Close all
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('show'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
    
    // Open this one if it was closed
    if (!isOpen) {
        answer.classList.add('show');
        icon.style.transform = 'rotate(180deg)';
    }
}
</script>

<?php include 'includes/footer.php'; ?>
