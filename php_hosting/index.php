<?php
$pageTitle = "One Search. All Travel. Travel with Trust.";
include 'includes/header.php';
?>

<!-- Hero Section -->
<section class="hero" style="background-image: linear-gradient(rgba(5, 32, 60, 0.4), rgba(5, 32, 60, 0.4)), url('assets/images/hero-flight.png')">
    <div class="container">
        <div class="hero-tabsRow">
            <button class="hero-tabBtn hero-tabBtnActive" data-service="flights">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
                <span>Flights</span>
            </button>
            <button class="hero-tabBtn" data-service="hotels">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" /></svg>
                <span>Hotels</span>
            </button>
            <button class="hero-tabBtn" data-service="cars">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" /></svg>
                <span>Car hire</span>
            </button>
        </div>

        <h1 class="hero-headline">One Search. All Travel.</h1>
        <p class="hero-subheadline">Compare 500+ airlines. Transparent pricing. Smart AI filtering.</p>

        <div class="hero-flightFormContainer">
            <!-- Flights Tab Content -->
            <div id="flight-search-container">
                <div class="search-options">
                    <label class="checkbox-label"><input type="radio" name="tripType" value="round-trip" checked> Round-trip</label>
                    <label class="checkbox-label"><input type="radio" name="tripType" value="one-way"> One-way</label>
                    <label class="checkbox-label"><input type="radio" name="tripType" value="multi-city"> Multi-city</label>
                </div>

                <div class="search-bar">
                    <div class="search-field" style="position:relative;">
                        <label class="search-label">From</label>
                        <input type="text" id="origin-input" class="search-input" placeholder="Origin City/Airport" autocomplete="off">
                        <div id="origin-results" class="autocomplete-dropdown"></div>
                    </div>
                    <div class="search-field" style="position:relative;">
                        <label class="search-label">To</label>
                        <input type="text" id="destination-input" class="search-input" placeholder="Destination City/Airport" autocomplete="off">
                        <div id="destination-results" class="autocomplete-dropdown"></div>
                    </div>
                    <div class="search-field">
                        <label class="search-label">Depart</label>
                        <input type="date" id="depart-date" class="search-input" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                    </div>
                    <div class="search-field" id="return-field">
                        <label class="search-label">Return</label>
                        <input type="date" id="return-date" class="search-input" value="<?php echo date('Y-m-d', strtotime('+14 days')); ?>">
                    </div>
                    <div class="search-field">
                        <label class="search-label">Travelers</label>
                        <input type="number" id="adults-count" class="search-input" value="1" min="1">
                    </div>
                    <button id="search-flights-btn" class="search-submit">Search</button>
                </div>
            </div>

            <!-- Hotels Tab Content -->
            <form id="hotel-search-form" class="hero-searchForm" style="display:none;" action="hotels.php">
                <div class="hero-field">
                    <label class="hero-label">Where to stay?</label>
                    <input type="text" class="hero-textInput" placeholder="City, hotel or area">
                </div>
                <div class="hero-datesGroup">
                    <div class="hero-field hero-dateField">
                        <label class="hero-label">Check-in</label>
                        <input type="date" class="hero-datepickerInput" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                    </div>
                    <div class="hero-field hero-dateField">
                        <label class="hero-label">Check-out</label>
                        <input type="date" class="hero-datepickerInput" value="<?php echo date('Y-m-d', strtotime('+14 days')); ?>">
                    </div>
                </div>
                <button type="submit" class="hero-searchBtn">Search</button>
            </form>

            <!-- Car Hire Tab Content -->
            <div id="car-links-container" class="hero-heroCardsGrid" style="display:none;">
                <div class="hero-heroCard">
                    <span class="hero-heroCardBadge">Popular</span>
                    <h3 class="hero-heroCardTitle">🚕 Airport Transfers</h3>
                    <p class="hero-heroCardDesc">Get from A to B with reliable private transfers.</p>
                    <a href="cars.php" class="hero-heroButton">View Deals</a>
                </div>
                <div class="hero-heroCard">
                    <span class="hero-heroCardBadge">Essential</span>
                    <h3 class="hero-heroCardTitle">🚙 Car Hire</h3>
                    <p class="hero-heroCardDesc">Explore at your own pace with the best car rental rates.</p>
                    <a href="cars.php" class="hero-heroButton">Compare Now</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Singapore Promo Section -->
<section class="singapore-promo">
    <div class="container">
        <div class="promo-banner-large" style="background-image: url('https://images.unsplash.com/photo-1525625239513-3932cf8e8431?q=80&w=1248&auto=format&fit=crop')">
            <div class="promo-overlay-dark"></div>
            <div class="promo-text-box">
                <div class="promo-tag">Launching from New Zealand</div>
                <h2 class="promo-h2">Explore the Pacific & Beyond</h2>
                <p class="promo-desc">From Auckland to Fiji, Bali to Bangkok — compare flights, hotels & tours across the Pacific region. One search is all you need.</p>
                <button class="promo-ctaBtn" onclick="location.href='index.php'">Discover destinations</button>
            </div>
        </div>
    </div>
</section>

<!-- Quick Links Section -->
<section style="background-color: var(--color-bg-dark); padding-bottom: 64px;">
    <div class="container">
        <div class="quick-links-grid">
            <a href="hotels.php" class="quick-link-btn">
                <span>🏨</span> Hotels
            </a>
            <a href="cars.php" class="quick-link-btn">
                <span>🚗</span> Car Hire
            </a>
            <a href="#" class="quick-link-btn">
                <span>🗼</span> Tours & Activities
            </a>
            <a href="#" class="quick-link-btn">
                <span>🛡️</span> Travel Insurance
            </a>
        </div>
    </div>
</section>

<!-- Popular Routes Section -->
<section class="pop-routes-section">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">Popular Routes from New Zealand</h2>
            <p class="section-subtitle">Discover trending destinations with the best prices from NZ</p>
        </div>
        <div class="pop-routes-grid">
            <?php
            $pop_routes = [
                ['from' => 'Auckland', 'to' => 'Nadi', 'price' => 399, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=400&fit=crop', 'airline' => 'Fiji Airways'],
                ['from' => 'Auckland', 'to' => 'Bali', 'price' => 649, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop', 'airline' => 'Air New Zealand'],
                ['from' => 'Auckland', 'to' => 'Sydney', 'price' => 299, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=400&fit=crop', 'airline' => 'Jetstar'],
                ['from' => 'Auckland', 'to' => 'Bangkok', 'price' => 799, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=400&fit=crop', 'airline' => 'Thai Airways'],
                ['from' => 'Auckland', 'to' => 'Singapore', 'price' => 699, 'img' => 'https://images.unsplash.com/photo-1525625239513-3932cf8e8431?q=80&w=400&fit=crop', 'airline' => 'Singapore Airlines'],
                ['from' => 'Wellington', 'to' => 'Melbourne', 'price' => 329, 'img' => 'https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=400&fit=crop', 'airline' => 'Qantas']
            ];
            foreach ($pop_routes as $r) {
                echo '
                <div class="pop-route-card" onclick="window.location.href=\'flights_search.php?origin='.urlencode($r['from']).'&destination='.urlencode($r['to']).'\'">
                    <div class="route-img" style="background-image: linear-gradient(to top, rgba(0,0,0,0.7), transparent), url(\''.$r['img'].'\')">
                        <div class="route-price-tag">
                            <span class="from">from</span>
                            <span class="price">$'.$r['price'].' NZD</span>
                        </div>
                    </div>
                    <div class="route-content">
                        <div class="route-path">
                            <span class="route-city">'.$r['from'].'</span>
                            <span class="route-arrow">→</span>
                            <span class="route-city">'.$r['to'].'</span>
                        </div>
                        <div class="route-airline">'.$r['airline'].'</div>
                    </div>
                </div>';
            }
            ?>
        </div>
    </div>
</section>

<!-- Hotel Promo Section -->
<section class="hotel-promo-section">
    <div class="container">
        <div class="hotel-banner" style="background-image: url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1248&auto=format&fit=crop')">
            <div class="promo-overlay-dark"></div>
            <div class="promo-text-box">
                <h2 class="promo-h2">Compare 2M+ properties</h2>
                <p class="promo-desc">From luxury resorts to budget stays — compare hotel deals from hundreds of booking sites worldwide.</p>
                <button class="promo-ctaBtn" onclick="window.location.href='hotels.php'">Find your room</button>
            </div>
        </div>
    </div>
</section>

<!-- Flight Deals Section -->
<section class="deals-section">
    <div class="container">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
                <h2 class="section-title">Flight deals from New Zealand</h2>
                <p class="section-subtitle">Here are the flight deals with the lowest prices. Act fast – they all depart within the next three months.</p>
            </div>
            <button class="btn-secondary" style="height:fit-content; border: 1px solid #ddd;">View all deals →</button>
        </div>
        <div class="deals-grid">
            <?php
            $deals = [
                ['city' => 'Nadi', 'country' => 'Fiji', 'price' => 399, 'img' => 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=300&fit=crop', 'airline' => 'FA', 'date' => 'Mon, 3 Mar'],
                ['city' => 'Bali', 'country' => 'Indonesia', 'price' => 649, 'img' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=300&fit=crop', 'airline' => 'NZ', 'date' => 'Wed, 12 Mar'],
                ['city' => 'Sydney', 'country' => 'Australia', 'price' => 299, 'img' => 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=300&fit=crop', 'airline' => 'JQ', 'date' => 'Fri, 7 Mar'],
                ['city' => 'Singapore', 'country' => 'Singapore', 'price' => 699, 'img' => 'https://images.unsplash.com/photo-1525625239513-3932cf8e8431?q=80&w=300&fit=crop', 'airline' => 'SQ', 'date' => 'Tue, 18 Mar'],
                ['city' => 'Bangkok', 'country' => 'Thailand', 'price' => 799, 'img' => 'https://images.unsplash.com/photo-1504214208698-ea1919a2f9df?q=80&w=300&fit=crop', 'airline' => 'TG', 'date' => 'Mon, 10 Mar'],
                ['city' => 'Melbourne', 'country' => 'Australia', 'price' => 329, 'img' => 'https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=300&fit=crop', 'airline' => 'QF', 'date' => 'Thu, 20 Mar']
            ];
            foreach ($deals as $d) {
                echo '
                <div class="deal-card">
                    <div class="deal-img-wrapper">
                        <img src="'.$d['img'].'" class="deal-img" alt="'.$d['city'].'">
                        <div class="deal-badge">Direct</div>
                    </div>
                    <div class="deal-content">
                        <div class="deal-city">'.$d['city'].'</div>
                        <div class="deal-country">'.$d['country'].'</div>
                        <div class="deal-info">
                            <div class="deal-airline-mini">'.$d['airline'].'</div>
                            <span class="deal-date">'.$d['date'].'</span>
                        </div>
                        <div class="deal-footer">
                            <span class="deal-label">One way from</span>
                            <span class="deal-price">$'.$d['price'].' NZD</span>
                        </div>
                    </div>
                </div>';
            }
            ?>
        </div>
    </div>
</section>

<!-- FAQ Section -->
<section class="faq-section">
    <div class="container">
        <h2 class="section-title">Travel with Trust — Bhuraro FAQ</h2>
        <div class="faq-grid">
            <div class="faq-col">
                <div class="faq-item-home">
                    <button class="faq-trigger" onclick="toggleHomeFaq(this)">
                        <span class="faq-question-text">How does Bhuraro work?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer-home">Bhuraro is a next-generation travel aggregator that searches across 500+ airlines, 2M+ hotel properties, car rental companies, and tour operators to find you the best prices — all in one search.</div>
                </div>
                <div class="faq-item-home">
                    <button class="faq-trigger" onclick="toggleHomeFaq(this)">
                        <span class="faq-question-text">How can I find the cheapest flight?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer-home">Use our smart comparison engine to search across multiple airlines and travel providers simultaneously. Our AI-powered filtering helps you find the best deals based on price, duration, and your preferences.</div>
                </div>
            </div>
            <div class="faq-col">
                <div class="faq-item-home">
                    <button class="faq-trigger" onclick="toggleHomeFaq(this)">
                        <span class="faq-question-text">Does Bhuraro compare hotels too?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer-home">Yes! Bhuraro searches and compares over 2 million hotel properties from hundreds of booking sites to find you the best accommodation deals worldwide.</div>
                </div>
                <div class="faq-item-home">
                    <button class="faq-trigger" onclick="toggleHomeFaq(this)">
                        <span class="faq-question-text">What about car hire and tours?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer-home">We compare car hire prices from all major brands and local suppliers, plus curated tours and activities through partners like Viator.</div>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
function toggleHomeFaq(btn) {
    const answer = btn.nextElementSibling;
    const isVisible = answer.style.display === 'block';
    answer.style.display = isVisible ? 'none' : 'block';
    btn.querySelector('.faq-icon').style.transform = isVisible ? 'rotate(0deg)' : 'rotate(180deg)';
}
</script>

<?php include 'includes/footer.php'; ?>
