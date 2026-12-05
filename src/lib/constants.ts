import type { CurrencyCode, CurrencyInfo, GlobalDestination, RouteDeal } from "./types";

export const SITE_NAME = "Bhuraro";
export const SITE_TAGLINE = "Your World. Without Boundaries.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bhuraro.com";
export const TRAVELPAYOUTS_MARKER = process.env.TRAVELPAYOUTS_MARKER || "703191";
export const TRAVELPAYOUTS_TRS = "497808";
export const SUPPORT_EMAIL = "support@bhuraro.com";
export const SUPPORT_PHONE = "+91 95218 52198";

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$", label: "US Dollar", rateFromUsd: 1, flag: "🇺🇸" },
  EUR: { code: "EUR", symbol: "€", label: "Euro", rateFromUsd: 0.92, flag: "🇪🇺" },
  GBP: { code: "GBP", symbol: "£", label: "British Pound", rateFromUsd: 0.79, flag: "🇬🇧" },
  INR: { code: "INR", symbol: "₹", label: "Indian Rupee", rateFromUsd: 84.5, flag: "🇮🇳" },
  AUD: { code: "AUD", symbol: "A$", label: "Australian Dollar", rateFromUsd: 1.54, flag: "🇦🇺" },
  NZD: { code: "NZD", symbol: "NZ$", label: "New Zealand Dollar", rateFromUsd: 1.69, flag: "🇳🇿" },
  AED: { code: "AED", symbol: "AED ", label: "UAE Dirham", rateFromUsd: 3.67, flag: "🇦🇪" },
  SGD: { code: "SGD", symbol: "S$", label: "Singapore Dollar", rateFromUsd: 1.34, flag: "🇸🇬" },
};

export const LANGUAGES = [
  { code: "en", label: "English (Global)", flag: "🌐" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "ar", label: "العربية", flag: "🇦🇪" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
];

export const POPULAR_GLOBAL_ROUTES: RouteDeal[] = [
  {
    id: "jfk-lhr",
    fromCity: "New York",
    fromCode: "JFK",
    toCity: "London",
    toCode: "LHR",
    duration: "7h 05m",
    distance: "5,540 km",
    tag: "Transatlantic Flagship",
    fromCoords: [285, 178],
    toCoords: [488, 138],
  },
  {
    id: "dxb-jfk",
    fromCity: "Dubai",
    fromCode: "DXB",
    toCity: "New York",
    toCode: "JFK",
    duration: "14h 15m",
    distance: "11,020 km",
    tag: "Non-Stop Long Haul",
    fromCoords: [635, 222],
    toCoords: [285, 178],
  },
  {
    id: "sin-hnd",
    fromCity: "Singapore",
    fromCode: "SIN",
    toCity: "Tokyo",
    toCode: "HND",
    duration: "6h 50m",
    distance: "5,310 km",
    tag: "Asia-Pacific Express",
    fromCoords: [778, 305],
    toCoords: [870, 190],
  },
  {
    id: "bom-cdg",
    fromCity: "Mumbai",
    fromCode: "BOM",
    toCity: "Paris",
    toCode: "CDG",
    duration: "9h 25m",
    distance: "7,010 km",
    tag: "Eurasian Corridor",
    fromCoords: [685, 245],
    toCoords: [498, 150],
  },
  {
    id: "lhr-syd",
    fromCity: "London",
    fromCode: "LHR",
    toCity: "Sydney",
    toCode: "SYD",
    duration: "21h 40m",
    distance: "17,015 km",
    tag: "Kangaroo Route",
    fromCoords: [488, 138],
    toCoords: [895, 392],
  },
];

export const GLOBAL_DESTINATIONS: GlobalDestination[] = [
  {
    slug: "bali",
    city: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    bestTime: "Apr – Oct",
    image: "/assets/images/generated/asia_temple.jpg",
    airportCode: "DPS",
    tagline: "Sacred coastal temples, emerald rice terraces, and cliffside sanctuaries.",
  },
  {
    slug: "paris",
    city: "Paris",
    country: "France",
    region: "Europe",
    bestTime: "Apr – Jun",
    image: "/assets/images/generated/europe_landmark.jpg",
    airportCode: "CDG",
    tagline: "Haussmann boulevards, Michelin dining, and timeless riverfront architecture.",
  },
  {
    slug: "tokyo",
    city: "Tokyo",
    country: "Japan",
    region: "East Asia",
    bestTime: "Mar – May",
    image: "/assets/images/affiliate/South Korea.jpg",
    airportCode: "HND",
    tagline: "Precision bullet rail, serene cedar shrines, and world-class gastronomy.",
  },
  {
    slug: "dubai",
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    bestTime: "Nov – Mar",
    image: "/assets/images/generated/luxury_hotel.jpg",
    airportCode: "DXB",
    tagline: "Architectural skyline, private desert dunes, and global aviation crossroads.",
  },
  {
    slug: "singapore",
    city: "Singapore",
    country: "Singapore",
    region: "Southeast Asia",
    bestTime: "Feb – Apr",
    image: "/assets/images/affiliate/singapore.png",
    airportCode: "SIN",
    tagline: "Botanical skylines, Marina Bay waterfronts, and vibrant culinary heritage.",
  },
  {
    slug: "new-york",
    city: "New York",
    country: "United States",
    region: "North America",
    bestTime: "Sep – Nov",
    image: "/assets/images/affiliate/USA.jpg",
    airportCode: "JFK",
    tagline: "Iconic Manhattan avenues, cultural landmarks, and nonstop transatlantic access.",
  },
];

export const PARTNER_BRANDS = [
  { name: "Aviasales", category: "Flights", color: "#FF6C00" },
  { name: "Booking.com", category: "Hotels", color: "#003580" },
  { name: "Klook", category: "Tours & Rail", color: "#FF5722" },
  { name: "TourRadar", category: "Multi-Day Tours", color: "#E8490F" },
  { name: "Kiwitaxi", category: "Airport Transfers", color: "#22C55E" },
  { name: "GetTransfer", category: "Chauffeur & Cars", color: "#06B6D4" },
  { name: "EconomyBookings", category: "Car Rentals", color: "#F59E0B" },
  { name: "Compensair", category: "Flight Claims", color: "#3B82F6" },
];

export const PARTNER_TYPES: Record<
  string,
  { label: string; icon: string; color: string; group: "Medical" | "Travel" | "Services" }
> = {
  HOSP: { label: "Hospital", icon: "🏥", color: "#10B981", group: "Medical" },
  CLIN: { label: "Clinic", icon: "🏨", color: "#0EA5E9", group: "Medical" },
  FLGT: { label: "Flights", icon: "✈️", color: "#F59E0B", group: "Travel" },
  CARS: { label: "Car & Bike Rentals", icon: "🚗", color: "#EF4444", group: "Travel" },
  TOUR: { label: "Tours & Activities", icon: "🗺️", color: "#8B5CF6", group: "Travel" },
  HTLS: { label: "Hotels & Accommodation", icon: "🏠", color: "#EC4899", group: "Travel" },
  TRNS: { label: "Transfers & Airport", icon: "🚐", color: "#06B6D4", group: "Travel" },
  INSR: { label: "Insurance", icon: "🛡️", color: "#F97316", group: "Services" },
  CRUS: { label: "Cruises", icon: "🚢", color: "#0284C7", group: "Travel" },
  RAIL: { label: "Trains & Buses", icon: "🚆", color: "#15803D", group: "Travel" },
  TELE: { label: "SIM-cards & eSIM", icon: "📱", color: "#7C3AED", group: "Services" },
  OTHR: { label: "Other Services", icon: "📦", color: "#64748B", group: "Services" },
};

export const GLOBAL_FAQS = [
  {
    q: "How does Bhuraro find cheap flights and travel deals worldwide?",
    a: "Bhuraro acts as an independent global metasearch and routing engine. We query live fare feeds and compare hundreds of airlines, hotels, car hire fleets, and tour operators simultaneously—then route you directly to the verified partner with zero hidden booking markup.",
  },
  {
    q: "Do I book tickets directly on Bhuraro or through a partner?",
    a: "Bhuraro never adds middleman fees. When you select a flight, hotel, transfer, or tour, you can preview the live partner checkout inside our seamless Partner Router or continue directly on the official partner website (such as Aviasales, Booking.com, Klook, TourRadar, or Kiwitaxi) to complete your reservation safely.",
  },
  {
    q: "Which currencies and regions does Bhuraro support?",
    a: "Bhuraro is built for travellers everywhere. Switch instantly between USD, EUR, GBP, INR, AUD, NZD, AED, and SGD from the top bar, and search routes across over 9,000 global airports.",
  },
  {
    q: "How does Bhuraro Medical Tourism work?",
    a: "International patients can compare accredited hospitals for dental care, hair transplants, IVF, cosmetic surgery, and orthopedics—saving 60–80% while bundling flights, hotel recovery stays, and airport transfers in one place.",
  },
];

export const TRAVELPAYOUTS_WIDGETS = {
  aviasalesSearch: `https://tpwdgt.com/content?currency=usd&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&show_hotels=true&powered_by=true&locale=en&searchUrl=www.aviasales.com%2Fsearch&primary_override=%230B3C5D&color_button=%230B3C5D&color_icons=%2300A8E8&dark=%231E293B&light=%23FFFFFF&secondary=%23FFFFFF&special=%23CBD5E1&color_focused=%2300A8E8&border_radius=8&plain=false&promo_id=7879&campaign_id=100`,
  flightMap: `https://tpwdgt.com/content?trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&lang=en&powered_by=true&campaign_id=120&promo_id=8679`,
  popularFlightRoutes: `https://tpwdgt.com/content?currency=USD&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&language=en&theme=1&powered_by=true&campaign_id=1&promo_id=1486`,
  lowPriceCalendar: `https://tpwdgt.com/content?currency=USD&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&from=&to=&country=&powered_by=true&height=&wtype=true&transfers_limit=10&campaign_id=1&promo_id=2949`,
  hotelsMap: `https://tpwdgt.com/content?trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&border_radius=8&plain=true&powered_by=true&promo_id=3408&campaign_id=86`,
  hotelsSelection: `https://tpwdgt.com/content?currency=USD&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&powered_by=true&show_logo=true&limit=10&promo_id=2948&campaign_id=1`,
  hotelDealsFinder: `https://tpwdgt.com/content?currency=USD&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&city_id=2&category=4&amount=3&powered_by=true&campaign_id=137&promo_id=4497`,
  kiwitaxiTransfer: `https://tpwdgt.com/content?currency=USD&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&powered_by=true&transfer_options_limit=10&transfer_options=MCR&disable_currency_selector=true&hide_form_extras=true&hide_external_links=true&campaign_id=1&promo_id=3879`,
  economyBookings: `https://tpwdgt.com/content?trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&powered_by=true&country=153&lang=en&width=100&background=light&logo=true&header=true&gearbox=false&cars=false&border=true&footer=true&campaign_id=87&promo_id=4322`,
  economyBookingsCity: `https://tpwdgt.com/content?trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&locale=en&country=153&city=68511&powered_by=true&campaign_id=87&promo_id=2466`,
  compensair: `https://tpwdgt.com/content?currency=usd&trs=${TRAVELPAYOUTS_TRS}&shmarker=${TRAVELPAYOUTS_MARKER}&powered_by=true&locale=en&campaign_id=111&promo_id=4484`,
};
