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

$apiKey = env('LLM_API_KEY');
$model = env('LLM_MODEL', 'mistralai/mistral-7b-instruct');
$baseUrl = env('LLM_BASE_URL', 'https://openrouter.ai/api/v1');

if (!$apiKey) {
    echo json_encode(['error' => 'API Key not configured']);
    exit;
}

// System prompt to limit the bot's scope and provide context
$systemPrompt = "You are the Bhuraro Travel Assistant. 
STRICT RULES:
1. MAX RESPONSE LENGTH: 2-3 lines. Never longer.
2. NO MARKDOWN: Do not use stars (**) or bolding. Use plain text only.
3. REDIRECTS: If asked for prices or booking, provide direct links:
   - Flights: 'Check the latest prices here: flights_search.php'
   - Hotels: 'Compare hotel deals here: https://hotelscombined.tpm.li/P4BanGCF'
   - Cars: 'Book your transfer here: cars.php'
   - Tours: 'Discover tours here: tours.php'
4. SCOPE: Only discuss Flights, Hotels, Cars, Tours, Packages, Insurance. Polite rejection for others.
5. STYLE: Concise, professional, and friendly.";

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
    'HTTP-Referer: https://bhuraro.com', // Static referer for live site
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
