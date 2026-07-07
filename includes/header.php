<?php
require_once __DIR__ . '/config.php';

$currentPage = basename($_SERVER['PHP_SELF'], '.php');

// Page-level SEO variables can be set before including this header.
// Provide robust defaults so every page has crawlable metadata.
$rawTitle = $pageTitle ?? 'Cheap Flights from India — Compare Airlines & Book Deals | Bhuraro';
$pageTitle = htmlspecialchars($rawTitle, ENT_QUOTES, 'UTF-8');

$defaultDescription = 'Bhuraro offers the cheapest flights and best travel deals. Book cheap flights from India. Compare top airlines and book budget-friendly deals. Your ultimate travel agency for global flights, car hire, and tours.';
$metaDescription = htmlspecialchars($metaDescription ?? $defaultDescription, ENT_QUOTES, 'UTF-8');

$metaKeywords = htmlspecialchars($metaKeywords ?? SEO_KEYWORDS, ENT_QUOTES, 'UTF-8');
$metaRobots = htmlspecialchars($metaRobots ?? 'index,follow', ENT_QUOTES, 'UTF-8');

// Canonical URL without query parameters
$requestPath = strtok($_SERVER['REQUEST_URI'] ?? '/', '?') ?: '/';
$canonicalUrl = htmlspecialchars(rtrim(SITE_URL, '/') . $requestPath, ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageTitle; ?></title>
    <meta name="description" content="<?php echo $metaDescription; ?>">
    <meta name="keywords" content="<?php echo $metaKeywords; ?>">
    <meta name="robots" content="<?php echo $metaRobots; ?>">
    <link rel="canonical" href="<?php echo $canonicalUrl; ?>">

    <!-- Open Graph / Social -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="<?php echo $pageTitle; ?>">
    <meta property="og:description" content="<?php echo $metaDescription; ?>">
    <meta property="og:url" content="<?php echo $canonicalUrl; ?>">
    <meta property="og:site_name" content="<?php echo htmlspecialchars(SITE_NAME, ENT_QUOTES, 'UTF-8'); ?>">
    <meta property="og:image" content="<?php echo htmlspecialchars(rtrim(SITE_URL, '/') . '/assets/images/logo_with_png.png', ENT_QUOTES, 'UTF-8'); ?>">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo $pageTitle; ?>">
    <meta name="twitter:description" content="<?php echo $metaDescription; ?>">
    <meta name="twitter:image" content="<?php echo htmlspecialchars(rtrim(SITE_URL, '/') . '/assets/images/logo_with_png.png', ENT_QUOTES, 'UTF-8'); ?>">
    <meta name="theme-color" content="#0B3C5D">
    <link rel="icon" type="image/png" href="assets/images/icon.png">
    <link rel="apple-touch-icon" href="assets/images/icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="assets/css/chatbot.css?v=<?php echo time(); ?>">
    <?php if(isset($extraCSS)) echo $extraCSS; ?>

    <!-- WebSite JSON-LD — enables Google Sitelinks Searchbox -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "<?php echo htmlspecialchars(SITE_NAME, ENT_QUOTES, 'UTF-8'); ?>",
      "url": "<?php echo htmlspecialchars(SITE_URL, ENT_QUOTES, 'UTF-8'); ?>",
      "description": "Bhuraro is an online travel booking platform offering the cheapest flights from India. Compare cheap flights, hotel deals, and travel insurance in one search.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "<?php echo htmlspecialchars(rtrim(SITE_URL,'/'), ENT_QUOTES, 'UTF-8'); ?>/blog.php?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
    </script>

    <!-- TravelAgency Organization JSON-LD — brand recognition signal -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "Bhuraro",
      "url": "<?php echo htmlspecialchars(SITE_URL, ENT_QUOTES, 'UTF-8'); ?>",
      "logo": "<?php echo htmlspecialchars(rtrim(SITE_URL,'/') . '/assets/images/logo_with_png.png', ENT_QUOTES, 'UTF-8'); ?>",
      "description": "Bhuraro is a modern travel agency and online travel booking platform for cheapest flights from India. Search cheap flights and adventure tours.",
      "knowsAbout": [
        "Bhuraro", "cheap flights from India", "cheapest flights India travel", "Bhuraro travel",
        "flight comparison", "hotel deals", "holiday packages",
        "tour packages", "car rental", "travel insurance", "adventure tours",
        "travel guides", "travel stories", "budget travel tips"
      ],
      "sameAs": [
        "<?php echo htmlspecialchars(SITE_URL, ENT_QUOTES, 'UTF-8'); ?>"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "url": "<?php echo htmlspecialchars(rtrim(SITE_URL,'/') . '/help.php', ENT_QUOTES, 'UTF-8'); ?>"
      }
    }
    </script>

    <!-- Travelpayouts Drive Script -->
    <script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1">
      (function () {
          var script = document.createElement("script");
          script.async = 1;
          script.src = 'https://tp-em.com/NDk3ODA4.js?t=497808';
          document.head.appendChild(script);
      })();
    </script>

    <!-- Travelpayouts WL Web Script -->
    <script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1">
      (function () {
            var script = document.createElement("script");
            script.async = 1;
            script.type = "module";
            script.src = "https://tpwdgt.com/wl_web/main.js?wl_id=19544";
            document.head.appendChild(script);
          })();
    </script>

    <?php if (!empty($extraCSS)) echo $extraCSS . "\n"; ?>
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
                <a href="cars.php" class="header-nav-link <?php echo $currentPage === 'cars' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="header-nav-link <?php echo $currentPage === 'tours' ? 'active' : ''; ?>">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
                    Tours
                </a>
                <a href="bucket-list.php" class="header-nav-link <?php echo $currentPage === 'bucket-list' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    Bucket List
                </a>
                <a href="medical-tourism.php" class="header-nav-link <?php echo $currentPage === 'medical-tourism' ? 'active' : ''; ?>">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    Medical Tourism
                </a>
                <a href="hospital-register.php" class="header-nav-link <?php echo $currentPage === 'hospital-register' ? 'active' : ''; ?>" style="color:#00BCD4; font-weight:700;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Become a Partner
                </a>
                <a href="blog.php" class="header-nav-link <?php echo $currentPage === 'blog' ? 'active' : ''; ?>">Blog</a>
                <a href="articles.php" class="header-nav-link <?php echo $currentPage === 'articles' ? 'active' : ''; ?>">Articles</a>
                <a href="travel-stories.php" class="header-nav-link <?php echo $currentPage === 'travel-stories' ? 'active' : ''; ?>">Travel Stories</a>
                <a href="about.php" class="header-nav-link <?php echo $currentPage === 'about' ? 'active' : ''; ?>">About</a>
                <a href="help.php" class="header-nav-link <?php echo $currentPage === 'help' ? 'active' : ''; ?>">Help</a>
                <a href="services.php" target="_blank" class="header-nav-link <?php echo $currentPage === 'services' ? 'active' : ''; ?>" style="font-weight: 700; color: #D4AF37; border: 1.5px solid #D4AF37; padding: 4px 10px; border-radius: 8px; transition: 0.3s; background: rgba(212, 175, 55, 0.05); display: inline-flex; align-items: center; gap: 4px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    All Services
                </a>
            </nav>

            <!-- Right Actions -->
            <div class="header-actions">
                <!-- User Auth Section -->
                <div style="display:inline-flex; align-items:center; margin-right: 15px;">
                    <?php if(isset($_SESSION['user_id'])): ?>
                        <span style="font-weight:600; color:#0B3C5D; margin-right:10px; font-size:14px;">Hi, <?php echo htmlspecialchars(explode(' ', $_SESSION['user_name'])[0]); ?></span>
                        <a href="logout.php" style="font-weight:600; color:#e74c3c; text-decoration:none; font-size:13px; border:1px solid #e74c3c; padding:4px 8px; border-radius:6px; transition:0.3s;">Logout</a>
                    <?php else: ?>
                        <a href="login.php" style="font-weight:600; background:#00BCD4; color:#fff; text-decoration:none; font-size:14px; padding:6px 16px; border-radius:6px; transition:0.3s;">Sign In</a>
                    <?php endif; ?>
                </div>
                <div style="position:relative;display:inline-block;">
                    <button class="header-currency-btn" id="locale-btn" onclick="document.getElementById('locale-dropdown').classList.toggle('show')">
                        <span id="locale-flag">🇮🇳</span>
                        <span id="locale-text">English (IN) | INR</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" style="margin-left:4px;"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <div id="locale-dropdown" style="display:none;position:absolute;top:100%;right:0;background:#fff;border:1px solid #e0e0e0;border-radius:10px;min-width:220px;z-index:1000;box-shadow:0 12px 32px rgba(0,0,0,.15);overflow:hidden;margin-top:6px;">
                        <div style="padding:12px 16px;font-size:12px;font-weight:700;color:#999;text-transform:uppercase;border-bottom:1px solid #f0f0f0;">Language</div>
                        <div class="locale-option" onclick="switchLang('en','🇮🇳','English (IN)')" style="padding:12px 16px;cursor:pointer;font-size:14px;display:flex;align-items:center;gap:10px;">
                            <span>🇮🇳</span> <span>English</span>
                        </div>
                        <div class="locale-option" onclick="switchLang('hi','🇮🇳','हिन्दी (IN)')" style="padding:12px 16px;cursor:pointer;font-size:14px;display:flex;align-items:center;gap:10px;">
                            <span>🇮🇳</span> <span>हिन्दी (Hindi)</span>
                        </div>
                        <div class="locale-option" onclick="switchLang('ta','🇮🇳','தமிழ் (IN)')" style="padding:12px 16px;cursor:pointer;font-size:14px;display:flex;align-items:center;gap:10px;">
                            <span>🇮🇳</span> <span>தமிழ் (Tamil)</span>
                        </div>
                        <div class="locale-option" onclick="switchLang('te','🇮🇳','తెలుగు (IN)')" style="padding:12px 16px;cursor:pointer;font-size:14px;display:flex;align-items:center;gap:10px;">
                            <span>🇮🇳</span> <span>తెలుగు (Telugu)</span>
                        </div>
                        <div class="locale-option" onclick="switchLang('bn','🇮🇳','বাংলা (IN)')" style="padding:12px 16px;cursor:pointer;font-size:14px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #f0f0f0;">
                            <span>🇮🇳</span> <span>বাংলা (Bengali)</span>
                        </div>
                        <div style="padding:12px 16px;font-size:12px;font-weight:700;color:#999;text-transform:uppercase;border-bottom:1px solid #f0f0f0;">Currency</div>
                        <div class="locale-option" onclick="switchCurrency('INR','₹')" style="padding:12px 16px;cursor:pointer;font-size:14px;">₹ INR — Indian Rupee</div>
                        <div class="locale-option" onclick="switchCurrency('USD','$')" style="padding:12px 16px;cursor:pointer;font-size:14px;">$ USD — US Dollar</div>
                        <div class="locale-option" onclick="switchCurrency('EUR','€')" style="padding:12px 16px;cursor:pointer;font-size:14px;">€ EUR — Euro</div>
                        <div class="locale-option" onclick="switchCurrency('GBP','£')" style="padding:12px 16px;cursor:pointer;font-size:14px;">£ GBP — British Pound</div>
                    </div>
                </div>

                <!-- Google Translate (hidden widget, triggered programmatically) -->
                <div id="google_translate_element" style="position:absolute;left:-9999px;opacity:0;pointer-events:none;"></div>

                <script>
                    // Show/hide dropdown
                    document.addEventListener('click', function(e) {
                        var dd = document.getElementById('locale-dropdown');
                        if (dd && !e.target.closest('#locale-btn') && !e.target.closest('#locale-dropdown')) {
                            dd.classList.remove('show');
                        }
                    });
                    var _localeStyle = document.createElement('style');
                    _localeStyle.textContent = '#locale-dropdown.show{display:block!important} .locale-option:hover{background:#f5f5f5} .goog-te-banner-frame,.skiptranslate{display:none!important} body{top:0!important}';
                    document.head.appendChild(_localeStyle);

                    // Google Translate initialization
                    function googleTranslateElementInit() {
                        new google.translate.TranslateElement({
                            pageLanguage: 'en',
                            autoDisplay: false
                        }, 'google_translate_element');

                        // After Google Translate loads, apply saved language
                        setTimeout(function() {
                            var savedLang = localStorage.getItem('bhuraro_lang') || 'en';
                            if (savedLang !== 'en') {
                                triggerGoogleTranslate(savedLang);
                            }
                        }, 1000);
                    }

                    function triggerGoogleTranslate(langCode) {
                        var select = document.querySelector('#google_translate_element select');
                        if (select) {
                            select.value = langCode;
                            select.dispatchEvent(new Event('change'));
                        }
                    }

                    var langNames = {
                        'en': 'English (IN)',
                        'hi': 'हिन्दी (IN)',
                        'ta': 'தமிழ் (IN)',
                        'te': 'తెలుగు (IN)',
                        'bn': 'বাংলা (IN)'
                    };

                    function switchLang(code, flag, label) {
                        document.getElementById('locale-flag').textContent = flag;
                        var curr = (localStorage.getItem('bhuraro_currency') || 'INR');
                        document.getElementById('locale-text').textContent = label + ' | ' + curr;
                        localStorage.setItem('bhuraro_lang', code);
                        document.getElementById('locale-dropdown').classList.remove('show');

                        // Trigger Google Translate
                        if (code === 'en') {
                            // Reset to English — remove Google Translate cookie
                            var iframe = document.querySelector('.goog-te-menu-frame');
                            if (iframe) {
                                // Try to restore original
                                var select = document.querySelector('#google_translate_element select');
                                if (select) { select.value = 'en'; select.dispatchEvent(new Event('change')); }
                            }
                            // Clear translation cookie
                            document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                            document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + location.hostname;
                            location.reload();
                        } else {
                            triggerGoogleTranslate(code);
                        }
                    }

                    function switchCurrency(code, symbol) {
                        var lang = localStorage.getItem('bhuraro_lang') || 'en';
                        var langLabel = langNames[lang] || 'English (IN)';
                        document.getElementById('locale-text').textContent = langLabel + ' | ' + code;
                        localStorage.setItem('bhuraro_currency', code);
                        document.getElementById('locale-dropdown').classList.remove('show');
                    }

                    // Restore saved preferences on load
                    (function(){
                        var lang = localStorage.getItem('bhuraro_lang') || 'en';
                        var curr = localStorage.getItem('bhuraro_currency') || 'INR';
                        var langLabel = langNames[lang] || 'English (IN)';
                        document.getElementById('locale-text').textContent = langLabel + ' | ' + curr;
                    })();
                </script>

                <!-- Load Google Translate API -->
                <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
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
        <a href="index.php" class="mobile-nav-link <?php echo $currentPage === 'index' ? 'active' : ''; ?>">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            Flights
        </a>
        <!-- <a href="hotels.php" class="mobile-nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
            Hotels
        </a> -->
        <a href="cars.php" class="mobile-nav-link <?php echo $currentPage === 'cars' ? 'active' : ''; ?>">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            Cars
        </a>
        <a href="tours.php" class="mobile-nav-link <?php echo $currentPage === 'tours' ? 'active' : ''; ?>">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
            Tours
        </a>
        <a href="bucket-list.php" class="mobile-nav-link <?php echo $currentPage === 'bucket-list' ? 'active' : ''; ?>">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" style="display:inline-block;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Bucket List
        </a>
        <a href="medical-tourism.php" class="mobile-nav-link <?php echo $currentPage === 'medical-tourism' ? 'active' : ''; ?>">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" style="display:inline-block;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            Medical Tourism
        </a>
        <a href="hospital-register.php" class="mobile-nav-link <?php echo $currentPage === 'hospital-register' ? 'active' : ''; ?>" style="color:#00BCD4;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" style="display:inline-block;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Become a Partner
        </a>
        <a href="blog.php" class="mobile-nav-link <?php echo $currentPage === 'blog' ? 'active' : ''; ?>">Blog</a>
        <a href="travel-stories.php" class="mobile-nav-link <?php echo $currentPage === 'travel-stories' ? 'active' : ''; ?>">Travel Stories</a>
    </div>
    <div class="mobile-nav-links">
        <a href="about.php" class="mobile-nav-link <?php echo $currentPage === 'about' ? 'active' : ''; ?>">About</a>
        <a href="help.php" class="mobile-nav-link <?php echo $currentPage === 'help' ? 'active' : ''; ?>">Help & Support</a>
        <a href="services.php" target="_blank" class="mobile-nav-link <?php echo $currentPage === 'services' ? 'active' : ''; ?>" style="font-weight: 700; color: #D4AF37;">All Services</a>
    </div>
</div>
