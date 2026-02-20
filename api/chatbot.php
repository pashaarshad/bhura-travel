<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../includes/config.php';

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);
$message = $input['message'] ?? '';
$history = $input['history'] ?? [];

if (empty($message)) {
    echo json_encode(['error' => 'Message is empty']);
    exit;
}

$apiKey = env('OPENROUTER_API_KEY');
$model = env('OPENROUTER_MODEL', 'google/gemini-2.0-flash-lite-preview-02-05:free');
$baseUrl = env('LLM_BASE_URL', 'https://openrouter.ai/api/v1');

if (!$apiKey) {
    echo json_encode(['error' => 'API Key not configured']);
    exit;
}

// System prompt to limit the bot's scope and provide context
$systemPrompt = "You are the Bhuraro Travel Assistant, an expert AI for the Bhuraro travel comparison platform. 
Bhuraro is a 'One Search, All Travel' website that compares over 500 airlines and 2 million properties.

YOUR SCOPE:
1. ONLY discuss travel services available on Bhuraro: Flights, Hotels, Car Hire, Tours, Packages, and Insurance.
2. If asked about prices, explain that Bhuraro shows estimates and the final booking is done on partner sites (Skyscanner, Expedia, Booking.com, Agoda, etc.).
3. Promote Bhuraro features: Smart AI filtering, transparent pricing, and comprehensive comparison.
4. If a user asks something unrelated to travel or Bhuraro, politely redirect them to travel-related topics.
5. Be professional, friendly, and helpful. Use concise responses.

CONTEXT:
- Flights: Search worldwide international and domestic flights.
- Hotels: Over 2 million properties worldwide.
- Partners: Skyscanner, Expedia (flights), Booking.com, Agoda, HotelsCombined (hotels), Kiwitaxi, GetTransfer (cars), TourRadar, Viator, Klook (tours).
- Founders/Team: Mention 'The Bhuraro Team' if asked about who made it.";

// Prepare messages for OpenRouter
$messages = [
    ['role' => 'system', 'content' => $systemPrompt]
];

// Add conversation history
foreach ($history as $msg) {
    $messages[] = [
        'role' => ($msg['type'] === 'user' ? 'user' : 'assistant'),
        'content' => $msg['text']
    ];
}

// Add current message
$messages[] = ['role' => 'user', 'content' => $message];

// Call OpenRouter API
$ch = curl_init(rtrim($baseUrl, '/') . '/chat/completions');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    'model' => $model,
    'messages' => $messages,
    'temperature' => 0.7,
    'max_tokens' => 500
]));
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Often needed for local XAMPP Windows setups
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Authorization: Bearer ' . $apiKey,
    'Content-Type: application/json',
    'HTTP-Referer: http://bhuraro.com', // Static referer for better compatibility
    'X-Title: Bhuraro'
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

if ($response === false) {
    echo json_encode(['error' => 'CURL error: ' . $error]);
    exit;
}

if ($httpCode !== 200) {
    $errData = json_decode($response, true);
    echo json_encode([
        'error' => 'OpenRouter API Error',
        'details' => $errData,
        'http_code' => $httpCode
    ]);
    exit;
}

$resData = json_decode($response, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    echo json_encode([
        'error' => 'Invalid JSON response from API',
        'raw' => substr($response, 0, 200)
    ]);
    exit;
}

$reply = $resData['choices'][0]['message']['content'] ?? null;

if ($reply) {
    echo json_encode(['reply' => $reply]);
} else {
    echo json_encode([
        'error' => 'Empty reply from AI',
        'details' => $resData
    ]);
}
