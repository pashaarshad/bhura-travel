// Car Rental Types - Matching TBO API structure

export interface Car {
    id: string;
    vendor: {
        code: string;
        name: string;
        logo: string;
    };
    vehicle: {
        category: CarCategory;
        type: string;
        name: string;
        makeModel: string;
        transmission: 'automatic' | 'manual';
        fuelType: 'petrol' | 'diesel' | 'hybrid' | 'electric';
        doors: number;
        seats: number;
        luggage: {
            large: number;
            small: number;
        };
        airConditioning: boolean;
    };
    image: string;
    pickupLocation: CarLocation;
    dropoffLocation: CarLocation;
    price: {
        amount: number;
        currency: string;
        displayPrice: string;
        perDay: number;
        totalDays: number;
        includesInsurance: boolean;
        includesTaxes: boolean;
    };
    features: string[];
    policies: {
        mileage: 'unlimited' | 'limited';
        mileageLimit?: number;
        fuelPolicy: 'full_to_full' | 'same_to_same' | 'prepaid';
        insuranceIncluded: boolean;
        youngDriverFee: boolean;
        additionalDriverFee: number;
    };
    availability: number;
}

export type CarCategory =
    | 'economy'
    | 'compact'
    | 'midsize'
    | 'standard'
    | 'fullsize'
    | 'premium'
    | 'luxury'
    | 'suv'
    | 'van'
    | 'convertible';

export interface CarLocation {
    code: string;
    name: string;
    address: string;
    city: string;
    country: string;
    type: 'airport' | 'city' | 'train_station';
    latitude: number;
    longitude: number;
    openingHours: {
        open: string;
        close: string;
    };
}

export interface CarSearchRequest {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    pickupTime: string;
    dropoffDate: string;
    dropoffTime: string;
    driverAge: number;
}

export interface CarSearchResponse {
    success: boolean;
    searchId: string;
    cars: Car[];
    filters: CarFilters;
    searchParams: CarSearchRequest;
}

export interface CarFilters {
    vendors: { code: string; name: string; count: number }[];
    categories: { value: CarCategory; label: string; count: number }[];
    transmissions: { value: string; label: string; count: number }[];
    fuelTypes: { value: string; label: string; count: number }[];
    priceRange: { min: number; max: number };
    features: { name: string; count: number }[];
}

export interface SelectedCarFilters {
    vendors: string[];
    categories: CarCategory[];
    transmissions: string[];
    fuelTypes: string[];
    priceRange: { min: number; max: number } | null;
    features: string[];
    sortBy: 'price' | 'rating' | 'category';
    sortOrder: 'asc' | 'desc';
}
