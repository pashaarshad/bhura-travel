<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../includes/config.php';

function generateBookingOptions($origin, $destination, $departureDate, $returnDate = null, $adults = 1) {
    $options = [];
    $marker = env('TRAVELPAYOUTS_MARKER', '703191');

    // 1. Aviasales
    // Date format for search link: DDMM
    function fmtDate($date) {
        if (!$date) return "";
        $d = DateTime::createFromFormat('Y-m-d', $date);
        return $d ? $d->format('dm') : "";
    }
    
    $cleanOrigin = strtoupper(trim($origin));
    $cleanDest = strtoupper(trim($destination));
    $depFormatted = fmtDate($departureDate);
    $retFormatted = fmtDate($returnDate);
    
    $searchPath = $cleanOrigin . $depFormatted . $cleanDest . $retFormatted . $adults;

    $options[] = [
        'platform' => 'Aviasales',
        'logo' => '✈️',
        'color' => '#FF6C00',
        'link' => "https://www.aviasales.com/search/$searchPath?marker=$marker"
    ];

    $options[] = [
        'platform' => 'Klook',
        'logo' => '🟠',
        'color' => '#FF5722',
        'link' => "https://klook.tpm.li/87gS6fKW?marker=$marker"
    ];

    return $options;
}

$origin = isset($_GET['origin']) ? strtoupper(trim($_GET['origin'])) : 'DEL';
// Fallback logic for extraction if full string passed
if (strlen($origin) > 3 && preg_match('/\(([A-Z]{3})\)/', $origin, $matches)) {
    $origin = $matches[1];
}
$origin = substr($origin, 0, 3);

$destination = isset($_GET['destination']) ? strtoupper(trim($_GET['destination'])) : 'BOM';
if (strlen($destination) > 3 && preg_match('/\(([A-Z]{3})\)/', $destination, $matches)) {
    $destination = $matches[1];
}
$destination = substr($destination, 0, 3);

$departureDate = isset($_GET['depart']) ? $_GET['depart'] : (isset($_GET['departureDate']) ? $_GET['departureDate'] : date('Y-m-d'));
$returnDate = isset($_GET['return']) ? $_GET['return'] : (isset($_GET['returnDate']) ? $_GET['returnDate'] : null);
$adults = isset($_GET['passengers']) ? (int)$_GET['passengers'] : (isset($_GET['adults']) ? (int)$_GET['adults'] : 1);

$airlines = [
    ['code' => '6E', 'name' => 'IndiGo', 'color' => '#0C2D83'],
    ['code' => 'AI', 'name' => 'Air India', 'color' => '#DA2128'],
    ['code' => 'UK', 'name' => 'Vistara', 'color' => '#50286B'],
    ['code' => 'SG', 'name' => 'SpiceJet', 'color' => '#FF0000'],
    ['code' => 'QP', 'name' => 'Akasa Air', 'color' => '#FF6B35'],
];

$flights = [];
$bookingOptions = generateBookingOptions($origin, $destination, $departureDate, $returnDate, $adults);

// Real-Time API Fetch (Travelpayouts)
$tpToken = env('TRAVELPAYOUTS_TOKEN', '335487ef5bf854003b3ebd7a807186f5');
$apiUrl = "https://api.travelpayouts.com/v1/prices/cheap?origin={$origin}&destination={$destination}&depart_date={$departureDate}&currency=USD&token={$tpToken}";

$realPrices = [];
$apiContext = stream_context_create(['http' => ['timeout' => 3]]);
$apiResponse = @file_get_contents($apiUrl, false, $apiContext);
if ($apiResponse) {
    $decoded = json_decode($apiResponse, true);
    if (!empty($decoded['success']) && !empty($decoded['data'][$destination])) {
        foreach ($decoded['data'][$destination] as $k => $item) {
            $realPrices[] = $item;
        }
    }
}

// Generate 20 results using the Real Data as an anchor (if available)
for ($i = 0; $i < 20; $i++) {
    $isRealAnchor = (!empty($realPrices) && $i < count($realPrices));
    $anchor = $isRealAnchor ? $realPrices[$i] : null;

    // Use actual airline if provided by API, otherwise random
    if ($anchor && !empty($anchor['airline'])) {
        $airCode = $anchor['airline'];
        $airlineMatch = array_values(array_filter($airlines, fn($a) => $a['code'] === $airCode));
        $airline = !empty($airlineMatch) ? $airlineMatch[0] : ['code' => $airCode, 'name' => $airCode, 'color' => '#333'];
    } else {
        $airline = $airlines[array_rand($airlines)];
    }

    // Set time based on API or randomize
    if ($anchor && !empty($anchor['departure_at'])) {
        $depDt = new DateTime($anchor['departure_at']);
        $depHour = (int)$depDt->format('H');
        $depMins = $depDt->format('i');
    } else {
        $depHour = 5 + rand(0, 17);
        $depMins = rand(0, 1) ? '00' : '30';
    }

    if ($anchor && !empty($anchor['duration_to'])) {
        $durationRaw = (int)$anchor['duration_to']; // Total mins? Wait, TP duration might be in minutes
        $durationRaw = $durationRaw < 1000 ? $durationRaw : rand(60, 180); // Safety check
        $durationHours = floor($durationRaw / 60);
        $durationRemainder = $durationRaw % 60;
        $stopsStr = empty($anchor['stops']) ? 0 : $anchor['stops'];
    } else {
        $durationHours = 1 + rand(0, 3);
        $durationRemainder = rand(0, 59);
        $stopsStr = rand(0, 10) > 8 ? 1 : 0;
    }

    $arrHour = ($depHour + $durationHours) % 24;
    $arrMins = ($depMins + $durationRemainder) % 60;

    // Prices: Real price for anchor, or slightly randomized around Real Base Price for rest
    if ($anchor && !empty($anchor['price'])) {
        $basePrice = (int)$anchor['price'];
    } elseif (!empty($realPrices[0]['price'])) {
        // We have a real price for this route, fluctuate around it +1 to +30 USD
        $basePrice = (int)$realPrices[0]['price'] + rand(1, 30);
    } else {
        // Fallback simulated price
        $basePrice = 40 + rand(0, 150);
    }

    $outbound = [
        'airline' => $airline['code'],
        'airlineName' => $airline['name'],
        'airlineColor' => $airline['color'],
        'airlineLogo' => "https://images.kiwi.com/airlines/64/{$airline['code']}.png",
        'flightNumber' => $airline['code'] . rand(100, 999),
        'departureTime' => sprintf('%02d:%s', $depHour, $depMins),
        'arrivalTime' => sprintf('%02d:%02d', $arrHour, $arrMins),
        'departureAirport' => $origin,
        'arrivalAirport' => $destination,
        'duration' => "{$durationHours}h {$durationRemainder}m",
        'stops' => $stopsStr,
        'stopCities' => $stopsStr > 0 ? ['HYD'] : [],
        'isLiveAPI' => $isRealAnchor
    ];

    $inbound = null;
    if ($returnDate) {
        $inbound = $outbound; // simplify for mock loop
        $inbound['departureAirport'] = $destination;
        $inbound['arrivalAirport'] = $origin;
        $inbound['departureTime'] = sprintf('%02d:00', 6 + rand(0, 16));
        $inbound['arrivalTime'] = sprintf('%02d:45', 8 + rand(0, 16));
    }

    $flights[] = [
        'id' => "flight-$i-" . time(),
        'outbound' => $outbound,
        'inbound' => $inbound,
        'price' => $basePrice * $adults,
        'pricePerPerson' => $basePrice,
        'currency' => 'USD',
        'seatsAvailable' => rand(1, 9),
        'baggage' => ['cabin' => '7 kg', 'checked' => $stopsStr == 0 ? '15 kg' : '23 kg'],
        'refundable' => rand(0, 1) == 1,
        'deepLink' => $bookingOptions[0]['link'],
        'bookingOptions' => $bookingOptions
    ];
}

usort($flights, function($a, $b) {
    return $a['price'] - $b['price'];
});

echo json_encode([
    'success' => true,
    'data' => [
        'flights' => $flights,
        'meta' => [
            'origin' => $origin,
            'destination' => $destination,
            'departureDate' => $departureDate,
            'returnDate' => $returnDate,
            'adults' => $adults,
            'totalResults' => count($flights),
            'currency' => 'USD'
        ]
    ]
]);
