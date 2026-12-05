export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "AUD" | "NZD" | "AED" | "SGD";

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromUsd: number;
  flag: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode: string;
  state?: string;
  type?: string;
}

export interface BookingOption {
  platform: string;
  logo: string;
  color: string;
  link: string;
  badge?: string;
}

export interface FlightSegment {
  airline: string;
  airlineName: string;
  airlineColor: string;
  airlineLogo: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  departureAirport: string;
  arrivalAirport: string;
  duration: string;
  stops: number;
  stopCities: string[];
  isLiveAPI?: boolean;
}

export interface FlightResult {
  id: string;
  outbound: FlightSegment;
  inbound?: FlightSegment | null;
  priceUsd: number;
  cabinClass: string;
  baggage: string;
  freeCancellation: boolean;
  deepLink: string;
  bookingOptions: BookingOption[];
}

export interface RouteDeal {
  id: string;
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  priceUsd: number;
  tag: string;
  fromCoords: [number, number]; // SVG coordinates [x, y] on 1000x500 viewBox
  toCoords: [number, number];
}

export interface GlobalDestination {
  slug: string;
  city: string;
  country: string;
  region: string;
  priceFromUsd: number;
  bestTime: string;
  image: string;
  airportCode: string;
  tagline: string;
}

export interface AffiliateLinkItem {
  name: string;
  url: string;
  image?: string;
}

export interface Treatment {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  hero_image: string;
  cost_range_usd: string;
  savings: string;
  popular_procedures: string[];
  top_cities: string[];
  target_countries: string[];
  why_india: string;
  what_to_expect: string;
  recovery_time: string;
  accreditation_note: string;
}

export interface HospitalPartner {
  id: string;
  partnerId: string;
  partnerType: string;
  slug: string;
  name: string;
  city: string;
  country: string;
  accreditation: string;
  listingPlan: "free" | "premium" | "featured";
  treatments: string[];
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  languages: string[];
  airportDistance: string;
  startingPriceUsd: number;
  doctors: { name: string; specialty: string; experience: string }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string;
  date: string;
  author: string;
  category: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  type: "guide" | "article" | "deal";
  destination: string;
  author: string;
  read_time: string;
  excerpt: string;
  content: string;
  image: string;
  published_at: string;
  keywords: string[];
}

export interface TravelArticle {
  slug: string;
  title: string;
  category: string;
  author: string;
  read_time: string;
  excerpt: string;
  content: string[];
  image: string;
  published_at: string;
  keywords: string[];
  faqs: { q: string; a: string }[];
}

export interface UserStory {
  id: string;
  name: string;
  destination: string;
  trip_type: string;
  title: string;
  story: string;
  rating: number;
  created_at: string;
  keywords?: string[];
}

export interface PartnerRouterTarget {
  title: string;
  subtitle?: string;
  partnerName: string;
  partnerColor?: string;
  category: "Flights" | "Hotels" | "Cars & Transfers" | "Tours & Activities" | "Packages" | "Insurance" | "Medical";
  url: string;
  priceLabel?: string;
  embedSupported?: boolean;
}
