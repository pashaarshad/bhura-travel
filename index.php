<?php
$pageTitle = "One Search. All Travel. Compare 500+ airlines & 2M+ properties.";
$metaDescription = "Bhuraro is a global travel agency platform for online travel booking. Compare cheap flights, hotel deals, holiday packages, car rental, tours and travel insurance in one powerful search.";
$metaKeywords = "travel agency, online travel booking, cheap flights, flight comparison, hotel deals, holiday packages, tour packages, car rental, airport transfers, travel insurance, travel guides, travel stories";
include 'includes/header.php';
?>

<style>
/* Clean Blue Hero Design (Client Request) */
.clean-blue-hero {
    position: relative;
    padding: 60px 20px;
    display: flex;
    justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    min-height: calc(100vh - 70px);
    align-items: center;
    background: #f8fafc; /* Subtle light background below the form */
}

/* The solid blue top banner that cuts off halfway */
.clean-blue-hero::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 65%; /* The blue background reaches only 65% down */
    background-color: #0b7bff;
    z-index: 0;
}

.cb-container {
    max-width: 600px;
    width: 100%;
    text-align: center;
    position: relative;
    z-index: 2; /* Put content above the blue background */
}

.cb-title {
    color: white;
    font-size: 32px;
    font-weight: 800;
    margin: 0 0 20px 0;
    letter-spacing: -0.5px;
}

.cb-toggle-container {
    display: inline-flex;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 40px;
    padding: 4px;
    margin-bottom: 24px;
}

.cb-toggle-btn {
    padding: 10px 40px;
    border-radius: 40px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s;
}

.cb-toggle-btn.active {
    background: white;
    color: #0b7bff;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.cb-toggle-btn:not(.active) {
    color: white;
}

.cb-toggle-btn:not(.active):hover {
    background: rgba(255, 255, 255, 0.1);
}

/* Form Container */
.cb-form-box {
    background: white;
    border-radius: 16px;
    padding: 12px;
    box-shadow: 0 10px 30px rgba(0, 50, 150, 0.2);
    text-align: left;
}

.cb-input-row {
    display: flex;
    align-items: center;
    border-bottom: 1px solid #e2e8f0;
    padding: 5px 0;
    position: relative;
}

.cb-input-row.bottom-row {
    border-bottom: none;
    padding-top: 10px;
}

.cb-icon {
    font-size: 20px;
    color: #64748b;
    width: 40px;
    text-align: center;
}

.cb-input {
    flex: 1;
    border: none;
    padding: 12px 10px;
    font-size: 16px;
    font-weight: 600;
    color: #0f172a;
    width: 100%;
    outline: none;
    background: transparent;
}

.cb-input::placeholder {
    color: #64748b;
    font-weight: 500;
}

.cb-swap-btn {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #0b7bff;
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    z-index: 10;
}

.cb-date-guests {
    display: flex;
    gap: 15px;
    width: 100%;
}

.cb-half {
    flex: 1;
    display: flex;
    align-items: center;
}

.cb-date-input {
    border: none;
    font-size: 15px;
    font-weight: 600;
    color: #64748b;
    outline: none;
    width: 100px;
    background: transparent;
}

.cb-guest-display {
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    cursor: pointer;
}

.cb-search-btn {
    background: #f97316;
    color: white;
    width: 100%;
    border: none;
    padding: 18px;
    border-radius: 12px;
    font-size: 18px;
    font-weight: 800;
    margin-top: 16px;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(249, 115, 22, 0.3);
    transition: transform 0.2s, background 0.2s;
}

.cb-search-btn:hover {
    background: #ea580c;
    transform: translateY(-2px);
}

@media (max-width: 600px) {
    .cb-title { font-size: 26px; }
    .cb-toggle-btn { padding: 8px 25px; font-size: 15px; }
    .clean-blue-hero { padding: 30px 15px; }
    .cb-form-box { margin-bottom: 20px; }
}
</style>

<!-- Clean Blue Hero Section -->
<section class="clean-blue-hero">
    <div class="cb-container">
        
        <h1 class="cb-title">Search cheap flight tickets</h1>

        <div class="cb-toggle-container">
            <a href="index.php" class="cb-toggle-btn active">Flights</a>
            <a href="hotels.php" class="cb-toggle-btn">Hotels</a>
        </div>

        <div class="cb-form-box" id="flight-search-bar">
            <!-- Origin -->
            <div class="cb-input-row">
                <div class="cb-icon">🔍</div>
                <div style="flex:1; position:relative;">
                    <div id="origin-pills" style="position:absolute; top:12px; left:10px; z-index:5;"></div>
                    <input type="text" class="cb-input" id="origin-input" placeholder="Bengaluru" autocomplete="off" style="padding-left:10px; position:relative; z-index:1;">
                    <div class="autocomplete-dropdown" id="origin-results" style="left:0; top:100%; width:100%;"></div>
                </div>
                <button class="cb-swap-btn" onclick="swapLocations()">⇅</button>
            </div>

            <!-- Destination -->
            <div class="cb-input-row">
                <div class="cb-icon" style="opacity:0;">🔍</div> <!-- Spacer -->
                <div style="flex:1; position:relative;">
                    <div id="destination-pills" style="position:absolute; top:12px; left:10px; z-index:5;"></div>
                    <input type="text" class="cb-input" id="destination-input" placeholder="To" autocomplete="off" style="padding-left:10px; position:relative; z-index:1;">
                    <div class="autocomplete-dropdown" id="destination-results" style="left:0; top:100%; width:100%;"></div>
                </div>
            </div>

            <!-- Dates and Guests -->
            <div class="cb-input-row bottom-row">
                <div class="cb-date-guests">
                    <!-- Date Pickers -->
                    <div class="cb-half" style="border-right: 1px solid #e2e8f0;">
                        <div class="cb-icon" style="font-size:16px;">📅</div>
                        <div style="display:flex; align-items:center;">
                            <input type="date" class="cb-date-input" id="depart-date" value="<?php echo date('Y-m-d'); ?>" style="color:#0f172a; margin-right:5px;">
                            <span style="color:#cbd5e1; margin:0 5px;">-</span>
                            <input type="date" class="cb-date-input" id="return-date" value="<?php echo date('Y-m-d', strtotime('+7 days')); ?>">
                        </div>
                    </div>

                    <!-- Guests -->
                    <div class="cb-half" style="padding-left: 10px; position:relative;">
                        <div class="cb-icon" style="font-size:16px; width:30px;">👤</div>
                        <div class="cb-guest-display guests-display" onclick="toggleDropdown('flight-guests-dd')">
                            <span id="flight-guests-text">1, economy</span>
                        </div>

                        <!-- Dropdown (Hidden initially, identical logic to before) -->
                        <div class="k-dropdown" id="flight-guests-dd" style="top:45px; right:0; left:auto; width:260px; z-index:50;">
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
                                <select id="f-class" class="k-select-mini" onchange="updateFlightText()" style="padding:4px 8px; border-radius:4px; border:1px solid #ccc;">
                                    <option value="economy">Economy</option>
                                    <option value="premium">Premium</option>
                                    <option value="business">Business</option>
                                    <option value="first">First</option>
                                </select>
                            </div>
                            <div class="k-dd-done">
                                <button class="k-btn-done" style="background:#0b7bff; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer;" onclick="toggleDropdown('flight-guests-dd')">Done</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Wide Orange Search Button -->
            <button class="cb-search-btn" id="search-flights-btn">Search flights</button>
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
