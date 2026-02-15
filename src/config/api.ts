// API Configuration for Flight/Hotel/Car Search
// This file centralizes all API endpoints and keys

export interface APIConfig {
    baseUrl: string;
    apiKey: string;
    apiSecret?: string;
}

// Travelpayouts Partner Marker (for affiliate links)
export const TRAVELPAYOUTS_MARKER = process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER || '703191';

// ── Affiliate Platforms ──
// Each platform has a name, logo, and link generator
export interface BookingOption {
    platform: string;
    logo: string;
    color: string;
    link: string;
}

/**
 * Generate all available booking options for a flight.
 * Each option is a different affiliate platform the user can book through.
 */
export function generateBookingOptions(
    origin: string,
    destination: string,
    departureDate: string,
    returnDate?: string,
    adults: number = 1
): BookingOption[] {
    const options: BookingOption[] = [];

    // 1. Aviasales (via Travelpayouts API - always available when marker is set)
    if (TRAVELPAYOUTS_MARKER) {
        const depParts = departureDate.split('-');
        const depFormatted = `${depParts[2]}${depParts[1]}`; // DDMM
        let searchPath = `${origin}${depFormatted}${destination}`;
        if (returnDate) {
            const retParts = returnDate.split('-');
            searchPath += `${retParts[2]}${retParts[1]}`;
        }
        searchPath += String(adults);

        options.push({
            platform: 'Aviasales',
            logo: '✈️',
            color: '#FF6C00',
            link: `https://www.aviasales.com/search/${searchPath}?marker=${TRAVELPAYOUTS_MARKER}`,
        });
    }

    // 2. Klook (direct affiliate link)
    const klookLink = process.env.NEXT_PUBLIC_FLIGHTS_KLOOK_LINK;
    if (klookLink) {
        options.push({
            platform: 'Klook',
            logo: '🟠',
            color: '#FF5722',
            link: klookLink,
        });
    }

    // 3. Trip.com (via Travelpayouts - add when connected)
    // options.push({ platform: 'Trip.com', logo: '🔵', color: '#287DFA', link: '...' });

    // 4. Fallback: Google Flights (non-affiliate, for completeness)
    options.push({
        platform: 'Google Flights',
        logo: '🔍',
        color: '#4285F4',
        link: `https://www.google.com/travel/flights?q=flights+from+${origin}+to+${destination}+on+${departureDate}`,
    });

    return options;
}

// ── API Configurations ──

export const API_CONFIG = {
    // Skyscanner RapidAPI Configuration
    skyscanner: {
        baseUrl: 'https://skyscanner-api.p.rapidapi.com/v3',
        apiKey: process.env.NEXT_PUBLIC_SKYSCANNER_API_KEY || '',
        headers: {
            'X-RapidAPI-Key': process.env.NEXT_PUBLIC_SKYSCANNER_API_KEY || '',
            'X-RapidAPI-Host': 'skyscanner-api.p.rapidapi.com',
        },
        endpoints: {
            searchFlights: '/flights/live/search/create',
            pollFlights: '/flights/live/search/poll',
            autosuggest: '/autosuggest/flights',
            getCalendar: '/flights/browse/calendar',
        },
    },

    // Amadeus API Configuration
    amadeus: {
        baseUrl: 'https://api.amadeus.com/v2',
        authUrl: 'https://api.amadeus.com/v1/security/oauth2/token',
        apiKey: process.env.NEXT_PUBLIC_AMADEUS_API_KEY || '',
        apiSecret: process.env.NEXT_PUBLIC_AMADEUS_API_SECRET || '',
        endpoints: {
            flightOffers: '/shopping/flight-offers',
            flightPrice: '/shopping/flight-offers/pricing',
            airportSearch: '/reference-data/locations',
        },
    },

    // Travelpayouts (Aviasales) API Configuration
    travelpayouts: {
        baseUrl: 'https://api.travelpayouts.com/v1',
        apiKey: process.env.TRAVELPAYOUTS_ACCESS_TOKEN || '',
        marker: TRAVELPAYOUTS_MARKER,
        endpoints: {
            pricesCheap: '/prices/cheap',
            pricesDirect: '/prices/direct',
            pricesMonthly: '/prices/monthly',
            dataAirlines: '/data/en/airlines.json',
            dataAirports: '/data/en/airports.json',
        },
    },

    // Mock API for development/testing
    mock: {
        baseUrl: '/api',
        enabled: process.env.NODE_ENV === 'development',
        endpoints: {
            searchFlights: '/flights/search',
            getCalendarPrices: '/flights/calendar-prices',
            getAirlines: '/airlines',
            getAirports: '/airports',
        },
    },
};

// Currency and Locale Settings
export const LOCALE_CONFIG = {
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    country: 'IN',
    market: 'IN',
};

// Flight Search Defaults
export const SEARCH_DEFAULTS = {
    maxStops: 2,
    maxResults: 50,
    sortBy: 'price',
    cabinClass: 'economy',
    adults: 1,
    children: 0,
    infants: 0,
};

// Date Format Settings
export const DATE_CONFIG = {
    displayFormat: 'EEE, d MMM',
    apiFormat: 'yyyy-MM-dd',
    calendarFormat: 'd',
};

// Helper function to get active API config
export function getActiveAPIConfig() {
    if (API_CONFIG.skyscanner.apiKey) {
        return { provider: 'skyscanner' as const, config: API_CONFIG.skyscanner };
    }
    if (API_CONFIG.amadeus.apiKey) {
        return { provider: 'amadeus' as const, config: API_CONFIG.amadeus };
    }
    if (API_CONFIG.travelpayouts.apiKey) {
        return { provider: 'travelpayouts' as const, config: API_CONFIG.travelpayouts };
    }
    return { provider: 'mock' as const, config: API_CONFIG.mock };
}

export default API_CONFIG;
