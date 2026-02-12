import { API_CONFIG } from '@/config/api';

export interface TravelpayoutsSearchParams {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    currency?: string;
}

export async function searchFlightsTravelpayouts(params: TravelpayoutsSearchParams) {
    const { origin, destination, departureDate, returnDate, currency = 'INR' } = params;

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

        // Travelpayouts returns data in a specific format: { success: true, data: { BOM: { "0": { price: ... } } } }
        const resultData = data.data[destination] || {};
        const flights = Object.values(resultData).map((flight: any, index: number) => {
            return {
                id: `tp-${index}-${Date.now()}`,
                outbound: {
                    airline: flight.airline,
                    airlineLogo: `https://pics.avs.io/al_base/120/60/${flight.airline}.png`,
                    departureTime: flight.departure_at.split('T')[1].substring(0, 5),
                    arrivalTime: '--:--', // Travelpayouts cheap API doesn't always provide arrival time
                    departureAirport: origin,
                    arrivalAirport: destination,
                    duration: 'N/A',
                    stops: 0, // Cheap API usually returns direct or doesn't specify stops clearly in this endpoint
                },
                price: flight.price,
                currency: currency,
                deepLink: `https://www.aviasales.com/search/${origin}${departureDate}${destination}${returnDate || ''}?marker=497808`, // Example marker from script
            };
        });

        return flights;
    } catch (error) {
        console.error('Travelpayouts search failed:', error);
        return [];
    }
}
