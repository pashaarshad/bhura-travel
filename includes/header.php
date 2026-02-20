<?php
require_once __DIR__ . '/config.php';
$currentPage = basename($_SERVER['PHP_SELF'], '.php');
$pageTitle = htmlspecialchars($pageTitle ?? "Bhuraro — One Search. All Travel.");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageTitle; ?></title>
    <meta name="description" content="Compare flights, hotels, car rentals & tours from 500+ airlines and 2M+ properties. One search — all travel.">
    <meta name="theme-color" content="#0B3C5D">
    <link rel="icon" type="image/png" href="assets/images/icon.png">
    <link rel="apple-touch-icon" href="assets/images/icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="assets/css/chatbot.css?v=<?php echo time(); ?>">
    <?php if(isset($extraCSS)) echo $extraCSS; ?>
</head>
<body>

<!-- Header -->
<header class="header" id="mainHeader">
    <div class="container">
        <div class="header-inner">
            <!-- Logo -->
            <a href="index.php" class="header-logo">
                <img src="assets/images/logo_with_png.png" alt="Bhuraro Logo">
            </a>

            <!-- Center Navigation -->
            <nav class="header-nav">
                <a href="index.php" class="header-nav-link <?php echo $currentPage === 'index' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    Flights
                </a>
                <!-- <a href="hotels.php" class="header-nav-link <?php echo $currentPage === 'hotels' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
                    Hotels
                </a> -->
                <a href="cars.php" class="header-nav-link <?php echo $currentPage === 'cars' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="header-nav-link <?php echo $currentPage === 'tours' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                    Tours
                </a>
                <a href="about.php" class="header-nav-link <?php echo $currentPage === 'about' ? 'active' : ''; ?>">About</a>
                <a href="help.php" class="header-nav-link <?php echo $currentPage === 'help' ? 'active' : ''; ?>">Help</a>
            </nav>

            <!-- Right Actions -->
            <div class="header-actions">
                <button class="header-currency-btn" id="locale-btn">
                    <span id="locale-flag">🇮🇳</span>
                    <span id="locale-text">English (IN) | INR</span>
                </button>
                <button class="header-lang-btn" id="lang-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                    <span id="lang-code">EN</span>
                </button>
            </div>

            <!-- Mobile Menu Toggle -->
            <button class="header-mobile-toggle" onclick="toggleMobileNav()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
        </div>
    </div>
</header>

<!-- Mobile Navigation -->
<div class="mobile-nav-overlay" id="mobileNavOverlay" onclick="closeMobileNav()"></div>
<div class="mobile-nav" id="mobileNav">
    <button class="mobile-nav-close" onclick="closeMobileNav()">✕</button>
    <div class="mobile-nav-links">
        <a href="index.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            Flights
        </a>
        <!-- <a href="hotels.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
            Hotels
        </a> -->
        <a href="cars.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            Cars
        </a>
        <a href="tours.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/></svg>
            Tours
        </a>
    </div>
    <div class="mobile-nav-divider"></div>
    <div class="mobile-nav-links">
        <a href="about.php" class="mobile-nav-link">About</a>
        <a href="help.php" class="mobile-nav-link">Help & Support</a>
    </div>
</div>
