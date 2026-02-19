<?php
require_once __DIR__ . '/config.php';
$currentPage = basename($_SERVER['PHP_SELF'], '.php');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? htmlspecialchars($pageTitle) . " | Bhuraro" : "Bhuraro — One Search. All Travel. Travel with Trust."; ?></title>
    <meta name="description" content="Compare flights, hotels, car rentals & tours from 500+ airlines and 2M+ properties. One search — all travel.">
    <meta name="theme-color" content="#0B3C5D">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
    <?php if(isset($extraCSS)) echo $extraCSS; ?>
</head>
<body>

<!-- Header -->
<header class="header" id="mainHeader">
    <div class="container">
        <div class="header-inner">
            <!-- Logo -->
            <a href="index.php" class="header-logo">
                <span class="header-logo-text">BHURARO<span class="header-logo-dot">.</span></span>
            </a>

            <!-- Center Navigation
            <nav class="header-nav">
                <a href="index.php" class="header-nav-link <?php echo $currentPage === 'index' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
                    Flights
                </a>
                <a href="hotels.php" class="header-nav-link <?php echo $currentPage === 'hotels' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
                    Hotels
                </a>
                <a href="cars.php" class="header-nav-link <?php echo $currentPage === 'cars' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="header-nav-link <?php echo $currentPage === 'tours' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                    Tours
                </a>
                <a href="packages.php" class="header-nav-link <?php echo $currentPage === 'packages' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                    Packages
                </a>
                <a href="insurance.php" class="header-nav-link <?php echo $currentPage === 'insurance' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Insurance
                </a>
            </nav> -->

            <!-- Right Actions -->
            <div class="header-actions">
                <button class="header-currency-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                    NZD
                </button>
                <button class="header-lang-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                    EN
                </button>
                <a href="affiliates.php" class="header-nav-link" style="margin-right: 8px;">Partner</a>
                <a href="admin/" class="header-login-btn">Login</a>
                <a href="admin/" class="header-signup-btn">Sign Up</a>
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
            Flights
        </a>
        <a href="hotels.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
            Hotels
        </a>
        <a href="cars.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            Cars
        </a>
        <a href="tours.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/></svg>
            Tours
        </a>
        <a href="packages.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
            Packages
        </a>
        <a href="insurance.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Insurance
        </a>
    </div>
    <div class="mobile-nav-divider"></div>
    <div class="mobile-nav-links">
        <a href="about.php" class="mobile-nav-link">About</a>
        <a href="affiliates.php" class="mobile-nav-link">Partner Program</a>
        <a href="help.php" class="mobile-nav-link">Help & Support</a>
    </div>
    <div class="mobile-nav-auth">
        <a href="admin/" class="header-login-btn" style="text-align:center; display:block;">Login</a>
        <a href="admin/" class="header-signup-btn" style="text-align:center; display:block;">Sign Up</a>
    </div>
</div>
