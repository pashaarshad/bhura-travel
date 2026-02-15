import { Duffel } from '@duffel/api';
import { format } from 'date-fns';

const duffelToken = process.env.NEXT_PUBLIC_DUFFEL_ACCESS_TOKEN || '';

export const duffel = new Duffel({
    token: duffelToken,
});

export interface DuffelSearchParams {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults: number;
    children?: number;
    infants?: number;
    cabinClass?: 'economy' | 'premium_economy' | 'business' | 'first';
}

export async function searchFlightsDuffel(params: DuffelSearchParams) {
    try {
        const passengers = [];
        for (let i = 0; i < params.adults; i++) passengers.push({ type: 'adult' });
        if (params.children) for (let i = 0; i < params.children; i++) passengers.push({ type: 'child' });
        if (params.infants) for (let i = 0; i < params.infants; i++) passengers.push({ type: 'infant_without_seat' });

        const slices = [
            {
                origin: params.origin,
                destination: params.destination,
                departure_date: params.departureDate,
            },
        ];

        if (params.returnDate) {
            slices.push({
                origin: params.destination,
                destination: params.origin,
                departure_date: params.returnDate,
            });
        }

        const offerRequest = await duffel.offerRequests.create({
            slices: slices as any,
            passengers: passengers as any,
            cabin_class: params.cabinClass || 'economy',
        });

        const offers = await duffel.offers.list({
            offer_request_id: offerRequest.data.id,
        });

        // PROFIT MARKUP CONFIGURATION
        // You can change this to a flat fee or a different percentage
        const COMMISSION_PERCENTAGE = 0.03; // 3% profit markup
        const FIXED_SERVICE_FEE = 10;       // Optional: Add a flat $10 fee

        return offers.data.map((offer) => {
            const outboundSlice = offer.slices[0];
            const inboundSlice = offer.slices[1];

            // Helper to format duration: ISO 8601 duration string to readable format
            const formatDuration = (d: string) => {
                // Duffel returns ISO8601 duration like PT2H30M
                const match = d.match(/PT(\d+H)?(\d+M)?/);
                const hours = match?.[1] ? match[1].replace('H', 'h ') : '';
                const minutes = match?.[2] ? match[2].replace('M', 'm') : '0m';
                return `${hours}${minutes}`.trim();
            };

            // Calculate the total price with your profit
            const basePrice = parseFloat(offer.total_amount);
            const totalWithMarkup = (basePrice * (1 + COMMISSION_PERCENTAGE)) + FIXED_SERVICE_FEE;

            const out = outboundSlice as any;
            const ins = inboundSlice as any;

            return {
                id: offer.id,
                outbound: {
                    airline: out.segments[0].marketing_carrier.iata_code,
                    airlineLogo: out.segments[0].marketing_carrier.logo_symbol_url || '',
                    departureTime: format(new Date(out.segments[0].departing_at), 'HH:mm'),
                    arrivalTime: format(new Date(out.segments[out.segments.length - 1].arriving_at), 'HH:mm'),
                    departureAirport: out.origin.iata_code,
                    arrivalAirport: out.destination.iata_code,
                    duration: formatDuration(out.duration),
                    stops: out.segments.length - 1,
                },
                inbound: ins ? {
                    airline: ins.segments[0].marketing_carrier.iata_code,
                    airlineLogo: ins.segments[0].marketing_carrier.logo_symbol_url || '',
                    departureTime: format(new Date(ins.segments[0].departing_at), 'HH:mm'),
                    arrivalTime: format(new Date(ins.segments[ins.segments.length - 1].arriving_at), 'HH:mm'),
                    departureAirport: ins.origin.iata_code,
                    arrivalAirport: ins.destination.iata_code,
                    duration: formatDuration(ins.duration),
                    stops: ins.segments.length - 1,
                } : undefined,
                price: parseFloat(totalWithMarkup.toFixed(2)), // Rounded to 2 decimals
                currency: offer.total_currency,
                deepLink: `https://book.duffel.com/offers/${offer.id}`,
            };
        });
    } catch (error) {
        console.error('Duffel API Error:', error);
        throw error;
    }
}
