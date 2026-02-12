import { Duffel } from '@duffel/api';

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

            const mapSlice = (slice: any) => {
                const firstSegment = slice.segments[0];
                const lastSegment = slice.segments[slice.segments.length - 1];

                return {
                    airline: firstSegment.operating_carrier.iata_code,
                    airlineLogo: firstSegment.operating_carrier.logo_symbol_url || `/images/airlines/${firstSegment.operating_carrier.iata_code.toLowerCase()}.png`,
                    departureTime: firstSegment.departing_at.split('T')[1].substring(0, 5),
                    arrivalTime: lastSegment.arriving_at.split('T')[1].substring(0, 5),
                    departureAirport: firstSegment.origin.iata_code,
                    arrivalAirport: lastSegment.destination.iata_code,
                    duration: formatDuration(slice.duration),
                    stops: slice.segments.length - 1,
                };
            };

            return {
                id: offer.id,
                outbound: mapSlice(outboundSlice),
                inbound: inboundSlice ? mapSlice(inboundSlice) : undefined,
                price: parseFloat(offer.total_amount),
                currency: offer.total_currency,
                deepLink: `/flights/booking?offerId=${offer.id}`, // Internal booking flow
            };
        });
    } catch (error) {
        console.error('Duffel API Error:', error);
        throw error;
    }
}
