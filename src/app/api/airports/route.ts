import { NextRequest, NextResponse } from "next/server";
import { getAllAirports } from "@/lib/data";

const TOP_HUBS = [
  "JFK", "LHR", "DXB", "SIN", "HND", "CDG", "SYD", "LAX", "FRA", "AMS",
  "DEL", "BOM", "IST", "BKK", "ICN", "YYZ", "DOH", "MAD", "FCO", "DPS",
];

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const airports = getAllAirports();

  if (!q) {
    const hubs = airports.filter((a) => TOP_HUBS.includes(a.code)).slice(0, 12);
    return NextResponse.json({ airports: hubs });
  }

  const exactCodeMatches = [];
  const startsWithMatches = [];
  const containsMatches = [];

  for (const a of airports) {
    if (!a.code) continue;
    const code = a.code.toLowerCase();
    const city = (a.city || "").toLowerCase();
    const name = (a.name || "").toLowerCase();
    const country = (a.country || "").toLowerCase();

    if (code === q) {
      exactCodeMatches.push(a);
    } else if (code.startsWith(q) || city.startsWith(q)) {
      startsWithMatches.push(a);
    } else if (city.includes(q) || name.includes(q) || country.includes(q)) {
      containsMatches.push(a);
    }

    if (exactCodeMatches.length + startsWithMatches.length >= 20) break;
  }

  const results = [...exactCodeMatches, ...startsWithMatches, ...containsMatches]
    .sort((a, b) => {
      const aHub = TOP_HUBS.includes(a.code) ? 0 : 1;
      const bHub = TOP_HUBS.includes(b.code) ? 0 : 1;
      return aHub - bHub;
    })
    .slice(0, 12);

  return NextResponse.json({ airports: results });
}
