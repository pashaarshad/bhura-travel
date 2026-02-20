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

for ($i = 0; $i < 20; $i++) {
    $airline = $airlines[array_rand($airlines)];
    $depHour = 6 + rand(0, 16);
    $duration = 1 + rand(0, 3);
    $durationMins = rand(0, 59);
    $arrHour = ($depHour + $duration) % 24;
    $stops = rand(0, 10) > 7 ? 1 : 0;
    $basePrice = 3500 + rand(0, 12000);

    $outbound = [
        'airline' => $airline['code'],
        'airlineName' => $airline['name'],
        'airlineColor' => $airline['color'],
        'airlineLogo' => "https://images.kiwi.com/airlines/64/{$airline['code']}.png",
        'flightNumber' => $airline['code'] . rand(100, 999),
        'departureTime' => sprintf('%02d:%s', $depHour, rand(0, 1) ? '00' : '30'),
        'arrivalTime' => sprintf('%02d:%s', $arrHour, rand(0, 1) ? '15' : '45'),
        'departureAirport' => $origin,
        'arrivalAirport' => $destination,
        'duration' => "{$duration}h {$durationMins}m",
        'stops' => $stops,
        'stopCities' => $stops > 0 ? ['HYD'] : [],
    ];

    $inbound = null;
    if ($returnDate) {
        $returnAirline = $airlines[array_rand($airlines)];
        $inbound = [
            'airline' => $returnAirline['code'],
            'airlineName' => $returnAirline['name'],
            'airlineColor' => $returnAirline['color'],
            'airlineLogo' => "https://images.kiwi.com/airlines/64/{$returnAirline['code']}.png",
            'flightNumber' => $returnAirline['code'] . rand(100, 999),
            'departureTime' => sprintf('%02d:00', 6 + rand(0, 16)),
            'arrivalTime' => sprintf('%02d:45', 8 + rand(0, 16)),
            'departureAirport' => $destination,
            'arrivalAirport' => $origin,
            'duration' => "2h 30m",
            'stops' => rand(0, 1) ? 1 : 0,
            'stopCities' => [],
        ];
    }

    $flights[] = [
        'id' => "flight-$i-" . time(),
        'outbound' => $outbound,
        'inbound' => $inbound,
        'price' => $basePrice * $adults,
        'pricePerPerson' => $basePrice,
        'currency' => 'INR',
        'seatsAvailable' => rand(1, 9),
        'baggage' => ['cabin' => '7 kg', 'checked' => $stops === 0 ? '15 kg' : '23 kg'],
        'refundable' => rand(0, 1) == 1,
        'deepLink' => $bookingOptions[0]['link'],
        'bookingOptions' => $bookingOptions,
        'provider' => 'mock'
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
            'currency' => 'INR',
            'provider' => 'mock'
        ]
    ]
]);
