<?php
$pageTitle = "One Search. All Travel. Compare 500+ airlines & 2M+ properties.";
$metaDescription = "Bhuraro is a global travel agency platform for online travel booking. Compare cheap flights, hotel deals, holiday packages, car rental, tours and travel insurance in one powerful search.";
$metaKeywords = "travel agency, online travel booking, cheap flights, flight comparison, hotel deals, holiday packages, tour packages, car rental, airport transfers, travel insurance, travel guides, travel stories";
include 'includes/header.php';
?>

<!-- FORCE MOBILE OVERRIDE (Bypasses Cache) -->
<style>
/* ANIMATIONS (Keep global) */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 1024px) {
    /* --- Structure Matching User Sketch --- */
    .kayak-hero {
        min-height: auto !important;
        display: flex !important;
        flex-direction: column !important;
        padding: 24px 16px !important;
        background: #FAFAFA !important;
        animation: fadeIn 0.4s ease-out;
    }
    .kayak-container { display: block !important; padding: 0 !important; }
    .kayak-search-col { width: 100% !important; }
    .kayak-visual-col { display: none !important; }

    /* Headline & Sub */
    .kayak-headline { font-size: 26px !important; letter-spacing: -1px !important; margin-bottom: 4px !important; }
    .kayak-subheadline { font-size: 13px !important; margin-bottom: 20px !important; color: #666 !important; }

    /* Tabs */
    .kayak-tabs { display: flex !important; gap: 8px !important; margin-bottom: 16px !important; overflow-x: auto; padding-bottom: 5px; scrollbar-width: none; }
    .kayak-tabs::-webkit-scrollbar { display: none; }
    .kayak-tab { flex: 0 0 auto !important; height: 42px !important; min-width: 90px !important; border-radius: 10px !important; background: #fff !important; color: #444 !important; font-size: 13px !important; font-weight: 700 !important; border: 1px solid #e2e8f0 !important; }
    .kayak-tab.active { background: #FF690F !important; color: #fff !important; border-color: #FF690F !important; }

    /* Search Bar Grid (Sketch Match) */
    .kayak-search-bar {
        display: grid !important;
        gap: 12px !important;
        background: transparent !important;
        box-shadow: none !important;
        border: none !important;
    }

    .k-input-group { 
        background: #fff !important; 
        border: 1.5px solid #edf2f7 !important; 
        border-radius: 12px !important; 
        min-height: 58px !important; 
        padding: 10px 14px !important;
        display: flex !important;
        align-items: center !important;
    }

    .k-from-group, .location-group:not(.k-from-group) { width: 100% !important; }

    .date-group { 
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 10px !important;
        width: 100% !important;
    }

    .date-group .k-date-input {
        width: 100% !important;
        background: #fff !important;
        border: 1.5px solid #edf2f7 !important;
        border-radius: 12px !important;
        height: 58px !important;
        padding: 0 12px !important;
    }
    .k-date-sep { display: none !important; }

    /* Bottom Row: Guests and Search Button (Sketch Match) */
    .bottom-row-wrapper {
        display: flex !important;
        align-items: center !important;
        gap: 10px !important;
        width: 100% !important;
        margin-top: 5px !important;
    }

    .guests-group { 
        width: 75% !important; 
    }

    .k-search-btn { 
        width: 25% !important; 
        height: 58px !important; 
        min-height: 58px !important;
        background: #FF690F !important; 
        border-radius: 12px !important; 
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
        color: white !important;
        border: none !important;
        padding: 0 !important;
        box-shadow: 0 4px 12px rgba(255, 105, 15, 0.3) !important;
    }

    .k-search-btn svg { display: block !important; width: 28px !important; height: 28px !important; fill: #fff !important; }
    .k-search-btn::after { display: none !important; } 

    .k-divider { display: none !important; }
    .k-swap-btn { right: 10px !important; background: #fff !important; border: 1.5px solid #edf2f7 !important; border-radius: 50% !important; transform: rotate(90deg) !important; width: 34px !important; height: 34px !important; display: flex !important; align-items: center !important; justify-content: center !important; }
}
</style>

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

                <div class="bottom-row-wrapper">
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

<!-- ====================================================
     From the Blog — SEO featured articles section
     Keywords: travel blog, travel guides, travel stories,
     adventure tours, budget travel tips, cheap flights,
     hotel deals, holiday packages, best destinations to visit
 ==================================================== -->
<section style="padding:64px 0; background:#f8fafc;">
    <div class="container">
        <div class="section-header">
            <div class="section-header-row">
                <div>
                    <span class="section-label">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                        Travel Blog
                    </span>
                    <h2 class="section-title">From the Bhuraro Travel Blog</h2>
                    <p class="section-subtitle">Expert travel guides, adventure tour ideas, budget travel tips and real travel stories — updated weekly.</p>
                </div>
                <a href="blog.php" class="view-all-btn" style="white-space:nowrap;">View all articles →</a>
            </div>
        </div>

        <?php
        // Load latest 3 blog posts for SEO-rich homepage feature
        $homeBlogFile  = __DIR__ . '/data/blog_posts.json';
        $homeBlogPosts = [];
        if (file_exists($homeBlogFile)) {
            $hbJson = file_get_contents($homeBlogFile);
            $hbData = json_decode($hbJson, true);
            if (is_array($hbData)) {
                // Sort newest first, take 3
                usort($hbData, fn($a, $b) => strtotime($b['published_at'] ?? 'now') <=> strtotime($a['published_at'] ?? 'now'));
                $homeBlogPosts = array_slice($hbData, 0, 3);
            }
        }
        ?>

        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:24px; margin-top:8px;">
            <?php foreach ($homeBlogPosts as $hbp):
                $hbType  = $hbp['type'] ?? 'guide';
                $hbColor = $hbType === 'guide' ? '#0b84ff' : ($hbType === 'itinerary' ? '#10b981' : ($hbType === 'story' ? '#f59e0b' : '#8b5cf6'));
            ?>
            <article itemscope itemtype="https://schema.org/BlogPosting"
                     style="background:#fff; border-radius:18px; overflow:hidden;
                            box-shadow:0 4px 20px rgba(0,0,0,.07); border:1px solid #f0f0f0;
                            display:flex; flex-direction:column; transition:transform .2s,box-shadow .2s;"
                     onmouseenter="this.style.transform='translateY(-4px)';this.style.boxShadow='0 12px 36px rgba(11,132,255,.12)'"
                     onmouseleave="this.style.transform='';this.style.boxShadow='0 4px 20px rgba(0,0,0,.07)'">

                <?php if (!empty($hbp['image'])): ?>
                <div style="height:190px; overflow:hidden; position:relative;">
                    <img src="<?php echo htmlspecialchars($hbp['image'], ENT_QUOTES, 'UTF-8'); ?>"
                         alt="<?php echo htmlspecialchars($hbp['title'], ENT_QUOTES, 'UTF-8'); ?>"
                         style="width:100%;height:100%;object-fit:cover;" loading="lazy"
                         itemprop="image">
                    <span style="position:absolute;top:12px;left:12px;font-size:11px;font-weight:700;
                                 letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;
                                 border-radius:999px;color:#fff;background:<?php echo $hbColor; ?>;">
                        <?php echo htmlspecialchars(ucfirst($hbType), ENT_QUOTES, 'UTF-8'); ?>
                    </span>
                    <?php if (!empty($hbp['read_time'])): ?>
                    <span style="position:absolute;bottom:10px;right:10px;font-size:11px;color:#fff;
                                 font-weight:600;background:rgba(0,0,0,.45);padding:3px 8px;
                                 border-radius:999px;">
                        ⏱ <?php echo htmlspecialchars($hbp['read_time'], ENT_QUOTES, 'UTF-8'); ?>
                    </span>
                    <?php endif; ?>
                </div>
                <?php endif; ?>

                <div style="padding:18px 20px 20px; flex:1; display:flex; flex-direction:column;">
                    <p style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;
                               color:<?php echo $hbColor; ?>;margin-bottom:6px;">
                        📍 <?php echo htmlspecialchars($hbp['destination'] ?? 'Global', ENT_QUOTES, 'UTF-8'); ?>
                    </p>
                    <h3 itemprop="headline"
                        style="font-size:16px;font-weight:700;color:#0f172a;margin-bottom:8px;line-height:1.35;">
                        <?php echo htmlspecialchars($hbp['title'], ENT_QUOTES, 'UTF-8'); ?>
                    </h3>
                    <p style="font-size:13px;color:#6b7280;line-height:1.55;flex:1;margin-bottom:14px;">
                        <?php
                        $exc = $hbp['excerpt'] ?? '';
                        echo htmlspecialchars(strlen($exc) > 90 ? substr($exc, 0, 90) . '…' : $exc, ENT_QUOTES, 'UTF-8');
                        ?>
                    </p>
                    <div style="display:flex;align-items:center;justify-content:space-between;
                                border-top:1px solid #f3f4f6;padding-top:12px;">
                        <span style="font-size:12px;color:#9ca3af;">
                            <time itemprop="datePublished"
                                  datetime="<?php echo htmlspecialchars($hbp['published_at'] ?? '', ENT_QUOTES, 'UTF-8'); ?>">
                                <?php echo date('M j, Y', strtotime($hbp['published_at'] ?? 'now')); ?>
                            </time>
                        </span>
                        <a href="blog.php?slug=<?php echo urlencode($hbp['slug']); ?>"
                           itemprop="url"
                           style="font-size:13px;font-weight:700;color:<?php echo $hbColor; ?>;
                                  text-decoration:none;display:flex;align-items:center;gap:4px;
                                  transition:gap .2s;"
                           onmouseenter="this.style.gap='8px'"
                           onmouseleave="this.style.gap='4px'">
                            Read guide →
                        </a>
                    </div>
                </div>
            </article>
            <?php endforeach; ?>
        </div>

        <!-- SEO keyword row — natural internal linking -->
        <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            <?php
            $blogTopics = [
                ['label'=>'Adventure Tours', 'url'=>'blog.php?slug=best-adventure-tours-nepal'],
                ['label'=>'Budget Travel Tips', 'url'=>'blog.php?slug=budget-travel-india-to-southeast-asia'],
                ['label'=>'Cheap Flights Guide', 'url'=>'blog.php?slug=how-to-find-cheap-international-flights'],
                ['label'=>'Bali Honeymoon', 'url'=>'blog.php?slug=bali-honeymoon-complete-guide'],
                ['label'=>'Solo Travel Tips', 'url'=>'blog.php?slug=solo-backpacking-europe-30-days'],
                ['label'=>'New Zealand Travel', 'url'=>'blog.php?slug=new-zealand-scenic-road-trip'],
                ['label'=>'All Travel Guides', 'url'=>'blog.php'],
                ['label'=>'Travel Stories', 'url'=>'travel-stories.php'],
            ];
            foreach ($blogTopics as $bt):
            ?>
                <a href="<?php echo htmlspecialchars($bt['url'], ENT_QUOTES, 'UTF-8'); ?>"
                   style="font-size:12px;padding:6px 14px;border-radius:999px;
                          background:#e8f4ff;color:#0b84ff;text-decoration:none;
                          font-weight:600;border:1px solid #bfdbfe;
                          transition:background .2s;"
                   onmouseenter="this.style.background='#dbeafe'"
                   onmouseleave="this.style.background='#e8f4ff'">
                    <?php echo htmlspecialchars($bt['label'], ENT_QUOTES, 'UTF-8'); ?>
                </a>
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
