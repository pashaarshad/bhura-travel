// Booking Store - Manages booking flow state

import { create } from 'zustand';
import { Flight, CabinClass } from '@/types/flight';
import { Hotel, HotelRoom } from '@/types/hotel';
import { Car } from '@/types/car';
import { Passenger, ContactDetails, BookingType } from '@/types/booking';

type BookingStep = 'selection' | 'details' | 'review' | 'payment' | 'confirmation';

interface BookingStore {
    // Booking type and step
    bookingType: BookingType | null;
    currentStep: BookingStep;
    setBookingType: (type: BookingType) => void;
    setCurrentStep: (step: BookingStep) => void;

    // Selected items
    selectedFlight: Flight | null;
    selectedHotel: Hotel | null;
    selectedRoom: HotelRoom | null;
    selectedCar: Car | null;
    setSelectedFlight: (flight: Flight | null) => void;
    setSelectedHotel: (hotel: Hotel | null) => void;
    setSelectedRoom: (room: HotelRoom | null) => void;
    setSelectedCar: (car: Car | null) => void;

    // Passenger details
    passengers: Passenger[];
    addPassenger: (passenger: Passenger) => void;
    updatePassenger: (id: string, updates: Partial<Passenger>) => void;
    removePassenger: (id: string) => void;
    setPassengers: (passengers: Passenger[]) => void;

    // Contact details
    contactDetails: ContactDetails | null;
    setContactDetails: (details: ContactDetails) => void;

    // Add-ons
    addOns: {
        insurance: boolean;
        seatSelection: boolean;
        meals: boolean;
        extraBaggage: boolean;
    };
    setAddOn: (key: keyof BookingStore['addOns'], value: boolean) => void;

    // Cabin class (for flights)
    selectedCabinClass: CabinClass;
    setSelectedCabinClass: (cabinClass: CabinClass) => void;

    // Booking reference (after confirmation)
    bookingReference: string | null;
    setBookingReference: (ref: string) => void;

    // Reset
    resetBooking: () => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
    bookingType: null,
    currentStep: 'selection',
    setBookingType: (type) => set({ bookingType: type }),
    setCurrentStep: (step) => set({ currentStep: step }),

    selectedFlight: null,
    selectedHotel: null,
    selectedRoom: null,
    selectedCar: null,
    setSelectedFlight: (flight) => set({ selectedFlight: flight }),
    setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),
    setSelectedRoom: (room) => set({ selectedRoom: room }),
    setSelectedCar: (car) => set({ selectedCar: car }),

    passengers: [],
    addPassenger: (passenger) =>
        set((state) => ({ passengers: [...state.passengers, passenger] })),
    updatePassenger: (id, updates) =>
        set((state) => ({
            passengers: state.passengers.map((p) =>
                p.id === id ? { ...p, ...updates } : p
            ),
        })),
    removePassenger: (id) =>
        set((state) => ({
            passengers: state.passengers.filter((p) => p.id !== id),
        })),
    setPassengers: (passengers) => set({ passengers }),

    contactDetails: null,
    setContactDetails: (details) => set({ contactDetails: details }),

    addOns: {
        insurance: false,
        seatSelection: false,
        meals: false,
        extraBaggage: false,
    },
    setAddOn: (key, value) =>
        set((state) => ({
            addOns: { ...state.addOns, [key]: value },
        })),

    selectedCabinClass: 'economy',
    setSelectedCabinClass: (cabinClass) => set({ selectedCabinClass: cabinClass }),

    bookingReference: null,
    setBookingReference: (ref) => set({ bookingReference: ref }),

    resetBooking: () =>
        set({
            bookingType: null,
            currentStep: 'selection',
            selectedFlight: null,
            selectedHotel: null,
            selectedRoom: null,
            selectedCar: null,
            passengers: [],
            contactDetails: null,
            addOns: {
                insurance: false,
                seatSelection: false,
                meals: false,
                extraBaggage: false,
            },
            selectedCabinClass: 'economy',
            bookingReference: null,
        }),
}));
