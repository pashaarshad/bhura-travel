// Hotel Types - Matching TBO API structure

export interface Hotel {
    id: string;
    name: string;
    description: string;
    address: {
        line1: string;
        line2?: string;
        city: string;
        state?: string;
        country: string;
        countryCode: string;
        postalCode: string;
        latitude: number;
        longitude: number;
    };
    starRating: number;
    guestRating: number;
    reviewCount: number;
    images: HotelImage[];
    amenities: string[];
    policies: {
        checkIn: string;
        checkOut: string;
        cancellation: string;
    };
    rooms: HotelRoom[];
    lowestPrice: {
        amount: number;
        currency: string;
        displayPrice: string;
        perNight: boolean;
    };
}

export interface HotelImage {
    url: string;
    caption?: string;
    isPrimary: boolean;
}

export interface HotelRoom {
    roomId: string;
    roomType: string;
    roomName: string;
    description: string;
    maxOccupancy: number;
    bedType: string;
    amenities: string[];
    images: { url: string; caption?: string }[];
    price: {
        amount: number;
        currency: string;
        displayPrice: string;
        perNight: boolean;
        totalPrice: number;
        includesTaxes: boolean;
    };
    refundable: boolean;
    cancellationPolicy: string;
    mealPlan: 'room_only' | 'breakfast' | 'half_board' | 'full_board' | 'all_inclusive';
    availability: number;
}

export interface HotelSearchRequest {
    destination: string;
    destinationType: 'city' | 'hotel' | 'landmark';
    checkInDate: string;
    checkOutDate: string;
    rooms: {
        adults: number;
        children: number;
        childrenAges: number[];
    }[];
}

export interface HotelSearchResponse {
    success: boolean;
    searchId: string;
    hotels: Hotel[];
    filters: HotelFilters;
    searchParams: HotelSearchRequest;
}

export interface HotelFilters {
    starRatings: { value: number; count: number }[];
    amenities: { name: string; count: number }[];
    priceRange: { min: number; max: number };
    guestRatingRanges: { min: number; max: number; label: string; count: number }[];
    mealPlans: { value: string; label: string; count: number }[];
}

export interface SelectedHotelFilters {
    starRatings: number[];
    amenities: string[];
    priceRange: { min: number; max: number } | null;
    guestRating: number | null;
    mealPlans: string[];
    sortBy: 'price' | 'rating' | 'stars' | 'distance';
    sortOrder: 'asc' | 'desc';
}
