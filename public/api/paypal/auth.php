<?php
/**
 * ============================================
 * BHURAR TRAVEL - PayPal Get Access Token
 * ============================================
 * Helper file to get PayPal OAuth access token
 * ============================================
 */

require_once __DIR__ . '/../config.php';

/**
 * Get PayPal Access Token
 * 
 * @return string|false Access token or false on failure
 */
function getPayPalAccessToken() {
    $url = PAYPAL_API_URL . '/v1/oauth2/token';
    
    $ch = curl_init();
    
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, 'grant_type=client_credentials');
    curl_setopt($ch, CURLOPT_USERPWD, PAYPAL_CLIENT_ID . ':' . PAYPAL_CLIENT_SECRET);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Accept: application/json',
        'Accept-Language: en_US',
        'Content-Type: application/x-www-form-urlencoded'
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    
    curl_close($ch);
    
    if ($error) {
        logMessage('PayPal Auth Error: ' . $error);
        return false;
    }
    
    if ($httpCode !== 200) {
        logMessage('PayPal Auth Failed', ['httpCode' => $httpCode, 'response' => $response]);
        return false;
    }
    
    $data = json_decode($response, true);
    
    if (isset($data['access_token'])) {
        return $data['access_token'];
    }
    
    logMessage('PayPal Auth: No access token in response', $data);
    return false;
}
?>
