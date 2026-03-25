<?php
/**
 * BHURARO - Configuration Loader
 * Reads .env file and provides helper functions
 */

function loadEnv($path) {
    if (!file_exists($path)) return;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        if (strpos($line, '=') === false) continue;
        list($key, $value) = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);
        if (!array_key_exists($key, $_ENV)) {
            $_ENV[$key] = $value;
            putenv("$key=$value");
        }
    }
}

// Load environment
loadEnv(__DIR__ . '/../.env');

function env($key, $default = '') {
    return $_ENV[$key] ?? getenv($key) ?: $default;
}

// Site configuration
define('SITE_NAME', env('APP_NAME', 'Bhuraro'));
define('SITE_URL', env('APP_URL', 'http://localhost/bhura-travel'));
define('DEFAULT_CURRENCY', env('DEFAULT_CURRENCY', 'NZD'));
define('DEFAULT_LANGUAGE', env('DEFAULT_LANGUAGE', 'en'));

// ============================================================
// SEO KEYWORDS — 15 Primary + 15 Secondary (30 Total)
// Purpose: Maximum Google ranking coverage across all travel verticals.
// Primary = transactional / booking intent
// Secondary = informational / content / long-tail
// ============================================================

// PRIMARY KEYWORDS (High-Volume, Transaction Intent)
define('SEO_PRIMARY_KEYWORDS', [
    'travel agency',
    'online travel booking',
    'cheap flights',
    'flight comparison',
    'hotel deals',
    'holiday packages',
    'tour packages',
    'car rental',
    'international flights',
    'best travel deals',
    'book flights online',
    'travel booking site',
    'compare flights',
    'cheap holiday packages',
    'last minute travel deals',
]);

// SECONDARY KEYWORDS (Informational / Long-Tail / Content SEO)
define('SEO_SECONDARY_KEYWORDS', [
    'airport transfers',
    'travel insurance',
    'travel blog',
    'travel guides',
    'travel stories',
    'adventure tours',
    'budget travel tips',
    'New Zealand travel deals',
    'Bali honeymoon packages',
    'solo travel tips',
    'family holiday packages',
    'best destinations to visit',
    'travel itinerary planner',
    'luxury tour packages',
    'backpacking travel guide',
]);

// Combined fallback for meta keywords tag
define('SEO_KEYWORDS', implode(', ', array_merge(SEO_PRIMARY_KEYWORDS, SEO_SECONDARY_KEYWORDS)));
