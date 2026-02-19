<?php
header('Content-Type: application/json');

function generateBookingOptions($origin, $destination, $departureDate, $returnDate = null, $adults = 1) {
    $options = [];
    $marker = "703191"; // Default marker

    // 1. Aviasales
    $depParts = explode('-', $departureDate);
    $depFormatted = $depParts[2] . $depParts[1]; // DDMM
    $searchPath = $origin . $depFormatted . $destination;
    if ($returnDate) {
        $retParts = explode('-', $returnDate);
        $searchPath .= $retParts[2] . $retParts[1];
    }
    $searchPath .= $adults;

    $options[] = [
        'platform' => 'Aviasales',
        'logo' => '✈️',
        'color' => '#FF6C00',
        'link' => "https://www.aviasales.com/search/$searchPath?marker=$marker"
    ];

    // 2. Klook
    $options[] = [
        'platform' => 'Klook',
        'logo' => '🟠',
        'color' => '#FF5722',
        'link' => "https://klook.tpm.li/87gS6fKW"
    ];

    $options[] = [
        'platform' => 'Google Flights',
        'logo' => '🔍',
        'color' => '#4285F4',
        'link' => "https://www.google.com/travel/flights?q=flights+from+$origin+to+$destination+on+$departureDate"
    ];

    return $options;
}

$origin = isset($_GET['origin']) ? strtoupper(substr($_GET['origin'], -4, 3)) : 'DEL';
if (strlen($origin) != 3) $origin = 'DEL';

$destination = isset($_GET['destination']) ? strtoupper(substr($_GET['destination'], -4, 3)) : 'BOM';
if (strlen($destination) != 3) $destination = 'BOM';

$departureDate = isset($_GET['departureDate']) ? $_GET['departureDate'] : date('Y-m-d');
$returnDate = isset($_GET['returnDate']) ? $_GET['returnDate'] : null;
$adults = isset($_GET['adults']) ? (int)$_GET['adults'] : 1;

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
