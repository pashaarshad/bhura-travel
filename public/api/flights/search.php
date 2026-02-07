<?php
/**
 * ============================================
 * BHURAR TRAVEL - Flight Search API
 * ============================================
 * API Endpoint: GET /api/flights/search.php
 * 
 * Generates mock flight search results
 * In production, integrate with real flight API
 * ============================================
 */

require_once __DIR__ . '/../config.php';

// Allow GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendErrorResponse('Method not allowed', 405);
}

// Get search parameters
$origin = isset($_GET['origin']) ? strtoupper($_GET['origin']) : 'DEL';
$destination = isset($_GET['destination']) ? strtoupper($_GET['destination']) : 'BOM';
$departureDate = isset($_GET['departureDate']) ? $_GET['departureDate'] : date('Y-m-d');
$returnDate = isset($_GET['returnDate']) ? $_GET['returnDate'] : null;
$adults = isset($_GET['adults']) ? intval($_GET['adults']) : 1;
$cabinClass = isset($_GET['cabinClass']) ? $_GET['cabinClass'] : 'economy';

// Airlines data
$airlines = [
    ['code' => '6E', 'name' => 'IndiGo', 'color' => '#0C2D83'],
    ['code' => 'AI', 'name' => 'Air India', 'color' => '#DA2128'],
    ['code' => 'UK', 'name' => 'Vistara', 'color' => '#50286B'],
    ['code' => 'SG', 'name' => 'SpiceJet', 'color' => '#FF0000'],
    ['code' => 'QP', 'name' => 'Akasa Air', 'color' => '#FF6B35'],
];

/**
 * Generate mock flight data
 */
function generateMockFlights($origin, $destination, $departureDate, $returnDate, $adults, $airlines) {
    $flights = [];
    
    for ($i = 0; $i < 20; $i++) {
        $airline = $airlines[array_rand($airlines)];
        $depHour = 6 + rand(0, 15);
        $duration = 1 + rand(0, 2);
        $durationMins = rand(0, 59);
        $arrHour = ($depHour + $duration) % 24;
        $stops = rand(0, 10) > 7 ? 1 : 0;
        $basePrice = 3500 + rand(0, 12000);
        
        $outbound = [
            'airline' => $airline['code'],
            'airlineName' => $airline['name'],
            'airlineColor' => $airline['color'],
            'flightNumber' => $airline['code'] . (100 + rand(0, 899)),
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
            $returnDepHour = 6 + rand(0, 15);
            $returnDuration = 1 + rand(0, 2);
            $returnDurationMins = rand(0, 59);
            $returnArrHour = ($returnDepHour + $returnDuration) % 24;
            
            $inbound = [
                'airline' => $returnAirline['code'],
                'airlineName' => $returnAirline['name'],
                'airlineColor' => $returnAirline['color'],
                'flightNumber' => $returnAirline['code'] . (100 + rand(0, 899)),
                'departureTime' => sprintf('%02d:%s', $returnDepHour, rand(0, 1) ? '00' : '30'),
                'arrivalTime' => sprintf('%02d:%s', $returnArrHour, rand(0, 1) ? '15' : '45'),
                'departureAirport' => $destination,
                'arrivalAirport' => $origin,
                'duration' => "{$returnDuration}h {$returnDurationMins}m",
                'stops' => rand(0, 10) > 7 ? 1 : 0,
                'stopCities' => [],
            ];
        }
        
        $flights[] = [
            'id' => "flight-{$i}-" . time() . rand(1000, 9999),
            'outbound' => $outbound,
            'inbound' => $inbound,
            'price' => $basePrice * $adults,
            'pricePerPerson' => $basePrice,
            'currency' => 'INR',
            'seatsAvailable' => rand(1, 9),
            'baggage' => [
                'cabin' => '7 kg',
                'checked' => $stops === 0 ? '15 kg' : '23 kg',
            ],
            'refundable' => rand(0, 1) === 1,
            'deepLink' => "https://example.com/book/{$airline['code']}" . (100 + $i),
        ];
    }
    
    // Sort by price
    usort($flights, function($a, $b) {
        return $a['price'] - $b['price'];
    });
    
    return $flights;
}

// Generate flights
$flights = generateMockFlights($origin, $destination, $departureDate, $returnDate, $adults, $airlines);

// Return response
sendJsonResponse([
    'success' => true,
    'data' => [
        'flights' => $flights,
        'meta' => [
            'origin' => $origin,
            'destination' => $destination,
            'departureDate' => $departureDate,
            'returnDate' => $returnDate,
            'adults' => $adults,
            'cabinClass' => $cabinClass,
            'totalResults' => count($flights),
            'currency' => 'INR',
            'market' => 'IN',
        ],
    ],
]);
?>
