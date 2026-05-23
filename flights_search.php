<?php
header("Location: index.php");
exit;
$pageTitle = "Flight Search Results | Bhuraro";
// Search results pages are useful for users but usually not ideal for indexing.
$metaRobots = 'noindex,follow';
$metaDescription = "Live flight search results from Bhuraro. Compare cheap flights and international routes from hundreds of airlines in seconds.";
include 'includes/header.php';

$origin = isset($_GET['origin']) ? htmlspecialchars($_GET['origin']) : '';
$destination = isset($_GET['destination']) ? htmlspecialchars($_GET['destination']) : '';
$date = isset($_GET['depart']) ? htmlspecialchars($_GET['depart']) : '';
$returnDate = isset($_GET['return']) ? htmlspecialchars($_GET['return']) : '';
$adults = isset($_GET['passengers']) ? htmlspecialchars($_GET['passengers']) : '1';
?>

<div class="search-results-page">
    <!-- Search Summary -->
    <div class="container">
        <div class="search-summary-bar">
            <span>
                <strong><?php echo $origin; ?></strong> → <strong><?php echo $destination; ?></strong>
                <?php if ($date) echo ' | ' . $date; ?>
                <?php if ($returnDate) echo ' — ' . $returnDate; ?>
                <?php if ($adults > 1) echo ' | ' . $adults . ' travellers'; ?>
            </span>
            <a href="index.php" style="color: var(--color-accent); font-weight: 600; font-size: 14px;">New Search</a>
        </div>
    </div>

    <!-- Results Layout -->
    <div class="container">
        <div class="results-layout">
            <!-- Sidebar Filters -->
            <aside class="results-filters">
                <div class="filter-card">
                    <h3 class="filter-title">Stops</h3>
                    <label class="filter-option"><input type="checkbox" checked> Direct</label>
                    <label class="filter-option"><input type="checkbox" checked> 1 Stop</label>
                    <label class="filter-option"><input type="checkbox" checked> 2+ Stops</label>
                </div>
                <div class="filter-card">
                    <h3 class="filter-title">Price Range</h3>
                    <label class="filter-option"><input type="checkbox" checked> Under ₹5,000</label>
                    <label class="filter-option"><input type="checkbox" checked> ₹5,000 – ₹10,000</label>
                    <label class="filter-option"><input type="checkbox" checked> ₹10,000+</label>
                </div>
                <div class="filter-card">
                    <h3 class="filter-title">Airlines</h3>
                    <div id="airlines-filter-list">
                        <!-- Populated by JS -->
                    </div>
                </div>
                <div class="filter-card">
                    <h3 class="filter-title">Departure Time</h3>
                    <label class="filter-option"><input type="checkbox" checked> Morning (6am–12pm)</label>
                    <label class="filter-option"><input type="checkbox" checked> Afternoon (12pm–6pm)</label>
                    <label class="filter-option"><input type="checkbox" checked> Evening (6pm–12am)</label>
                </div>
            </aside>

            <!-- Main Results -->
            <main class="results-feed">
                <div class="sort-bar">
                    <button class="sort-btn active" data-sort="price">💰 Cheapest</button>
                    <button class="sort-btn" data-sort="duration">⚡ Fastest</button>
                    <button class="sort-btn" data-sort="best">⭐ Best</button>
                </div>

                <!-- Loading State -->
                <div id="loading-spinner" class="loading-state">
                    <div class="spinner"></div>
                    <p style="color: var(--color-text-secondary); font-weight: 500;">Searching 500+ airlines for the best deals...</p>
                </div>

                <!-- Results List -->
                <div id="flights-list" class="flights-list">
                    <!-- Populated by JS -->
                </div>

                <!-- No Results -->
                <div id="no-results" class="no-results" style="display:none; text-align:center; padding: 64px 24px;">
                    <p style="font-size: 18px; font-weight: 600; color: var(--color-primary); margin-bottom: 12px;">No flights found</p>
                    <p style="color: var(--color-text-secondary);">Try different dates or airports</p>
                    <a href="index.php" class="deal-cta" style="display: inline-flex; margin-top: 24px; text-decoration: none;">Search Again →</a>
                </div>
            </main>

            <!-- Sidebar Promo -->
            <aside class="results-promo">
                <!-- <div class="sidebar-promo-card">
                    <h3>Need a hotel?</h3>
                    <p>Compare prices from hundreds of booking sites.</p>
                    <a href="hotels.php" class="promo-btn">Search Hotels</a>
                </div> -->
                <div class="sidebar-promo-card" style="margin-top: 16px; background: linear-gradient(135deg, #0B3C5D, #134E6F);">
                    <h3>Airport Transfer</h3>
                    <p>Pre-book a driver for your arrival.</p>
                    <a href="cars.php" class="promo-btn">Book Transfer</a>
                </div>
            </aside>
        </div>
    </div>
</div>

<script>
    const SEARCH_PARAMS = {
        origin: '<?php echo addslashes($origin); ?>',
        destination: '<?php echo addslashes($destination); ?>',
        departureDate: '<?php echo addslashes($date); ?>',
        returnDate: '<?php echo addslashes($returnDate); ?>',
        adults: '<?php echo addslashes($adults); ?>'
    };
</script>
<script src="assets/js/flights_search.js?v=<?php echo time(); ?>"></script>

<?php include 'includes/footer.php'; ?>
