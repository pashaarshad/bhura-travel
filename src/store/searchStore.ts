// Search Store - Manages flight/hotel/car search state

import { create } from 'zustand';
import { CabinClass, TripType } from '@/types/flight';

export type ServiceType = 'flights' | 'hotels' | 'cars' | 'tours' | 'packages';

interface FlightSearchState {
    origin: string;
    originName: string;
    destination: string;
    destinationName: string;
    departureDate: string;
    returnDate: string;
    passengers: {
        adults: number;
        children: number;
        infants: number;
    };
    cabinClass: CabinClass;
    tripType: TripType;
    directOnly: boolean;
}

interface HotelSearchState {
    destination: string;
    destinationName: string;
    checkInDate: string;
    checkOutDate: string;
    rooms: number;
    adults: number;
    children: number;
}

interface CarSearchState {
    pickupLocation: string;
    pickupLocationName: string;
    dropoffLocation: string;
    dropoffLocationName: string;
    pickupDate: string;
    pickupTime: string;
    dropoffDate: string;
    dropoffTime: string;
    driverAge: number;
}

interface SearchStore {
    // Active service type
    activeService: ServiceType;
    setActiveService: (service: ServiceType) => void;

    // Flight search state
    flightSearch: FlightSearchState;
    setFlightSearch: (updates: Partial<FlightSearchState>) => void;
    swapFlightLocations: () => void;

    // Hotel search state
    hotelSearch: HotelSearchState;
    setHotelSearch: (updates: Partial<HotelSearchState>) => void;

    // Car search state
    carSearch: CarSearchState;
    setCarSearch: (updates: Partial<CarSearchState>) => void;

    // Reset functions
    resetFlightSearch: () => void;
    resetHotelSearch: () => void;
    resetCarSearch: () => void;
}

const defaultFlightSearch: FlightSearchState = {
    origin: '',
    originName: '',
    destination: '',
    destinationName: '',
    departureDate: '',
    returnDate: '',
    passengers: {
        adults: 1,
        children: 0,
        infants: 0,
    },
    cabinClass: 'economy',
    tripType: 'one_way',
    directOnly: false,
};

const defaultHotelSearch: HotelSearchState = {
    destination: '',
    destinationName: '',
    checkInDate: '',
    checkOutDate: '',
    rooms: 1,
    adults: 2,
    children: 0,
};

const defaultCarSearch: CarSearchState = {
    pickupLocation: '',
    pickupLocationName: '',
    dropoffLocation: '',
    dropoffLocationName: '',
    pickupDate: '',
    pickupTime: '10:00',
    dropoffDate: '',
    dropoffTime: '10:00',
    driverAge: 30,
};

export const useSearchStore = create<SearchStore>((set) => ({
    // Active service
    activeService: 'flights',
    setActiveService: (service) => set({ activeService: service }),

    // Flight search
    flightSearch: defaultFlightSearch,
    setFlightSearch: (updates) =>
        set((state) => ({
            flightSearch: { ...state.flightSearch, ...updates },
        })),
    swapFlightLocations: () =>
        set((state) => ({
            flightSearch: {
                ...state.flightSearch,
                origin: state.flightSearch.destination,
                originName: state.flightSearch.destinationName,
                destination: state.flightSearch.origin,
                destinationName: state.flightSearch.originName,
            },
        })),

    // Hotel search
    hotelSearch: defaultHotelSearch,
    setHotelSearch: (updates) =>
        set((state) => ({
            hotelSearch: { ...state.hotelSearch, ...updates },
        })),

    // Car search
    carSearch: defaultCarSearch,
    setCarSearch: (updates) =>
        set((state) => ({
            carSearch: { ...state.carSearch, ...updates },
        })),

    // Reset
    resetFlightSearch: () => set({ flightSearch: defaultFlightSearch }),
    resetHotelSearch: () => set({ hotelSearch: defaultHotelSearch }),
    resetCarSearch: () => set({ carSearch: defaultCarSearch }),
}));
