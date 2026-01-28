// Booking Types

import { Flight, CabinClass } from './flight';
import { Hotel, HotelRoom } from './hotel';
import { Car } from './car';

export type BookingType = 'flight' | 'hotel' | 'car';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'refunded';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Passenger {
    id: string;
    type: 'adult' | 'child' | 'infant';
    title: 'Mr' | 'Mrs' | 'Ms' | 'Miss' | 'Master';
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: 'male' | 'female';
    nationality: string;
    passport?: {
        number: string;
        expiryDate: string;
        issuingCountry: string;
    };
    email?: string;
    phone?: string;
    frequentFlyer?: {
        airline: string;
        number: string;
    };
}

export interface ContactDetails {
    email: string;
    phone: string;
    countryCode: string;
}

export interface FlightBooking {
    type: 'flight';
    flight: Flight;
    passengers: Passenger[];
    contactDetails: ContactDetails;
    cabinClass: CabinClass;
    addOns?: {
        insurance: boolean;
        seatSelection: boolean;
        meals: boolean;
        extraBaggage: boolean;
    };
}

export interface HotelBooking {
    type: 'hotel';
    hotel: Hotel;
    room: HotelRoom;
    guests: {
        adults: number;
        children: number;
        names: { firstName: string; lastName: string }[];
    };
    specialRequests?: string;
    contactDetails: ContactDetails;
}

export interface CarBooking {
    type: 'car';
    car: Car;
    driver: {
        firstName: string;
        lastName: string;
        dateOfBirth: string;
        licenseNumber: string;
        licenseCountry: string;
    };
    additionalDrivers?: {
        firstName: string;
        lastName: string;
        dateOfBirth: string;
    }[];
    addOns?: {
        gps: boolean;
        childSeat: boolean;
        additionalInsurance: boolean;
    };
    contactDetails: ContactDetails;
}

export type BookingDetails = FlightBooking | HotelBooking | CarBooking;

export interface Booking {
    id: string;
    bookingReference: string;
    type: BookingType;
    status: BookingStatus;
    details: BookingDetails;
    pricing: {
        subtotal: number;
        taxes: number;
        fees: number;
        discount: number;
        total: number;
        currency: string;
        displayTotal: string;
    };
    payment: {
        status: PaymentStatus;
        method: 'paypal' | 'card';
        transactionId?: string;
        paidAt?: string;
    };
    createdAt: string;
    updatedAt: string;
    userId?: string;
}

export interface BookingConfirmation {
    success: boolean;
    booking: Booking;
    ticketUrl?: string;
    message: string;
}
