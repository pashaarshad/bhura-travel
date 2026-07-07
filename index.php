<?php require_once 'includes/config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cheap Flights from India — Compare Airlines & Book Deals | Bhuraro</title>
    <meta name="description" content="Bhuraro offers the cheapest flights and best travel deals. Book cheap flights from India. Compare top airlines and book budget-friendly deals. Your ultimate travel agency for global flights, car hire, and tours.">
    <meta name="keywords" content="Bhuraro, cheap flights from India, cheapest flights India travel, Bhuraro travel agency, online travel booking, cheap flights, flight comparison India, compare airlines">
    <meta name="robots" content="index,follow">
    <link rel="canonical" href="https://bhuraro.com/index.php">

    <!-- Open Graph / Social -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="Cheap Flights from India — Compare Airlines & Book Deals | Bhuraro">
    <meta property="og:description" content="Bhuraro offers the cheapest flights and best travel deals. Book cheap flights from India. Compare top airlines and book budget-friendly deals. Your ultimate travel agency for global flights, car hire, and tours.">
    <meta property="og:url" content="https://bhuraro.com/index.php">
    <meta property="og:site_name" content="Bhuraro">
    <meta property="og:image" content="https://bhuraro.com/assets/images/logo_with_png.png">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Cheap Flights from India — Compare Airlines & Book Deals | Bhuraro">
    <meta name="twitter:description" content="Bhuraro offers the cheapest flights and best travel deals. Book cheap flights from India. Compare top airlines and book budget-friendly deals. Your ultimate travel agency for global flights, car hire, and tours.">
    <meta name="twitter:image" content="https://bhuraro.com/assets/images/logo_with_png.png">
    <meta name="theme-color" content="#0B3C5D">
    <link rel="icon" type="image/png" href="assets/images/icon.png">
    <link rel="apple-touch-icon" href="assets/images/icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="assets/css/chatbot.css?v=<?php echo time(); ?>">
    
    <!-- Mobile Responsive Overrides -->
    <style>
    .header .container {
        max-width: 1200px;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(5px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 1024px) {
        .header-inner { height: 76px !important; }
        .header-logo img { height: 132px !important; }

        .kayak-hero {
            min-height: calc(100vh - 76px) !important;
            min-height: calc(100dvh - 76px) !important;
            padding: 10px 16px 14px !important;
            background: #FAFAFA !important;
            animation: fadeIn 0.4s ease-out;
        }
        .kayak-container { display: block !important; padding: 0 !important; }
        .kayak-visual-col { display: none !important; }
        .kayak-headline { font-size: 26px !important; letter-spacing: -1px !important; margin-bottom: 4px !important; }
        .kayak-subheadline { font-size: 13px !important; margin-bottom: 10px !important; color: #666 !important; }

        .kayak-tabs { margin-bottom: 12px !important; }
        .k-trip-type { margin-bottom: 8px !important; }

        .kayak-tab { flex: 0 0 auto !important; height: 42px !important; min-width: 90px !important; border-radius: 10px !important; background: #fff !important; color: #444 !important; font-size: 13px !important; font-weight: 700 !important; border: 1px solid #e2e8f0 !important; }
        .kayak-tab.active {
            background: #00BCD4 !important;
            color: #fff !important;
            border-color: #00BCD4 !important;
            box-shadow: 0 4px 12px rgba(0, 188, 212, 0.28) !important;
        }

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

        .date-group { 
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 10px !important;
            width: 100% !important;
            background: transparent !important;
            border: none !important;
            padding: 0 !important;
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

        .bottom-row-wrapper {
            display: flex !important;
            align-items: center !important;
            gap: 10px !important;
            width: 100% !important;
        }
        .guests-group { width: 75% !important; }
        .k-search-btn { 
            width: 25% !important; 
            min-height: 58px !important;
            background: #0B3C5D !important; 
            border-radius: 12px !important; 
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            color: white !important;
            border: none !important;
            padding: 0 !important;
        }
        .k-search-btn svg { display: block !important; width: 24px !important; height: 24px !important; fill: #fff !important; }
        .k-search-btn .btn-text { display: none !important; }
        .k-divider, .k-compare-row { display: none !important; }
        .k-swap-btn { right: 10px !important; background: #fff !important; border: 1.5px solid #edf2f7 !important; border-radius: 50% !important; transform: rotate(90deg) !important; width: 34px !important; height: 34px !important; }
    }
    </style>

    <!-- WebSite JSON-LD -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Bhuraro",
      "url": "https://bhuraro.com",
      "description": "Bhuraro is an online travel booking platform offering the cheapest flights from India. Compare cheap flights, hotel deals, and travel insurance in one search.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://bhuraro.com/blog.php?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
    </script>

    <!-- TravelAgency Organization JSON-LD -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "Bhuraro",
      "url": "https://bhuraro.com",
      "logo": "https://bhuraro.com/assets/images/logo_with_png.png",
      "description": "Bhuraro is a modern travel agency and online travel booking platform for cheapest flights from India. Search cheap flights and adventure tours.",
      "knowsAbout": [
        "Bhuraro", "cheap flights from India", "cheapest flights India travel", "Bhuraro travel",
        "flight comparison", "hotel deals", "holiday packages",
        "tour packages", "car rental", "travel insurance", "adventure tours",
        "travel guides", "travel stories", "budget travel tips"
      ],
      "sameAs": [
        "https://bhuraro.com"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "url": "https://bhuraro.com/help.php"
      }
    }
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
</head>
<body>

<!-- Header -->
<header class="header" id="mainHeader">
    <div class="container">
        <div class="header-inner">
            <a href="index.php" class="header-logo">
                <img src="assets/images/logo_with_png.png" alt="Bhuraro Logo">
            </a>
            <nav class="header-nav">
                <a href="index.php" class="header-nav-link active">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    Flights
                </a>
                <a href="cars.php" class="header-nav-link ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="header-nav-link ">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
                    Tours
                </a>
                <a href="bucket-list.php" class="header-nav-link ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    Bucket List
                </a>
                <a href="medical-tourism.php" class="header-nav-link ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    Medical Tourism
                </a>
                <a href="hospital-register.php" class="header-nav-link " style="color:#00BCD4; font-weight:700;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="margin-right:2px; vertical-align:middle;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Become a Partner
                </a>
                <a href="blog.php" class="header-nav-link ">Blog</a>
                <a href="articles.php" class="header-nav-link ">Articles</a>
                <a href="travel-stories.php" class="header-nav-link ">Travel Stories</a>
                <a href="about.php" class="header-nav-link ">About</a>
                <a href="help.php" class="header-nav-link ">Help</a>
                <a href="services.php" target="_blank" class="header-nav-link" style="font-weight: 700; color: #D4AF37; border: 1.5px solid #D4AF37; padding: 4px 10px; border-radius: 8px; transition: 0.3s; background: rgba(212, 175, 55, 0.05); display: inline-flex; align-items: center; gap: 4px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    All Services
                </a>
            </nav>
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
                <div id="google_translate_element" style="position:absolute;left:-9999px;opacity:0;pointer-events:none;"></div>
                <script>
                    document.addEventListener('click', function(e) {
                        var dd = document.getElementById('locale-dropdown');
                        if (dd && !e.target.closest('#locale-btn') && !e.target.closest('#locale-dropdown')) {
                            dd.classList.remove('show');
                        }
                    });
                    var _localeStyle = document.createElement('style');
                    _localeStyle.textContent = '#locale-dropdown.show{display:block!important} .locale-option:hover{background:#f5f5f5} .goog-te-banner-frame,.skiptranslate{display:none!important} body{top:0!important}';
                    document.head.appendChild(_localeStyle);

                    function googleTranslateElementInit() {
                        new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
                        setTimeout(function() {
                            var savedLang = localStorage.getItem('bhuraro_lang') || 'en';
                            if (savedLang !== 'en') triggerGoogleTranslate(savedLang);
                        }, 1000);
                    }

                    function triggerGoogleTranslate(langCode) {
                        var select = document.querySelector('#google_translate_element select');
                        if (select) { select.value = langCode; select.dispatchEvent(new Event('change')); }
                    }

                    var langNames = { 'en': 'English (IN)', 'hi': 'हिन्दी (IN)', 'ta': 'தமிழ் (IN)', 'te': 'తెలుగు (IN)', 'bn': 'বাংলা (IN)' };

                    function switchLang(code, flag, label) {
                        document.getElementById('locale-flag').textContent = flag;
                        var curr = (localStorage.getItem('bhuraro_currency') || 'INR');
                        document.getElementById('locale-text').textContent = label + ' | ' + curr;
                        localStorage.setItem('bhuraro_lang', code);
                        document.getElementById('locale-dropdown').classList.remove('show');
                        if (code === 'en') {
                            document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                            location.reload();
                        } else triggerGoogleTranslate(code);
                    }

                    function switchCurrency(code, symbol) {
                        var lang = localStorage.getItem('bhuraro_lang') || 'en';
                        var langLabel = langNames[lang] || 'English (IN)';
                        document.getElementById('locale-text').textContent = langLabel + ' | ' + code;
                        localStorage.setItem('bhuraro_currency', code);
                        document.getElementById('locale-dropdown').classList.remove('show');
                    }
                </script>
                <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
            </div>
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
        <a href="index.php" class="mobile-nav-link active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg> Flights</a>
        <a href="cars.php" class="mobile-nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg> Cars</a>
        <a href="tours.php" class="mobile-nav-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg> Tours</a>
        <a href="blog.php" class="mobile-nav-link">Blog</a>
        <a href="travel-stories.php" class="mobile-nav-link">Travel Stories</a>
        <a href="about.php" class="mobile-nav-link">About</a>
        <a href="help.php" class="mobile-nav-link">Help & Support</a>
        <a href="services.php" target="_blank" class="mobile-nav-link" style="font-weight: 700; color: #D4AF37;">All Services</a>
    </div>
</div>

<!-- Kayak-Style Hero Section -->
<section class="kayak-hero">
    <div class="container kayak-container">
        <div class="kayak-search-col">
            <h1 class="kayak-headline">Cheap Flights from India<span class="orange-dot">.</span></h1>
            <p class="kayak-subheadline">Find the cheapest flights with Bhuraro Travel. Compare top airlines & grab the best deals today.</p>

            <div class="kayak-tabs">
                <a href="index.php" class="kayak-tab active">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2"/></svg>
                    Flights
                </a>
                <a href="cars.php" class="kayak-tab">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon"><rect x="1" y="3" width="15" height="13" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
                    Cars
                </a>
                <a href="tours.php" class="kayak-tab">
                    <svg xmlns="http://www.w3.org/2000/svg" class="tab-icon" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-7-.5-14.5T799-507q-5 29-27 48t-52 19h-80q-33 0-56.5-23.5T560-520v-40H400v-80q0-33 23.5-56.5T480-720h40q0-23 12.5-40.5T563-789q-20-5-40.5-8t-42.5-3q-134 0-227 93t-93 227h200q66 0 113 47t47 113v40H400v110q20 5 39.5 7.5T480-160Z"/></svg>
                    Tours
                </a>
                <a href="services.php" target="_blank" class="kayak-tab" style="border: 1.5px solid #D4AF37 !important; background: rgba(212, 175, 55, 0.08) !important; color: #D4AF37 !important; font-weight: 700; transition: 0.3s;">
                    <svg viewBox="0 0 24 24" fill="none" class="tab-icon" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    All Services
                </a>
            </div>

            <!-- Aviasales / TravelPayouts Official Search Widget -->
            <div class="tp-widget-container" style="margin-top: 20px; width: 100%;">
                <script async src="https://tpwdgt.com/content?currency=usd&trs=497808&shmarker=703191&show_hotels=true&powered_by=true&locale=en&searchUrl=www.aviasales.com%2Fsearch&primary_override=%2332a8dd&color_button=%2332a8dd&color_icons=%2332a8dd&dark=%23262626&light=%23FFFFFF&secondary=%23FFFFFF&special=%23C4C4C4&color_focused=%2332a8dd&border_radius=0&plain=false&promo_id=7879&campaign_id=100" charset="utf-8"></script>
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
                    <span class="section-label"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z"/></svg> Hot Deals</span>
                    <h2 class="section-title">Flight Deals from Indian Cities</h2>
                </div>
                <button class="view-all-btn">View all deals →</button>
            </div>
        </div>
        <?php
        $depDate = date('dm', strtotime('+14 days'));
        $retDate = date('dm', strtotime('+21 days'));
        $marker = '703191';
        ?>
        <div class="deals-grid">
            <div class="deal-card" onclick="window.open('https://www.aviasales.com/search/MAA<?php echo $depDate; ?>DXB<?php echo $retDate; ?>1?marker=<?php echo $marker; ?>', '_blank')">
                <div class="deal-img-wrap"><img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=400&fit=crop" alt="Dubai"><span class="deal-badge deal-badge-hot">🔥 Hot Deal</span></div>
                <div class="deal-body"><h3>Dubai</h3><p>Direct flights from Chennai</p><div class="deal-footer"><button class="deal-cta" style="width: 100%; justify-content: center;">View Deals →</button></div></div>
            </div>
            <div class="deal-card" onclick="window.open('https://www.aviasales.com/search/DEL<?php echo $depDate; ?>SIN<?php echo $retDate; ?>1?marker=<?php echo $marker; ?>', '_blank')">
                <div class="deal-img-wrap"><img src="assets/images/affiliate/singapore.png" alt="Singapore"><span class="deal-badge deal-badge-save">Big Savings</span></div>
                <div class="deal-body"><h3>Singapore</h3><p>Multiple departures</p><div class="deal-footer"><button class="deal-cta" style="width: 100%; justify-content: center;">View Deals →</button></div></div>
            </div>
            <div class="deal-card" onclick="window.open('https://www.aviasales.com/search/DEL<?php echo $depDate; ?>DPS<?php echo $retDate; ?>1?marker=<?php echo $marker; ?>', '_blank')">
                <div class="deal-img-wrap"><img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&fit=crop" alt="Bali"><span class="deal-badge deal-badge-special">⭐ Special</span></div>
                <div class="deal-body"><h3>Bali</h3><p>Island Paradise</p><div class="deal-footer"><button class="deal-cta" style="width: 100%; justify-content: center;">View Deals →</button></div></div>
            </div>
        </div>
    </div>
</section>

<!-- Footer -->
<?php include 'includes/footer.php'; ?>

<!-- AI Chatbot -->
<div class="chatbot-container">
    <button class="chatbot-toggle" id="chat-toggle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg></button>
    <div class="chatbot-window" id="chat-window">
        <div class="chatbot-header"><h3>Bhuraro AI</h3><button id="chat-close">&times;</button></div>
        <div class="chatbot-messages" id="chat-messages"></div>
        <form class="chatbot-input-area" id="chat-form">
            <input type="text" id="chat-input" placeholder="Ask anything...">
            <button type="submit">Submit</button>
        </form>
    </div>
</div>

<script src="assets/js/main.js?v=<?php echo time(); ?>"></script>
<script src="assets/js/chatbot.js?v=<?php echo time(); ?>"></script>
</body>
</html>
