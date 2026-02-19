<?php
$pageTitle = "Flight Search Results";
include 'includes/header.php';

$origin = isset($_GET['origin']) ? $_GET['origin'] : '';
$destination = isset($_GET['destination']) ? $_GET['destination'] : '';
$date = isset($_GET['date']) ? $_GET['date'] : '';
?>

<div class="search-results-page">
    <!-- Results Header -->
    <div class="container">
        <div id="search-params-summary" class="search-summary-bar">
            <span><?php echo htmlspecialchars($origin); ?> to <?php echo htmlspecialchars($destination); ?> | <?php echo htmlspecialchars($date); ?></span>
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
                    <h3 class="filter-title">Airlines</h3>
                    <div id="airlines-filter-list">
                        <!-- Populated by JS -->
                    </div>
                </div>
            </aside>

            <!-- Main Results -->
            <main class="results-feed">
                <!-- Sorting -->
                <div class="sort-bar">
                    <button class="sort-btn active" data-sort="price">Cheapest</button>
                    <button class="sort-btn" data-sort="duration">Fastest</button>
                    <button class="sort-btn" data-sort="best">Best</button>
                </div>

                <!-- Loading State -->
                <div id="loading-spinner" class="loading-state">
                    <div class="spinner"></div>
                    <p>Searching for the best deals...</p>
                </div>

                <!-- Results List -->
                <div id="flights-list" class="flights-list">
                    <!-- Populated by JS -->
                </div>

                <!-- No Results -->
                <div id="no-results" class="no-results" style="display:none;">
                    <p>No flights found for your search.</p>
                </div>
            </main>

            <!-- Sidebar Promo -->
            <aside class="results-promo">
                <div class="sidebar-promo-card">
                    <h3>Need a hotel?</h3>
                    <p>Compare prices from top sites.</p>
                    <a href="hotels.php" class="promo-btn">Search Hotels</a>
                </div>
            </aside>
        </div>
    </div>
</div>

<script>
    // Initialize search with PHP variables
    const SEARCH_PARAMS = {
        origin: '<?php echo $origin; ?>',
        destination: '<?php echo $destination; ?>',
        departureDate: '<?php echo $date; ?>'
    };
</script>
<script src="assets/js/flights_search.js"></script>

<?php include 'includes/footer.php'; ?>
