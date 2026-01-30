// Booking Flow Types

export interface Passenger {
    id: string;
    type: 'adult' | 'child' | 'infant';
    title: 'Mr' | 'Mrs' | 'Ms' | 'Master' | 'Miss';
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth: string;
    gender: 'male' | 'female';
    nationality: string;
    specialAssistance?: string;
    frequentFlyerNumber?: string;
    seatNumber?: string;
}

export interface Seat {
    id: string;           // e.g., "1A", "12F"
    row: number;
    column: string;       // A-F typically
    type: 'standard' | 'xl' | 'exit' | 'window' | 'aisle' | 'middle';
    price: number;
    isOccupied: boolean;
    isSelected: boolean;
    passengerId?: string; // Which passenger selected this seat
}

export interface SeatRow {
    rowNumber: number;
    isExitRow: boolean;
    seats: Seat[];
}

export interface SeatMap {
    aircraftType: string;
    configuration: string; // e.g., "3-3" or "3-4-3"
    totalRows: number;
    rows: SeatRow[];
}

export interface AddOn {
    id: string;
    name: string;
    description: string;
    price: number;
    isSelected: boolean;
    category: 'insurance' | 'meal' | 'baggage' | 'priority' | 'lounge';
    icon?: string;
}

export interface ContactDetails {
    countryCode: string;
    mobileNumber: string;
    email: string;
    alternatePhone?: string;
}

export interface GSTDetails {
    gstNumber: string;
    companyName: string;
    companyAddress: string;
}

export interface BookedFlight {
    id: string;
    flightNumber: string;
    airline: string;
    airlineLogo?: string;
    origin: {
        code: string;
        city: string;
        airport: string;
        terminal?: string;
    };
    destination: {
        code: string;
        city: string;
        airport: string;
        terminal?: string;
    };
    departureTime: string;
    arrivalTime: string;
    duration: string;
    cabinClass: 'economy' | 'premium_economy' | 'business' | 'first';
    stops: number;
    aircraft?: string;
    baseFare: number;
}

export interface PricingBreakdown {
    baseFare: number;
    taxes: number;
    convenienceFee: number;
    addOnsCost: number;
    seatsCost: number;
    discount: number;
    totalFare: number;
}

export interface BookingConfirmation {
    pnr: string;
    bookingId: string;
    status: 'confirmed' | 'pending' | 'cancelled';
    bookedAt: string;
    flight: BookedFlight;
    passengers: Passenger[];
    contactDetails: ContactDetails;
    pricing: PricingBreakdown;
    paymentMethod: string;
    paymentStatus: 'paid' | 'pending' | 'failed';
}

export type BookingStep = 'review' | 'passengers' | 'seats' | 'payment';

export interface BookingState {
    // Current booking step
    currentStep: BookingStep;

    // Selected flight details
    selectedFlight: BookedFlight | null;

    // Passengers
    passengers: Passenger[];

    // Seat selection
    seatMap: SeatMap | null;
    selectedSeats: Record<string, string>; // passengerId -> seatId

    // Add-ons
    addOns: AddOn[];

    // Contact details
    contactDetails: ContactDetails;

    // GST (optional)
    gstDetails: GSTDetails | null;
    hasGST: boolean;

    // Pricing
    pricing: PricingBreakdown;

    // Terms acceptance
    acceptedTerms: boolean;
    acceptedWhatsApp: boolean;

    // Promo code
    promoCode: string;
    promoDiscount: number;

    // Booking result
    bookingConfirmation: BookingConfirmation | null;

    // UI states
    isLoading: boolean;
    error: string | null;
}
