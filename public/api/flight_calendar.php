<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');

$origin = $_GET['origin'] ?? 'DEL';
$destination = $_GET['destination'] ?? 'BOM';
$month = $_GET['month'] ?? date('Y-m');

function generateCalendarPrices($origin, $destination, $month) {
    $monthDate = new DateTime("{$month}-01");
    $start = clone $monthDate;
    $end = clone $monthDate;
    $end->modify('last day of this month');
    $today = new DateTime('today');
    $prices = [];

    $period = new DatePeriod($start, new DateInterval('P1D'), (clone $end)->modify('+1 day'));
    foreach ($period as $day) {
        if ($day >= $today) {
            $basePrice = 4500 + mt_rand(0, 8000);
            $dow = (int)$day->format('w');
            $isWeekend = ($dow === 0 || $dow === 6);
            $price = (int)round($basePrice * ($isWeekend ? 1.3 : 1));

            if ($price < 6500) $level = 'low';
            elseif ($price < 9500) $level = 'medium';
            else $level = 'high';

            $prices[$day->format('Y-m-d')] = [
                'price' => $price,
                'level' => $level,
                'available' => (mt_rand(1, 10) > 1)
            ];
        }
    }
    return $prices;
}

$prices = generateCalendarPrices($origin, $destination, $month);

$nextMonthDate = new DateTime("{$month}-15");
$nextMonthDate->modify('+30 days');
$nextMonth = $nextMonthDate->format('Y-m');
$nextMonthPrices = generateCalendarPrices($origin, $destination, $nextMonth);

$cheapest = null;
$cheapestPrice = PHP_INT_MAX;
foreach ($prices as $date => $data) {
    if ($data['available'] && $data['price'] < $cheapestPrice) {
        $cheapestPrice = $data['price'];
        $cheapest = $date;
    }
}

echo json_encode([
    'success' => true,
    'data' => [
        'origin' => $origin,
        'destination' => $destination,
        'months' => [
            $month => $prices,
            $nextMonth => $nextMonthPrices
        ],
        'cheapestDate' => $cheapest,
        'currency' => 'INR'
    ]
]);
?>
