<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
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

// ============================================================
// Auto-detect environment: LOCAL (XAMPP) vs PRODUCTION (Hostinger)
// ============================================================
$isLocalEnv = (
    php_sapi_name() === 'cli' ||
    (isset($_SERVER['HTTP_HOST']) && (
        strpos($_SERVER['HTTP_HOST'], 'localhost') !== false ||
        strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false
    )) ||
    (!isset($_SERVER['HTTP_HOST'])) // CLI scripts
);

define('IS_LOCAL', $isLocalEnv);

// Site configuration — adapts to environment
if (IS_LOCAL) {
    define('SITE_NAME', 'Bhuraro (Dev)');
    define('SITE_URL', 'http://localhost/bhura-travel');
} else {
    define('SITE_NAME', env('APP_NAME', 'Bhuraro'));
    define('SITE_URL', env('APP_URL', 'https://bhuraro.com'));
}

define('DEFAULT_CURRENCY', env('DEFAULT_CURRENCY', 'NZD'));
define('DEFAULT_LANGUAGE', env('DEFAULT_LANGUAGE', 'en'));
define('GOOGLE_CLIENT_ID', env('GOOGLE_CLIENT_ID', 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com'));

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

// ============================================================
// Database Connection — Auto-switches between local & production
// ============================================================
function getDbConnection() {
    static $pdo = null;
    if ($pdo === null) {
        if (IS_LOCAL) {
            // ---- LOCAL XAMPP DEVELOPMENT ----
            // Port 6565 & host 127.0.0.1 per phpMyAdmin config
            $host = '127.0.0.1';
            $port = '6565';
            $db   = 'bhuraro_local';
            $user = 'root';
            $pass = '';
        } else {
            // ---- PRODUCTION (Hostinger) ----
            $host = env('DB_HOST', 'localhost');
            $port = env('DB_PORT', '3306');
            $db   = env('DB_NAME', 'bhuraro_travel');
            $user = env('DB_USER', 'root');
            $pass = env('DB_PASS', '');
        }

        $dsn = "mysql:host=$host;port=$port;charset=utf8mb4";
        
        try {
            // Connect to MySQL server first
            $pdo = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);

            // Ensure database exists, create if not
            $pdo->exec("CREATE DATABASE IF NOT EXISTS `$db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            // Select the database
            $pdo->exec("USE `$db`");
            
            // Auto-create users table for authentication
            $pdo->exec("CREATE TABLE IF NOT EXISTS `users` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `name` VARCHAR(100) NOT NULL,
                `email` VARCHAR(100) NOT NULL UNIQUE,
                `password` VARCHAR(255) NOT NULL,
                `mobile` VARCHAR(20) NULL,
                `google_id` VARCHAR(100) NULL,
                `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");
        } catch (\PDOException $e) {
            if (IS_LOCAL) {
                die("<div style='font-family:Inter,sans-serif; max-width:600px; margin:60px auto; padding:40px; background:#FEF2F2; border:1px solid #FECACA; border-radius:16px; text-align:center;'>
                    <h2 style='color:#B91C1C; margin:0 0 12px;'>⚠️ Local Database Not Running</h2>
                    <p style='color:#7F1D1D; font-size:15px; line-height:1.6;'>Make sure <strong>XAMPP MySQL</strong> is started. Open XAMPP Control Panel and click <strong>Start</strong> next to MySQL.</p>
                    <p style='color:#991B1B; font-size:13px; margin-top:16px; background:#FEE2E2; padding:10px; border-radius:8px;'>" . htmlspecialchars($e->getMessage()) . "</p>
                </div>");
            } else {
                die("Database connection failed: " . $e->getMessage());
            }
        }
    }
    return $pdo;
}
