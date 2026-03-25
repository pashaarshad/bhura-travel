<?php
$pageTitle = "One Search. All Travel. Compare 500+ airlines & 2M+ properties.";
$metaDescription = "Bhuraro is a global travel agency platform for online travel booking. Compare cheap flights, hotel deals, holiday packages, car rental, tours and travel insurance in one powerful search.";
$metaKeywords = "travel agency, online travel booking, cheap flights, flight comparison, hotel deals, holiday packages, tour packages, car rental, airport transfers, travel insurance, travel guides, travel stories";
include 'includes/header.php';
?>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        
        <!-- Left Side: Search Interface -->
        <div class="kayak-search-col">
            <h1 class="kayak-headline">
                One Search. All Travel<span class="orange-dot">.</span>
            </h1>
            <p class="kayak-subheadline">Compare 500+ airlines & 2M+ properties. Transparent pricing. Smart AI filtering.</p>

            <!-- Services Tabs -->
            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab active">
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
                <a href="tours.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
                    Tours
                </a>
            </div>

            <!-- Trip Type Selector -->
            <div class="k-trip-type">
                <select id="trip-type" class="k-select-mini">
                    <option value="return">Return</option>
                    <option value="oneway">One-way</option>
                    <option value="multi">Multi-city</option>
                </select>
            </div>

            <!-- Search Form -->
            <div class="kayak-search-bar" id="flight-search-bar">
                <div class="k-input-group location-group k-from-group">
                    <div class="k-pill-container" id="origin-pills">
                        <!-- Pills will be injected here -->
                    </div>
                    <input type="text" placeholder="From?" class="k-input" id="origin-input" autocomplete="off">
                    <button class="k-swap-btn" onclick="swapLocations()" title="Swap">⇄</button>
                    <div class="autocomplete-dropdown" id="origin-results"></div>
                </div>

                <div class="k-input-group location-group">
                    <div class="k-pill-container" id="destination-pills">
                        <!-- Pills will be injected here -->
                    </div>
                    <input type="text" placeholder="To?" class="k-input" id="destination-input" autocomplete="off">
                    <div class="autocomplete-dropdown" id="destination-results"></div>
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group date-group">
                    <input type="date" class="k-date-input" id="depart-date" value="<?php echo date('Y-m-d'); ?>">
                    <span class="k-date-sep">–</span>
                    <input type="date" class="k-date-input" id="return-date" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                </div>

                <div class="k-divider"></div>

                <div class="k-input-group guests-group">
                    <div class="guests-display k-dropdown-trigger" onclick="toggleDropdown('flight-guests-dd')">
                        <span id="flight-guests-text">1 adult, Economy</span>
                    </div>
                    <!-- Guests Dropdown -->
                    <div class="k-dropdown" id="flight-guests-dd">
                        <div class="k-dd-row">
                            <span>Adults</span>
                            <div class="k-counter">
                                <button onclick="updateCount('f-adults',-1)">−</button>
                                <span id="f-adults">1</span>
                                <button onclick="updateCount('f-adults',1)">+</button>
                            </div>
                        </div>
                        <div class="k-dd-row">
                            <span>Children</span>
                            <div class="k-counter">
                                <button onclick="updateCount('f-children',-1)">−</button>
                                <span id="f-children">0</span>
                                <button onclick="updateCount('f-children',1)">+</button>
                            </div>
                        </div>
                        <div class="k-dd-row">
                            <span>Class</span>
                            <select id="f-class" class="k-select-mini" onchange="updateFlightText()">
                                <option>Economy</option>
                                <option>Premium Economy</option>
                                <option>Business</option>
                                <option>First</option>
                            </select>
                        </div>
                        <div class="k-dd-done">
                            <button class="k-btn-done" onclick="toggleDropdown('flight-guests-dd')">Done</button>
                        </div>
                    </div>
                </div>

                <button class="k-search-btn" id="search-flights-btn">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                </button>
            </div>

            <!-- Comparison Checkbox -->
            <div class="k-compare-row">
                <span class="k-compare-label">Compare with</span>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Skyscanner</span>
                </label>
                <label class="k-checkbox">
                    <input type="checkbox" checked>
                    <span class="checkmark"></span>
                    <span class="label-text">Expedia</span>
                </label>
                <label class="k-checkbox" style="margin-left: auto;">
                    <input type="checkbox">
                    <span class="checkmark"></span>
                    <span class="label-text">Direct flights only</span>
                </label>
            </div>

        </div>

        <!-- Right Side: Image Collage -->
        <div class="kayak-visual-col">
            <div class="collage-grid">
                <div class="collage-item large">
                    <img src="assets/images/affiliate/Europe.jpg" alt="Europe Travel">
                </div>
                <div class="collage-item small-top">
                    <img src="assets/images/affiliate/Asia.jpg" alt="Travel Deals">
                </div>
                <div class="collage-item small-bottom">
                    <img src="assets/images/affiliate/Hiking & Trekking.jpg" alt="Adventure">
                </div>
            </div>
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
                    <h2 class="section-title">Flight Deals from Indian Cities</h2>
                    <p class="section-subtitle">The lowest prices departing within the next three months. Act fast — these won't last.</p>
                </div>
                <button class="view-all-btn">View all deals →</button>
            </div>
        </div>
        <div class="deals-grid">
            <?php
            $deals = [
                ['city' => 'Dubai', 'country' => 'UAE', 'price' => 15999, 'was' => 22999, 'img' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=400&fit=crop', 'badge' => 'hot', 'save' => '30%', 'desc' => 'Direct flights from Chennai'],
                ['city' => 'Bali', 'country' => 'Indonesia', 'price' => 24999, 'was' => 35999, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'badge' => 'save', 'save' => '31%', 'desc' => 'Via Singapore or Kuala Lumpur'],
                ['city' => 'Singapore', 'country' => 'Singapore', 'price' => 12999, 'was' => 18999, 'img' => 'assets/images/affiliate/singapore.png', 'badge' => 'hot', 'save' => '32%', 'desc' => 'Multiple daily departures'],
                ['city' => 'Bangkok', 'country' => 'Thailand', 'price' => 11999, 'was' => 16999, 'img' => 'assets/images/affiliate/thailand.jfif', 'badge' => 'special', 'save' => '29%', 'desc' => 'Thai Airways & IndiGo']
            ];
            foreach ($deals as $d):
            ?>
            <div class="deal-card" onclick="window.location.href='flights_search.php?origin=DEL&destination=<?php echo urlencode($d['city']); ?>'">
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
                            <span class="deal-price">₹<?php echo number_format($d['price']); ?></span>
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
            <h2 class="section-title">Where Indians Love to Go</h2>
            <p class="section-subtitle">Trending destinations — from tropical islands to vibrant cities.</p>
        </div>
        <div class="destinations-grid">
            <?php
            $destinations = [
                ['name' => 'Dubai', 'price' => 15999, 'img' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=400&fit=crop'],
                ['name' => 'Singapore', 'price' => 12999, 'img' => 'assets/images/affiliate/singapore.png'],
                ['name' => 'Bali', 'price' => 24999, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop'],
                ['name' => 'Thailand', 'price' => 11999, 'img' => 'assets/images/affiliate/thailand.jfif'],
                ['name' => 'Maldives', 'price' => 29999, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop']
            ];
            foreach ($destinations as $dest):
            ?>
            <div class="dest-card" onclick="window.location.href='flights_search.php?origin=DEL&destination=<?php echo urlencode($dest['name']); ?>'">
                <img src="<?php echo $dest['img']; ?>" alt="<?php echo $dest['name']; ?>">
                <div class="dest-overlay">
                    <h3 class="dest-name"><?php echo $dest['name']; ?></h3>
                    <p class="dest-starting">From <strong>₹<?php echo number_format($dest['price']); ?></strong></p>
                    <span class="dest-explore-btn">Explore →</span>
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
                    <div class="faq-answer">Bhuraro is a next-generation travel aggregator that searches across 500+ airlines, 2M+ hotel properties, car rental companies, and tour operators to find you the best prices — all in one search.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>How can I find the cheapest flight?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Use our smart comparison engine to search across multiple airlines and travel providers simultaneously. Our AI-powered filtering helps you find the best deals.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Is Bhuraro free to use?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Yes, Bhuraro is completely free for travellers. We earn a small commission from our partners when you book through our links.</div>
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
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('show'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
    if (!isOpen) {
        answer.classList.add('show');
        icon.style.transform = 'rotate(180deg)';
    }
}
</script>

<?php include 'includes/footer.php'; ?>
