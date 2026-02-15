import { NextRequest, NextResponse } from 'next/server';
import { generateAviasalesDeepLink } from '@/config/api';

// Mock flight data generator with real airline data
const AIRLINES = [
    { code: '6E', name: 'IndiGo', color: '#0C2D83' },
    { code: 'AI', name: 'Air India', color: '#DA2128' },
    { code: 'UK', name: 'Vistara', color: '#50286B' },
    { code: 'SG', name: 'SpiceJet', color: '#FF0000' },
    { code: 'QP', name: 'Akasa Air', color: '#FF6B35' },
];

function generateMockFlights(
    origin: string,
    destination: string,
    departureDate: string,
    returnDate: string | null,
    adults: number
) {
    const flights = [];

    for (let i = 0; i < 20; i++) {
        const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
        const depHour = 6 + Math.floor(Math.random() * 16);
        const duration = 1 + Math.floor(Math.random() * 3);
        const durationMins = Math.floor(Math.random() * 60);
        const arrHour = (depHour + duration) % 24;
        const stops = Math.random() > 0.7 ? 1 : 0;
        const basePrice = 3500 + Math.floor(Math.random() * 12000);

        const outbound = {
            airline: airline.code,
            airlineName: airline.name,
            airlineColor: airline.color,
            airlineLogo: `https://pics.avs.io/al_base/120/60/${airline.code}.png`,
            flightNumber: `${airline.code}${100 + Math.floor(Math.random() * 900)}`,
            departureTime: `${String(depHour).padStart(2, '0')}:${Math.random() > 0.5 ? '00' : '30'}`,
            arrivalTime: `${String(arrHour).padStart(2, '0')}:${Math.random() > 0.5 ? '15' : '45'}`,
            departureAirport: origin,
            arrivalAirport: destination,
            duration: `${duration}h ${durationMins}m`,
            stops,
            stopCities: stops > 0 ? ['HYD'] : [],
        };

        let inbound = null;
        if (returnDate) {
            const returnAirline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
            const returnDepHour = 6 + Math.floor(Math.random() * 16);
            const returnDuration = 1 + Math.floor(Math.random() * 3);
            const returnDurationMins = Math.floor(Math.random() * 60);
            const returnArrHour = (returnDepHour + returnDuration) % 24;

            inbound = {
                airline: returnAirline.code,
                airlineName: returnAirline.name,
                airlineColor: returnAirline.color,
                airlineLogo: `https://pics.avs.io/al_base/120/60/${returnAirline.code}.png`,
                flightNumber: `${returnAirline.code}${100 + Math.floor(Math.random() * 900)}`,
                departureTime: `${String(returnDepHour).padStart(2, '0')}:${Math.random() > 0.5 ? '00' : '30'}`,
                arrivalTime: `${String(returnArrHour).padStart(2, '0')}:${Math.random() > 0.5 ? '15' : '45'}`,
                departureAirport: destination,
                arrivalAirport: origin,
                duration: `${returnDuration}h ${returnDurationMins}m`,
                stops: Math.random() > 0.7 ? 1 : 0,
                stopCities: [],
            };
        }

        flights.push({
            id: `flight-${i}-${Date.now()}`,
            outbound,
            inbound,
            price: basePrice * adults,
            pricePerPerson: basePrice,
            currency: 'INR',
            seatsAvailable: Math.floor(Math.random() * 9) + 1,
            baggage: {
                cabin: '7 kg',
                checked: stops === 0 ? '15 kg' : '23 kg',
            },
            refundable: Math.random() > 0.5,
            // All flights redirect to Aviasales with affiliate marker
            deepLink: generateAviasalesDeepLink(origin, destination, departureDate, returnDate || undefined, adults),
            provider: 'mock',
        });
    }

    return flights.sort((a, b) => a.price - b.price);
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);

    const extractIata = (str: string) => {
        const match = str.match(/\(([A-Z]{3})\)/);
        return match ? match[1] : str.substring(0, 3).toUpperCase();
    };

    const origin = extractIata(searchParams.get('origin') || 'DEL');
    const destination = extractIata(searchParams.get('destination') || 'BOM');
    const departureDate = searchParams.get('departureDate') || new Date().toISOString().split('T')[0];
    const returnDate = searchParams.get('returnDate');
    const adults = parseInt(searchParams.get('adults') || '1');

    try {
        const { getActiveAPIConfig } = await import('@/config/api');
        const apiConfig = getActiveAPIConfig();

        // Try Travelpayouts API if configured
        if (apiConfig.provider === 'travelpayouts') {
            const { searchFlightsTravelpayouts } = await import('@/lib/travelpayouts');
            const flights = await searchFlightsTravelpayouts({
                origin,
                destination,
                departureDate,
                returnDate: returnDate || undefined,
                adults,
            });

            if (flights.length > 0) {
                return NextResponse.json({
                    success: true,
                    data: {
                        flights,
                        meta: {
                            origin,
                            destination,
                            departureDate,
                            returnDate,
                            adults,
                            totalResults: flights.length,
                            currency: flights[0]?.currency || 'INR',
                            provider: 'travelpayouts',
                        },
                    },
                });
            }
            // If Travelpayouts returns empty, fall through to mock
        }
    } catch (error) {
        console.error('API Search Error:', error);
    }

    // Fallback to mock data (still uses Aviasales affiliate links)
    const flights = generateMockFlights(origin, destination, departureDate, returnDate, adults);

    return NextResponse.json({
        success: true,
        data: {
            flights,
            meta: {
                origin,
                destination,
                departureDate,
                returnDate,
                adults,
                totalResults: flights.length,
                currency: 'INR',
                provider: 'mock',
            },
        },
    });
}
