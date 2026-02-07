<?php
/**
 * ============================================
 * BHURAR TRAVEL - PayPal Create Order
 * ============================================
 * API Endpoint: POST /api/paypal/create-order.php
 * 
 * Creates a PayPal order for the booking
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

// Validate required fields
if (!isset($body['amount']) || !is_numeric($body['amount'])) {
    sendErrorResponse('Amount is required and must be a number', 400);
}

$amount = number_format((float)$body['amount'], 2, '.', '');
$currency = isset($body['currency']) ? strtoupper($body['currency']) : CURRENCY;
$description = isset($body['description']) ? $body['description'] : 'Bhurar Travel - Flight Booking';

// Get PayPal access token
$accessToken = getPayPalAccessToken();

if (!$accessToken) {
    sendErrorResponse('Failed to authenticate with PayPal', 500);
}

// Create order payload
$orderPayload = [
    'intent' => 'CAPTURE',
    'purchase_units' => [
        [
            'reference_id' => 'BHURAR_' . time() . '_' . rand(1000, 9999),
            'description' => $description,
            'amount' => [
                'currency_code' => $currency,
                'value' => $amount
            ]
        ]
    ],
    'application_context' => [
        'brand_name' => SITE_NAME,
        'landing_page' => 'NO_PREFERENCE',
        'user_action' => 'PAY_NOW',
        'return_url' => SITE_URL . '/booking/success',
        'cancel_url' => SITE_URL . '/booking/cancel'
    ]
];

// Add booking details if provided
if (isset($body['bookingDetails'])) {
    $orderPayload['purchase_units'][0]['custom_id'] = json_encode($body['bookingDetails']);
}

// Create order via PayPal API
$url = PAYPAL_API_URL . '/v2/checkout/orders';

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($orderPayload));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $accessToken,
    'PayPal-Request-Id: ' . uniqid('BHURAR_', true)
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);

curl_close($ch);

if ($error) {
    logMessage('PayPal Create Order Error: ' . $error);
    sendErrorResponse('Failed to connect to PayPal', 500);
}

$orderData = json_decode($response, true);

if ($httpCode === 201 && isset($orderData['id'])) {
    // Success - return order ID
    logMessage('PayPal Order Created', ['orderId' => $orderData['id'], 'amount' => $amount]);
    
    sendJsonResponse([
        'success' => true,
        'orderId' => $orderData['id'],
        'status' => $orderData['status']
    ]);
} else {
    // Error
    logMessage('PayPal Create Order Failed', [
        'httpCode' => $httpCode,
        'response' => $orderData
    ]);
    
    $errorMessage = isset($orderData['message']) 
        ? $orderData['message'] 
        : 'Failed to create PayPal order';
    
    sendErrorResponse($errorMessage, $httpCode ?: 500);
}
?>
