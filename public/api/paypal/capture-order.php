<?php
/**
 * ============================================
 * BHURAR TRAVEL - PayPal Capture Order
 * ============================================
 * API Endpoint: POST /api/paypal/capture-order.php
 * 
 * Captures (completes) a PayPal payment after approval
 * ============================================
 */

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/auth.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendErrorResponse('Method not allowed', 405);
}

// Get request body
$body = getJsonBody();

// Validate order ID
if (!isset($body['orderId']) || empty($body['orderId'])) {
    sendErrorResponse('Order ID is required', 400);
}

$orderId = $body['orderId'];

// Get PayPal access token
$accessToken = getPayPalAccessToken();

if (!$accessToken) {
    sendErrorResponse('Failed to authenticate with PayPal', 500);
}

// Capture the order
$url = PAYPAL_API_URL . '/v2/checkout/orders/' . $orderId . '/capture';

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{}');
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $accessToken,
    'PayPal-Request-Id: ' . uniqid('BHURAR_CAPTURE_', true)
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);

curl_close($ch);

if ($error) {
    logMessage('PayPal Capture Error: ' . $error);
    sendErrorResponse('Failed to connect to PayPal', 500);
}

$captureData = json_decode($response, true);

if ($httpCode === 201 && isset($captureData['status']) && $captureData['status'] === 'COMPLETED') {
    // Payment successful!
    $captureId = $captureData['purchase_units'][0]['payments']['captures'][0]['id'] ?? null;
    $amount = $captureData['purchase_units'][0]['payments']['captures'][0]['amount'] ?? null;
    $payerEmail = $captureData['payer']['email_address'] ?? null;
    $payerName = isset($captureData['payer']['name']) 
        ? $captureData['payer']['name']['given_name'] . ' ' . $captureData['payer']['name']['surname']
        : null;
    
    logMessage('PayPal Payment Captured', [
        'orderId' => $orderId,
        'captureId' => $captureId,
        'amount' => $amount,
        'payerEmail' => $payerEmail
    ]);
    
    // Generate PNR
    $pnr = strtoupper(substr(md5($orderId . time()), 0, 6));
    
    sendJsonResponse([
        'success' => true,
        'status' => 'COMPLETED',
        'orderId' => $orderId,
        'captureId' => $captureId,
        'pnr' => $pnr,
        'amount' => $amount,
        'payer' => [
            'email' => $payerEmail,
            'name' => $payerName
        ],
        'message' => 'Payment successful! Your booking is confirmed.'
    ]);
    
} elseif ($httpCode === 201 || $httpCode === 200) {
    // Order captured but status not COMPLETED
    logMessage('PayPal Capture Incomplete', [
        'orderId' => $orderId,
        'status' => $captureData['status'] ?? 'unknown'
    ]);
    
    sendJsonResponse([
        'success' => false,
        'status' => $captureData['status'] ?? 'UNKNOWN',
        'orderId' => $orderId,
        'message' => 'Payment is being processed. Please check back later.'
    ], 200);
    
} else {
    // Error capturing payment
    logMessage('PayPal Capture Failed', [
        'orderId' => $orderId,
        'httpCode' => $httpCode,
        'response' => $captureData
    ]);
    
    $errorMessage = 'Failed to capture payment';
    
    if (isset($captureData['details'][0]['description'])) {
        $errorMessage = $captureData['details'][0]['description'];
    } elseif (isset($captureData['message'])) {
        $errorMessage = $captureData['message'];
    }
    
    sendErrorResponse($errorMessage, $httpCode ?: 500);
}
?>
