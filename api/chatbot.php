<?php
header('Content-Type: application/json');

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);
$message = $input['message'] ?? '';
$history = $input['history'] ?? [];

if (empty($message)) {
    echo json_encode(['error' => 'Message is empty']);
    exit;
}

$msgLower = strtolower(trim($message));
$reply = "I'm your Bhuraro assistant! You can ask me about flights, hotels, cars, tours, or travel insurance.";

// Local Rule-Based NLP Logic (No API Key Required)
if (preg_match('/\b(hi|hello|hey|greetings|howdy)\b/i', $msgLower)) {
    $reply = "Hello there! How can I help you plan your perfect trip today?";
} elseif (preg_match('/\b(flight|flights|ticket|tickets|fly|plane)\b/i', $msgLower)) {
    $reply = "I can definitely help with flights! Head over to our homepage to compare the cheapest options: <a href='/index.php'>Flight Search</a>.";
} elseif (preg_match('/\b(hotel|hotels|stay|room|accommodation|resort)\b/i', $msgLower)) {
    $reply = "Looking for a comfortable stay? We compare over 2 million properties. Check them out here: <a href='/hotels.php'>Search Hotels</a>.";
} elseif (preg_match('/\b(car|cars|rental|drive|transfer)\b/i', $msgLower)) {
    $reply = "Need to rent a car or book an airport transfer? Find the best deals here: <a href='/cars.php'>Car Rentals</a>.";
} elseif (preg_match('/\b(tour|tours|package|packages|holiday|trip|vacation)\b/i', $msgLower)) {
    $reply = "We have incredible holiday packages and tours! Browse our curated experiences: <a href='/tours.php'>Tour Packages</a>.";
} elseif (preg_match('/\b(insurance|safe|protect|medical)\b/i', $msgLower)) {
    $reply = "Travel insurance is highly recommended! Get a quick quote to stay protected: <a href='/insurance.php'>Travel Insurance</a>.";
} elseif (preg_match('/\b(help|contact|support|human|call|email)\b/i', $msgLower)) {
    $reply = "Need direct assistance? No problem. Visit our <a href='/help.php'>Help Center</a> or email us anytime at support@bhuraro.com.";
} elseif (preg_match('/\b(price|cost|how much|cheap|best deal)\b/i', $msgLower)) {
    $reply = "Prices change in real-time, but I can guarantee we find you the best deals by searching hundreds of providers simultaneously. Try a search above!";
} elseif (preg_match('/\b(thank|thanks|thx)\b/i', $msgLower)) {
    $reply = "You're very welcome! Let me know if you need anything else.";
}

// Simulate slight thinking delay
usleep(600000); // 0.6 seconds

echo json_encode(['reply' => $reply]);
exit;
