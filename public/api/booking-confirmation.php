<?php
/**
 * ============================================
 * BHURAR TRAVEL - Booking Confirmation Email
 * ============================================
 * API Endpoint: POST /api/booking-confirmation.php
 * 
 * Sends formatted booking confirmation email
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
$required = ['email', 'pnr', 'passengerName'];
foreach ($required as $field) {
    if (!isset($body[$field]) || empty($body[$field])) {
        sendErrorResponse("Field '$field' is required", 400);
    }
}

// Extract booking data
$email = filter_var($body['email'], FILTER_VALIDATE_EMAIL);
if (!$email) {
    sendErrorResponse('Invalid email address', 400);
}

$pnr = strtoupper($body['pnr']);
$passengerName = htmlspecialchars($body['passengerName']);
$flightNumber = isset($body['flightNumber']) ? $body['flightNumber'] : 'N/A';
$departure = isset($body['departure']) ? $body['departure'] : 'N/A';
$arrival = isset($body['arrival']) ? $body['arrival'] : 'N/A';
$date = isset($body['date']) ? $body['date'] : date('d M Y');
$time = isset($body['time']) ? $body['time'] : 'N/A';
$amount = isset($body['amount']) ? $body['amount'] : 'N/A';
$seatNumber = isset($body['seatNumber']) ? $body['seatNumber'] : 'To be assigned';

// Build HTML email
$html = '
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation - Bhurar Travel</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, \'Helvetica Neue\', Arial, sans-serif; background-color: #081B3A;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #081B3A; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #0A2A66; border-radius: 16px; overflow: hidden;">
                    
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #19E6FF 0%, #1FA2FF 45%, #6A4CFF 100%); padding: 30px; text-align: center;">
                            <h1 style="margin: 0; color: #081B3A; font-size: 28px; font-weight: bold;">✈️ Bhurar Travel</h1>
                            <p style="margin: 10px 0 0 0; color: #081B3A; font-size: 16px;">Your booking is confirmed!</p>
                        </td>
                    </tr>
                    
                    <!-- PNR Section -->
                    <tr>
                        <td style="padding: 30px; text-align: center;">
                            <p style="margin: 0; color: #8FAED6; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">Your PNR Number</p>
                            <h2 style="margin: 10px 0; color: #19E6FF; font-size: 48px; font-weight: bold; letter-spacing: 8px;">' . $pnr . '</h2>
                            <p style="margin: 0; color: #8FAED6; font-size: 14px;">Save this for check-in</p>
                        </td>
                    </tr>
                    
                    <!-- Divider -->
                    <tr>
                        <td style="padding: 0 30px;">
                            <hr style="border: none; border-top: 1px solid rgba(25, 230, 255, 0.2); margin: 0;">
                        </td>
                    </tr>
                    
                    <!-- Flight Details -->
                    <tr>
                        <td style="padding: 30px;">
                            <h3 style="margin: 0 0 20px 0; color: #EAF6FF; font-size: 18px;">Flight Details</h3>
                            
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Passenger</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $passengerName . '</span>
                                    </td>
                                    <td style="padding: 10px 0; text-align: right;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Flight</span>
                                        <span style="color: #19E6FF; font-size: 16px; font-weight: bold;">' . $flightNumber . '</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">From</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $departure . '</span>
                                    </td>
                                    <td style="padding: 10px 0; text-align: right;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">To</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $arrival . '</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Date</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $date . '</span>
                                    </td>
                                    <td style="padding: 10px 0; text-align: right;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Time</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $time . '</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Seat</span>
                                        <span style="color: #EAF6FF; font-size: 16px; font-weight: bold;">' . $seatNumber . '</span>
                                    </td>
                                    <td style="padding: 10px 0; text-align: right;">
                                        <span style="color: #8FAED6; font-size: 12px; display: block;">Amount Paid</span>
                                        <span style="color: #19E6FF; font-size: 16px; font-weight: bold;">' . $amount . '</span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Important Info -->
                    <tr>
                        <td style="padding: 0 30px 30px 30px;">
                            <div style="background-color: rgba(25, 230, 255, 0.1); border-radius: 12px; padding: 20px; border: 1px solid rgba(25, 230, 255, 0.2);">
                                <h4 style="margin: 0 0 10px 0; color: #19E6FF; font-size: 14px;">📋 Important Information</h4>
                                <ul style="margin: 0; padding-left: 20px; color: #8FAED6; font-size: 13px; line-height: 1.8;">
                                    <li>Arrive at the airport at least 2 hours before departure</li>
                                    <li>Carry a valid photo ID for check-in</li>
                                    <li>Web check-in opens 48 hours before departure</li>
                                    <li>Keep this email for your records</li>
                                </ul>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #081B3A; padding: 20px; text-align: center;">
                            <p style="margin: 0; color: #8FAED6; font-size: 12px;">
                                Thank you for choosing <span style="color: #19E6FF;">Bhurar Travel</span>
                            </p>
                            <p style="margin: 10px 0 0 0; color: #8FAED6; font-size: 11px;">
                                Need help? Contact us at support@bhura-travel.com
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
';

// Plain text version
$text = "
BOOKING CONFIRMATION - BHURAR TRAVEL

Your PNR: $pnr

FLIGHT DETAILS
--------------
Passenger: $passengerName
Flight: $flightNumber
From: $departure
To: $arrival
Date: $date
Time: $time
Seat: $seatNumber
Amount Paid: $amount

IMPORTANT INFORMATION
---------------------
- Arrive at the airport at least 2 hours before departure
- Carry a valid photo ID for check-in
- Web check-in opens 48 hours before departure
- Keep this email for your records

Thank you for choosing Bhurar Travel!
";

// Send via Resend API
$emailPayload = [
    'from' => RESEND_FROM_NAME . ' <' . RESEND_FROM_EMAIL . '>',
    'to' => [$email],
    'subject' => '✈️ Booking Confirmed! Your PNR: ' . $pnr . ' - Bhurar Travel',
    'html' => $html,
    'text' => $text
];

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, 'https://api.resend.com/emails');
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
    logMessage('Booking Email Error: ' . $error);
    sendErrorResponse('Failed to send confirmation email', 500);
}

$responseData = json_decode($response, true);

if ($httpCode === 200 && isset($responseData['id'])) {
    logMessage('Booking Confirmation Email Sent', [
        'emailId' => $responseData['id'],
        'to' => $email,
        'pnr' => $pnr
    ]);
    
    sendJsonResponse([
        'success' => true,
        'emailId' => $responseData['id'],
        'message' => 'Confirmation email sent successfully'
    ]);
} else {
    logMessage('Booking Email Failed', [
        'httpCode' => $httpCode,
        'response' => $responseData
    ]);
    
    // Don't fail the booking if email fails - just log it
    sendJsonResponse([
        'success' => false,
        'message' => 'Booking confirmed but email could not be sent'
    ], 200);
}
?>
