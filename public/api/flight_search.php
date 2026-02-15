<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');

$origin = $_GET['origin'] ?? 'DEL';
$destination = $_GET['destination'] ?? 'BOM';
$departureDate = $_GET['departureDate'] ?? date('Y-m-d');
$returnDate = $_GET['returnDate'] ?? null;
$adults = (int)($_GET['adults'] ?? 1);

// Mock Airlines Data
$airlines = [
    '6E' => ['name' => 'IndiGo', 'color' => '#0C2D83'],
    'AI' => ['name' => 'Air India', 'color' => '#DA2128'],
    'UK' => ['name' => 'Vistara', 'color' => '#50286B'],
    'SG' => ['name' => 'SpiceJet', 'color' => '#FF0000'],
    'QP' => ['name' => 'Akasa Air', 'color' => '#FF6B35']
];

function generateMockFlights($origin, $destination, $departureDate, $returnDate, $adults, $airlines) {
    $flights = [];
    $airlineKeys = array_keys($airlines);
    
    // Booking Options Generator (Partial Logic)
    $marker = '703191';
    $depParts = explode('-', $departureDate);
    $depFormatted = $depParts[2] . $depParts[1];
    $searchPath = $origin . $depFormatted . $destination;
    if ($returnDate) {
        $retParts = explode('-', $returnDate);
        $searchPath .= $retParts[2] . $retParts[1];
    }
    $searchPath .= $adults;
    
    $bookingOptions = [
        [
            'platform' => 'Aviasales',
            'logo' => '✈️',
            'color' => '#FF6C00',
            'link' => "https://www.aviasales.com/search/{$searchPath}?marker={$marker}"
        ],
        [
            'platform' => 'Google Flights',
            'logo' => '🔍',
            'color' => '#4285F4',
            'link' => "https://www.google.com/travel/flights?q=flights+from+{$origin}+to+{$destination}+on+{$departureDate}"
        ]
    ];

    for ($i = 0; $i < 20; $i++) {
        $airlineCode = $airlineKeys[array_rand($airlineKeys)];
        $airline = $airlines[$airlineCode];
        
        $depHour = mt_rand(6, 21);
        $durationHrs = mt_rand(1, 4);
        $durationMins = mt_rand(0, 59);
        $arrHour = ($depHour + $durationHrs) % 24;
        $stops = (mt_rand(0, 10) > 7) ? 1 : 0;
        
        $basePrice = 3500 + mt_rand(0, 12000);
        
        $outbound = [
            'airline' => $airlineCode,
            'airlineName' => $airline['name'],
            'airlineColor' => $airline['color'],
            'airlineLogo' => "https://images.kiwi.com/airlines/64/{$airlineCode}.png",
            'flightNumber' => $airlineCode . mt_rand(100, 999),
            'departureTime' => sprintf("%02d:%s", $depHour, (mt_rand(0, 1) ? '00' : '30')),
            'arrivalTime' => sprintf("%02d:%s", $arrHour, (mt_rand(0, 1) ? '15' : '45')),
            'departureAirport' => $origin,
            'arrivalAirport' => $destination,
            'duration' => "{$durationHrs}h {$durationMins}m",
            'stops' => $stops,
            'stopCities' => $stops > 0 ? ['HYD'] : []
        ];

        $inbound = null;
        if ($returnDate) {
            $retCode = $airlineKeys[array_rand($airlineKeys)];
            $retAirline = $airlines[$retCode];
            $retDepHour = mt_rand(6, 21);
            $retDurHrs = mt_rand(1, 4);
            $retDurMins = mt_rand(0, 59);
            $retArrHour = ($retDepHour + $retDurHrs) % 24;
            
            $inbound = [
                'airline' => $retCode,
                'airlineName' => $retAirline['name'],
                'airlineColor' => $retAirline['color'],
                'airlineLogo' => "https://images.kiwi.com/airlines/64/{$retCode}.png",
                'flightNumber' => $retCode . mt_rand(100, 999),
                'departureTime' => sprintf("%02d:%s", $retDepHour, (mt_rand(0, 1) ? '00' : '30')),
                'arrivalTime' => sprintf("%02d:%s", $retArrHour, (mt_rand(0, 1) ? '15' : '45')),
                'departureAirport' => $destination,
                'arrivalAirport' => $origin,
                'duration' => "{$retDurHrs}h {$retDurMins}m",
                'stops' => (mt_rand(0, 10) > 7) ? 1 : 0,
                'stopCities' => []
            ];
        }

        $flights[] = [
            'id' => "flight-{$i}-" . time(),
            'outbound' => $outbound,
            'inbound' => $inbound,
            'price' => $basePrice * $adults,
            'pricePerPerson' => $basePrice,
            'currency' => 'INR',
            'seatsAvailable' => mt_rand(1, 9),
            'baggage' => [
                'cabin' => '7 kg',
                'checked' => $stops === 0 ? '15 kg' : '23 kg'
            ],
            'refundable' => (bool)mt_rand(0, 1),
            'deepLink' => $bookingOptions[0]['link'],
            'bookingOptions' => $bookingOptions,
            'provider' => 'mock_php'
        ];
    }
    
    usort($flights, function($a, $b) {
        return $a['price'] <=> $b['price'];
    });
    
    return $flights;
}

// TODO: Api Call Logic (Optional integration with Travelpayouts if desired)
// For now, returning robust mock data as requested to ensure functionality without server-side Node.js

$flights = generateMockFlights($origin, $destination, $departureDate, $returnDate, $adults, $airlines);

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
            'provider' => 'mock_php'
        ]
    ]
]);
?>
