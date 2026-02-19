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
