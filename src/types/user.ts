// User Types

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
    preferences: UserPreferences;
    savedTravelers: SavedTraveler[];
    createdAt: string;
    updatedAt: string;
}

export interface UserPreferences {
    currency: string;
    language: string;
    country: string;
    notifications: {
        email: boolean;
        priceAlerts: boolean;
        promotions: boolean;
    };
    defaultCabinClass: 'economy' | 'premium_economy' | 'business' | 'first';
}

export interface SavedTraveler {
    id: string;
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
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    token: string | null;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
}

export interface AuthResponse {
    success: boolean;
    user: User;
    token: string;
    message: string;
}
