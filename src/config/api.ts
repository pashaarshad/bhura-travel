// API Configuration for Flight/Hotel/Car Search
// This file centralizes all API endpoints and keys

export interface APIConfig {
    baseUrl: string;
    apiKey: string;
    apiSecret?: string;
}

// Travelpayouts Partner Marker (for affiliate links)
export const TRAVELPAYOUTS_MARKER = process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER || '703191';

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
    sortBy: 'price', // price, duration, departure
    cabinClass: 'economy',
    adults: 1,
    children: 0,
    infants: 0,
};

// Date Format Settings
export const DATE_CONFIG = {
    displayFormat: 'EEE, d MMM', // Mon, 2 Feb
    apiFormat: 'yyyy-MM-dd',     // 2026-02-02
    calendarFormat: 'd',         // 2
};

/**
 * Generate an Aviasales affiliate deep link for a flight search.
 * Format: https://www.aviasales.com/search/DEL1502BOM1?marker=703191
 * 
 * @param origin - IATA code (e.g., "DEL")
 * @param destination - IATA code (e.g., "BOM")  
 * @param departureDate - Date in YYYY-MM-DD format
 * @param returnDate - Optional return date in YYYY-MM-DD format
 * @param adults - Number of passengers (default 1)
 */
export function generateAviasalesDeepLink(
    origin: string,
    destination: string,
    departureDate: string,
    returnDate?: string,
    adults: number = 1
): string {
    // Convert YYYY-MM-DD to DDMM format for Aviasales URL
    const depParts = departureDate.split('-');
    const depFormatted = `${depParts[2]}${depParts[1]}`; // DD + MM

    let searchPath = `${origin}${depFormatted}${destination}`;

    if (returnDate) {
        const retParts = returnDate.split('-');
        const retFormatted = `${retParts[2]}${retParts[1]}`;
        searchPath += retFormatted;
    }

    searchPath += String(adults);

    return `https://www.aviasales.com/search/${searchPath}?marker=${TRAVELPAYOUTS_MARKER}`;
}

// Helper function to get active API config
export function getActiveAPIConfig() {
    // Check if Skyscanner API is configured
    if (API_CONFIG.skyscanner.apiKey) {
        return {
            provider: 'skyscanner' as const,
            config: API_CONFIG.skyscanner,
        };
    }

    // Check if Amadeus API is configured
    if (API_CONFIG.amadeus.apiKey) {
        return {
            provider: 'amadeus' as const,
            config: API_CONFIG.amadeus,
        };
    }

    // Check if Travelpayouts API is configured
    if (API_CONFIG.travelpayouts.apiKey) {
        return {
            provider: 'travelpayouts' as const,
            config: API_CONFIG.travelpayouts,
        };
    }

    // Fall back to mock API
    return {
        provider: 'mock' as const,
        config: API_CONFIG.mock,
    };
}

export default API_CONFIG;
