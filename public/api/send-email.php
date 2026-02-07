<?php
/**
 * ============================================
 * BHURAR TRAVEL - Send Email (Resend API)
 * ============================================
 * API Endpoint: POST /api/send-email.php
 * 
 * Sends booking confirmation emails using Resend
 * ============================================
 */

require_once __DIR__ . '/config.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendErrorResponse('Method not allowed', 405);
}

// Get request body
$body = getJsonBody();

// Validate required fields
if (!isset($body['to']) || empty($body['to'])) {
    sendErrorResponse('Recipient email (to) is required', 400);
}

if (!isset($body['subject']) || empty($body['subject'])) {
    sendErrorResponse('Email subject is required', 400);
}

// Email data
$to = filter_var($body['to'], FILTER_VALIDATE_EMAIL);
if (!$to) {
    sendErrorResponse('Invalid email address', 400);
}

$subject = htmlspecialchars($body['subject']);
$html = isset($body['html']) ? $body['html'] : '';
$text = isset($body['text']) ? $body['text'] : strip_tags($html);

// Build email for Resend API
$emailPayload = [
    'from' => RESEND_FROM_NAME . ' <' . RESEND_FROM_EMAIL . '>',
    'to' => [$to],
    'subject' => $subject,
    'html' => $html,
    'text' => $text
];

// Add CC/BCC if provided
if (isset($body['cc']) && !empty($body['cc'])) {
    $emailPayload['cc'] = is_array($body['cc']) ? $body['cc'] : [$body['cc']];
}

if (isset($body['bcc']) && !empty($body['bcc'])) {
    $emailPayload['bcc'] = is_array($body['bcc']) ? $body['bcc'] : [$body['bcc']];
}

// Send via Resend API
$url = 'https://api.resend.com/emails';

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($emailPayload));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . RESEND_API_KEY
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);

curl_close($ch);

if ($error) {
    logMessage('Resend API Error: ' . $error);
    sendErrorResponse('Failed to send email', 500);
}

$responseData = json_decode($response, true);

if ($httpCode === 200 && isset($responseData['id'])) {
    logMessage('Email Sent', [
        'emailId' => $responseData['id'],
        'to' => $to,
        'subject' => $subject
    ]);
    
    sendJsonResponse([
        'success' => true,
        'emailId' => $responseData['id'],
        'message' => 'Email sent successfully'
    ]);
} else {
    logMessage('Resend API Failed', [
        'httpCode' => $httpCode,
        'response' => $responseData
    ]);
    
    $errorMessage = isset($responseData['message']) 
        ? $responseData['message'] 
        : 'Failed to send email';
    
    sendErrorResponse($errorMessage, $httpCode ?: 500);
}
?>
