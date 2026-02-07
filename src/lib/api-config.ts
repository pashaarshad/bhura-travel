/**
 * ============================================
 * BHURAR TRAVEL - API Configuration
 * ============================================
 * Central configuration for API endpoints
 * 
 * In static export with PHP backend, all API calls
 * go to PHP files instead of Next.js API routes
 * ============================================
 */

// Detect environment
const isDevelopment = process.env.NODE_ENV === 'development';

// API Base URL
// In development: use local Next.js dev server or PHP server
// In production: use relative paths (same domain)
export const API_BASE_URL = isDevelopment
    ? '' // Empty for same-origin requests
    : '';

/**
 * API Endpoints
 * These point to PHP files in the /api/ directory
 */
export const API_ENDPOINTS = {
    // PayPal
    paypal: {
        createOrder: '/api/paypal/create-order.php',
        captureOrder: '/api/paypal/capture-order.php',
    },

    // Flights
    flights: {
        search: '/api/flights/search.php',
    },

    // Email
    sendEmail: '/api/send-email.php',
    bookingConfirmation: '/api/booking-confirmation.php',
};

/**
 * Helper function to make API calls
 */
export async function apiCall<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const defaultOptions: RequestInit = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const response = await fetch(url, {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'API request failed');
    }

    return data;
}

/**
 * PayPal API calls
 */
export const PayPalAPI = {
    async createOrder(amount: number, currency: string = 'USD', description?: string) {
        return apiCall<{ success: boolean; orderId: string; status: string }>(
            API_ENDPOINTS.paypal.createOrder,
            {
                method: 'POST',
                body: JSON.stringify({ amount, currency, description }),
            }
        );
    },

    async captureOrder(orderId: string) {
        return apiCall<{
            success: boolean;
            status: string;
            orderId: string;
            captureId?: string;
            pnr?: string;
            amount?: { value: string; currency_code: string };
            payer?: { email: string; name: string };
            message: string;
        }>(
            API_ENDPOINTS.paypal.captureOrder,
            {
                method: 'POST',
                body: JSON.stringify({ orderId }),
            }
        );
    },
};

/**
 * Email API calls
 */
export const EmailAPI = {
    async sendBookingConfirmation(data: {
        email: string;
        pnr: string;
        passengerName: string;
        flightNumber?: string;
        departure?: string;
        arrival?: string;
        date?: string;
        time?: string;
        amount?: string;
        seatNumber?: string;
    }) {
        return apiCall<{ success: boolean; emailId?: string; message: string }>(
            API_ENDPOINTS.bookingConfirmation,
            {
                method: 'POST',
                body: JSON.stringify(data),
            }
        );
    },

    async sendEmail(data: {
        to: string;
        subject: string;
        html?: string;
        text?: string;
    }) {
        return apiCall<{ success: boolean; emailId?: string; message: string }>(
            API_ENDPOINTS.sendEmail,
            {
                method: 'POST',
                body: JSON.stringify(data),
            }
        );
    },
};

export default {
    API_BASE_URL,
    API_ENDPOINTS,
    apiCall,
    PayPalAPI,
    EmailAPI,
};
