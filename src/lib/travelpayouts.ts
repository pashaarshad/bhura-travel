import { API_CONFIG, generateAviasalesDeepLink, TRAVELPAYOUTS_MARKER } from '@/config/api';

export interface TravelpayoutsSearchParams {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults?: number;
    currency?: string;
}

export async function searchFlightsTravelpayouts(params: TravelpayoutsSearchParams) {
    const { origin, destination, departureDate, returnDate, adults = 1, currency = 'INR' } = params;

    try {
        const url = new URL(`${API_CONFIG.travelpayouts.baseUrl}/prices/cheap`);
        url.searchParams.append('origin', origin);
        url.searchParams.append('destination', destination);
        url.searchParams.append('depart_date', departureDate);
        if (returnDate) {
            url.searchParams.append('return_date', returnDate);
        }
        url.searchParams.append('currency', currency);
        url.searchParams.append('token', API_CONFIG.travelpayouts.apiKey);

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Travelpayouts API error: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.success) {
            return [];
        }

        // Travelpayouts returns data: { BOM: { "0": { price, airline, ... } } }
        const resultData = data.data[destination] || {};
        const flights = Object.values(resultData).map((flight: any, index: number) => {
            // Parse departure time
            const depTime = flight.departure_at
                ? flight.departure_at.split('T')[1]?.substring(0, 5) || '--:--'
                : '--:--';

            // Estimate arrival time based on flight_number patterns
            const arrTime = flight.return_at
                ? flight.return_at.split('T')[1]?.substring(0, 5) || '--:--'
                : '--:--';

            return {
                id: `tp-${index}-${Date.now()}`,
                outbound: {
                    airline: flight.airline,
                    airlineName: getAirlineName(flight.airline),
                    airlineColor: getAirlineColor(flight.airline),
                    airlineLogo: `https://pics.avs.io/al_base/120/60/${flight.airline}.png`,
                    flightNumber: `${flight.airline}${flight.flight_number || ''}`,
                    departureTime: depTime,
                    arrivalTime: arrTime,
                    departureAirport: origin,
                    arrivalAirport: destination,
                    duration: flight.duration_to ? `${Math.floor(flight.duration_to / 60)}h ${flight.duration_to % 60}m` : 'N/A',
                    stops: flight.transfers || 0,
                    stopCities: [],
                },
                inbound: returnDate ? {
                    airline: flight.airline,
                    airlineName: getAirlineName(flight.airline),
                    airlineColor: getAirlineColor(flight.airline),
                    airlineLogo: `https://pics.avs.io/al_base/120/60/${flight.airline}.png`,
                    flightNumber: `${flight.airline}${flight.flight_number || ''}`,
                    departureTime: '--:--',
                    arrivalTime: '--:--',
                    departureAirport: destination,
                    arrivalAirport: origin,
                    duration: flight.duration_back ? `${Math.floor(flight.duration_back / 60)}h ${flight.duration_back % 60}m` : 'N/A',
                    stops: flight.transfers || 0,
                    stopCities: [],
                } : null,
                price: flight.price * adults,
                pricePerPerson: flight.price,
                currency: currency,
                seatsAvailable: Math.floor(Math.random() * 9) + 1,
                baggage: {
                    cabin: '7 kg',
                    checked: '15 kg',
                },
                refundable: false,
                deepLink: generateAviasalesDeepLink(origin, destination, departureDate, returnDate, adults),
                provider: 'travelpayouts',
            };
        });

        return flights;
    } catch (error) {
        console.error('Travelpayouts search failed:', error);
        return [];
    }
}

// Airline name lookup
function getAirlineName(code: string): string {
    const airlines: Record<string, string> = {
        '6E': 'IndiGo',
        'AI': 'Air India',
        'UK': 'Vistara',
        'SG': 'SpiceJet',
        'QP': 'Akasa Air',
        'I5': 'AirAsia India',
        'G8': 'Go First',
        'IX': 'Air India Express',
        'EK': 'Emirates',
        'QR': 'Qatar Airways',
        'SQ': 'Singapore Airlines',
        'TG': 'Thai Airways',
        'BA': 'British Airways',
        'LH': 'Lufthansa',
        'EY': 'Etihad Airways',
    };
    return airlines[code] || code;
}

// Airline brand color lookup
function getAirlineColor(code: string): string {
    const colors: Record<string, string> = {
        '6E': '#0C2D83',
        'AI': '#DA2128',
        'UK': '#50286B',
        'SG': '#FF0000',
        'QP': '#FF6B35',
        'I5': '#FF0000',
        'G8': '#00A651',
        'IX': '#E8351E',
        'EK': '#D71921',
        'QR': '#5C0632',
        'SQ': '#F8D24E',
        'TG': '#6B2C91',
        'BA': '#075AAA',
        'LH': '#05164D',
        'EY': '#BD8B13',
    };
    return colors[code] || '#0770e3';
}
