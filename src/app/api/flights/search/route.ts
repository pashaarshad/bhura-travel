import { NextRequest, NextResponse } from "next/server";
import { TRAVELPAYOUTS_MARKER } from "@/lib/constants";
import type { BookingOption, FlightResult } from "@/lib/types";

const GLOBAL_AIRLINES = [
  { code: "EK", name: "Emirates", color: "#D71921" },
  { code: "QR", name: "Qatar Airways", color: "#5C0632" },
  { code: "SQ", name: "Singapore Airlines", color: "#F59E0B" },
  { code: "BA", name: "British Airways", color: "#075AAA" },
  { code: "AF", name: "Air France", color: "#002157" },
  { code: "LH", name: "Lufthansa", color: "#05164D" },
  { code: "DL", name: "Delta Air Lines", color: "#003A70" },
  { code: "UA", name: "United Airlines", color: "#005DAA" },
  { code: "NH", name: "ANA All Nippon", color: "#13438F" },
  { code: "AI", name: "Air India", color: "#DA2128" },
  { code: "6E", name: "IndiGo", color: "#0C2D83" },
];

const HUB_STOPS = ["DXB", "DOH", "LHR", "FRA", "SIN", "IST", "AMS"];

function extractCode(raw: string | null, fallback: string): string {
  if (!raw) return fallback;
  const clean = raw.trim().toUpperCase();
  const paren = clean.match(/\(([A-Z]{3})\)/);
  if (paren) return paren[1];
  if (/^[A-Z]{3}$/.test(clean)) return clean;
  return clean.slice(0, 3) || fallback;
}

function fmtAviasalesDate(dateStr?: string | null): string {
  if (!dateStr) return "";
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "";
  return `${m[3]}${m[2]}`;
}

function buildBookingOptions(
  origin: string,
  destination: string,
  departDate: string,
  returnDate: string | null,
  passengers: number
): BookingOption[] {
  const marker = TRAVELPAYOUTS_MARKER;
  const searchPath = `${origin}${fmtAviasalesDate(departDate)}${destination}${fmtAviasalesDate(returnDate)}${passengers}`;

  return [
    {
      platform: "Aviasales",
      logo: "✈️",
      color: "#FF6C00",
      link: `https://www.aviasales.com/search/${searchPath}?marker=${marker}`,
      badge: "Lowest Fare",
    },
    {
      platform: "Klook Flights & Rail",
      logo: "🟠",
      color: "#FF5722",
      link: `https://klook.tpm.li/87gS6fKW?marker=${marker}`,
      badge: "Instant Confirm",
    },
  ];
}

// Deterministic pseudo-random helper so results feel stable for a query
function seededVal(seed: number, mod: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return Math.floor((x - Math.floor(x)) * mod);
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const origin = extractCode(sp.get("origin"), "JFK");
  const destination = extractCode(sp.get("destination"), "LHR");
  const departDate = sp.get("depart") || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const returnDate = sp.get("return") || null;
  const passengers = Math.max(1, parseInt(sp.get("passengers") || "1", 10) || 1);
  const cabinClass = sp.get("cabin") || "Economy";
  const tripType = sp.get("tripType") || (returnDate ? "roundtrip" : "oneway");

  const bookingOptions = buildBookingOptions(origin, destination, departDate, returnDate, passengers);

  // Attempt live Travelpayouts cheap-prices fetch
  const tpToken = process.env.TRAVELPAYOUTS_TOKEN || "335487ef5bf854003b3ebd7a807186f5";
  const realPrices: Array<{
    airline?: string;
    departure_at?: string;
    price?: number;
    duration_to?: number;
    stops?: number;
  }> = [];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const apiUrl = `https://api.travelpayouts.com/v1/prices/cheap?origin=${origin}&destination=${destination}&depart_date=${departDate}&currency=USD&token=${tpToken}`;
    const res = await fetch(apiUrl, { signal: controller.signal, next: { revalidate: 300 } });
    clearTimeout(timer);
    if (res.ok) {
      const json = await res.json();
      const destMap = json?.data?.[destination];
      if (json?.success && destMap && typeof destMap === "object") {
        for (const item of Object.values(destMap)) {
          realPrices.push(item as (typeof realPrices)[number]);
        }
      }
    }
  } catch {
    // Graceful fallback when API times out or returns no cached route
  }

  const routeSeed =
    origin.charCodeAt(0) * 31 + destination.charCodeAt(0) * 17 + departDate.charCodeAt(departDate.length - 1);

  const cabinMultiplier =
    cabinClass === "First" ? 3.2 : cabinClass === "Business" ? 2.2 : cabinClass === "Premium Economy" ? 1.45 : 1;

  const flights: FlightResult[] = [];
  for (let i = 0; i < 16; i++) {
    const anchor = i < realPrices.length ? realPrices[i] : null;
    const isLiveAPI = Boolean(anchor);

    const airMatch = anchor?.airline
      ? GLOBAL_AIRLINES.find((a) => a.code === anchor.airline)
      : undefined;
    const airline =
      airMatch ||
      (anchor?.airline
        ? { code: anchor.airline, name: anchor.airline, color: "#0b3c5d" }
        : GLOBAL_AIRLINES[(routeSeed + i * 3) % GLOBAL_AIRLINES.length]);

    let depHour = 6 + ((routeSeed + i * 2) % 16);
    let depMin = (i % 2) * 30;
    if (anchor?.departure_at) {
      const dt = new Date(anchor.departure_at);
      if (!Number.isNaN(dt.getTime())) {
        depHour = dt.getUTCHours();
        depMin = dt.getUTCMinutes();
      }
    }

    const stops = anchor?.stops ?? (i % 3 === 0 ? 0 : 1);
    const totalMins =
      anchor?.duration_to && anchor.duration_to < 1600
        ? anchor.duration_to
        : 240 + stops * 135 + seededVal(routeSeed + i, 280);
    const durH = Math.floor(totalMins / 60);
    const durM = totalMins % 60;

    const arrTotalMins = depHour * 60 + depMin + totalMins;
    const arrHour = Math.floor(arrTotalMins / 60) % 24;
    const arrMin = arrTotalMins % 60;

    const anchorPrice = anchor?.price || realPrices[0]?.price;
    const baseUsd = anchorPrice
      ? Math.round(anchorPrice + i * 18)
      : 280 + stops * -45 + seededVal(routeSeed + i * 7, 360) + i * 22;

    const finalPriceUsd = Math.max(95, Math.round(baseUsd * cabinMultiplier * passengers));
    const stopHub = HUB_STOPS[(routeSeed + i) % HUB_STOPS.length];

    const outbound = {
      airline: airline.code,
      airlineName: airline.name,
      airlineColor: airline.color,
      airlineLogo: `https://images.kiwi.com/airlines/64/${airline.code}.png`,
      flightNumber: `${airline.code}${100 + ((routeSeed + i * 47) % 880)}`,
      departureTime: `${String(depHour).padStart(2, "0")}:${String(depMin).padStart(2, "0")}`,
      arrivalTime: `${String(arrHour).padStart(2, "0")}:${String(arrMin).padStart(2, "0")}`,
      departureAirport: origin,
      arrivalAirport: destination,
      duration: `${durH}h ${durM}m`,
      stops,
      stopCities: stops > 0 ? [stopHub === origin || stopHub === destination ? "IST" : stopHub] : [],
      isLiveAPI,
    };

    const inbound =
      tripType === "roundtrip" && returnDate
        ? {
            ...outbound,
            flightNumber: `${airline.code}${200 + ((routeSeed + i * 31) % 790)}`,
            departureAirport: destination,
            arrivalAirport: origin,
            departureTime: `${String((depHour + 5) % 24).padStart(2, "0")}:${String(depMin).padStart(2, "0")}`,
            arrivalTime: `${String((arrHour + 5) % 24).padStart(2, "0")}:${String(arrMin).padStart(2, "0")}`,
          }
        : null;

    flights.push({
      id: `${airline.code}-${i}-${origin}-${destination}`,
      outbound,
      inbound,
      priceUsd: finalPriceUsd,
      cabinClass,
      baggage: cabinClass === "Economy" ? "23kg Checked + Cabin" : "2x 32kg Priority",
      freeCancellation: i % 2 === 0,
      deepLink: bookingOptions[0].link,
      bookingOptions,
    });
  }

  return NextResponse.json({
    meta: {
      origin,
      destination,
      departDate,
      returnDate,
      passengers,
      cabinClass,
      tripType,
      livePricesFound: realPrices.length,
    },
    flights,
    bookingOptions,
  });
}
