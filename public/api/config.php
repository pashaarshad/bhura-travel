<?php
/**
 * ============================================
 * BHURAR TRAVEL - PHP API Configuration
 * ============================================
 * This file contains API credentials and settings
 * 
 * SECURITY: In production, use environment variables
 * or place this file OUTSIDE the public directory
 * ============================================
 */

// Prevent direct access
if (basename($_SERVER['PHP_SELF']) === 'config.php') {
    http_response_code(403);
    die('Access denied');
}

// Enable error reporting for development (disable in production)
// error_reporting(E_ALL);
// ini_set('display_errors', 1);

// CORS Headers - Allow requests from your domain
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

/**
 * ============================================
 * PAYPAL CONFIGURATION
 * ============================================
 * 
 * SANDBOX (Testing):
 * - Use sandbox credentials below
 * - Set PAYPAL_MODE to 'sandbox'
 * 
 * LIVE (Production):
 * - Replace with live credentials
 * - Set PAYPAL_MODE to 'live'
 * ============================================
 */

// PayPal Mode: 'sandbox' or 'live'
define('PAYPAL_MODE', 'sandbox');

// PayPal Sandbox Credentials
define('PAYPAL_CLIENT_ID', 'AVg0eRliF4AuJcNRahR_d1oNXhWjE32cWmP7CqjSMc2JHaQGE5ZNHZpIFrNJBiD3zWU0rZ7D7gHhT01c');
define('PAYPAL_CLIENT_SECRET', 'ED0CNJC2rngJ261TkfidfsKMCFh3XL5Oluwg2pPzZ-zlZk29vN8sbAlcrNdFimFuglakZndn8OIIWP1h');

// PayPal API URLs
define('PAYPAL_API_URL', PAYPAL_MODE === 'live' 
    ? 'https://api-m.paypal.com' 
    : 'https://api-m.sandbox.paypal.com'
);

/**
 * ============================================
 * EMAIL CONFIGURATION (Resend API)
 * ============================================
 */

define('RESEND_API_KEY', 're_WMye2JMu_6KoTS9RSSXSg8aXQMnYsGfvC');
define('RESEND_FROM_EMAIL', 'onboarding@resend.dev'); // Change after domain verification
define('RESEND_FROM_NAME', 'Bhurar Travel');

/**
 * ============================================
 * SITE CONFIGURATION
 * ============================================
 */

define('SITE_NAME', 'Bhurar Travel');
define('SITE_URL', 'https://yourdomain.com'); // Update with your domain
define('CURRENCY', 'USD');

/**
 * ============================================
 * HELPER FUNCTIONS
 * ============================================
 */

/**
 * Send JSON response
 */
function sendJsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

/**
 * Send error response
 */
function sendErrorResponse($message, $statusCode = 400) {
    sendJsonResponse(['error' => true, 'message' => $message], $statusCode);
}

/**
 * Get JSON body from request
 */
function getJsonBody() {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        sendErrorResponse('Invalid JSON body', 400);
    }
    
    return $data;
}

/**
 * Make cURL request
 */
function makeRequest($url, $method = 'GET', $data = null, $headers = []) {
    $ch = curl_init();
    
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    
    if ($method === 'POST') {
        curl_setopt($ch, CURLOPT_POST, true);
        if ($data) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, is_array($data) ? json_encode($data) : $data);
        }
    }
    
    if (!empty($headers)) {
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    }
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    
    curl_close($ch);
    
    if ($error) {
        return ['error' => $error, 'httpCode' => 0];
    }
    
    return [
        'data' => json_decode($response, true),
        'httpCode' => $httpCode
    ];
}

/**
 * Log message (for debugging)
 */
function logMessage($message, $data = null) {
    $logFile = __DIR__ . '/logs/api.log';
    $logDir = dirname($logFile);
    
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $logEntry = "[$timestamp] $message";
    
    if ($data) {
        $logEntry .= " | Data: " . json_encode($data);
    }
    
    file_put_contents($logFile, $logEntry . PHP_EOL, FILE_APPEND);
}
?>
