// Flight Types - Matching TBO API structure

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode: string;
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
}

export interface FlightSegment {
  segmentId: string;
  airline: Airline;
  flightNumber: string;
  aircraft: string;
  departure: {
    airport: string;
    airportName: string;
    city: string;
    terminal?: string;
    time: string;
    date: string;
  };
  arrival: {
    airport: string;
    airportName: string;
    city: string;
    terminal?: string;
    time: string;
    date: string;
  };
  duration: number; // in minutes
  cabinClass: CabinClass;
  baggage: {
    cabin: string;
    checkin: string;
  };
}

export type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';

export type TripType = 'one_way' | 'round_trip' | 'multi_city';

export interface Flight {
  id: string;
  searchId: string;
  airline: Airline;
  segments: FlightSegment[];
  departure: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  arrival: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  duration: number; // in minutes
  stops: number;
  stopDetails?: {
    airport: string;
    city: string;
    duration: number;
  }[];
  price: {
    amount: number;
    currency: string;
    displayPrice: string;
  };
  seatsAvailable: number;
  refundable: boolean;
  fareDetails: FareDetail[];
}

export interface FareDetail {
  fareType: string;
  baseFare: number;
  taxes: number;
  total: number;
  currency: string;
}

export interface FlightSearchRequest {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  cabinClass: CabinClass;
  tripType: TripType;
  directOnly: boolean;
}

export interface FlightSearchResponse {
  success: boolean;
  searchId: string;
  flights: Flight[];
  filters: FlightFilters;
  searchParams: FlightSearchRequest;
}

export interface FlightFilters {
  airlines: { code: string; name: string; count: number }[];
  stops: { value: number; label: string; count: number }[];
  priceRange: { min: number; max: number };
  departureTimeRanges: { start: string; end: string; label: string; count: number }[];
  durationRange: { min: number; max: number };
}

export interface SelectedFlightFilters {
  airlines: string[];
  maxStops: number | null;
  priceRange: { min: number; max: number } | null;
  departureTime: string | null;
  sortBy: 'price' | 'duration' | 'departure' | 'arrival';
  sortOrder: 'asc' | 'desc';
}
