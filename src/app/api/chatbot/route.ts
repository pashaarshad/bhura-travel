import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = String(body?.message || "").trim();
    if (!message) {
      return NextResponse.json({ error: "Message is empty" }, { status: 400 });
    }

    const lower = message.toLowerCase();

    if (/\b(hi|hello|hey|greetings)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Hello! I'm your Bhuraro Global Concierge. Tell me where you want to fly, stay, or explore—and I'll route you straight to the best verified partner deals.",
        links: [
          { label: "Flight Search", href: "/flights?origin=JFK&destination=LHR" },
          { label: "Explore Services", href: "/services" },
        ],
      });
    }

    if (/\b(flight|flights|ticket|fly|airline|plane)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "We compare 500+ global airlines and route you directly to lowest-fare partners with zero markup. Try our live flight search or global low-price map!",
        links: [
          { label: "Search Flights", href: "/flights?origin=JFK&destination=LHR" },
          { label: "Flight Map & Calendar", href: "/services" },
        ],
      });
    }

    if (/\b(hotel|hotels|stay|resort|room|accommodation)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Looking for luxury resorts or boutique city stays worldwide? Compare properties across Booking.com and Travelpayouts Hotel Maps.",
        links: [{ label: "Compare Hotels", href: "/hotels" }],
      });
    }

    if (/\b(car|cars|taxi|transfer|airport pickup|chauffeur|drive)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Pre-book fixed-price airport transfers with Kiwitaxi & GetTransfer, or compare car rentals via EconomyBookings & Klook.",
        links: [{ label: "Cars & Transfers", href: "/cars" }],
      });
    }

    if (/\b(new zealand|nz|auckland|queenstown|rotorua|milford|south island|north island)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Explore our Private & Small Group New Zealand Tours—complete with hotels and daily door-to-door pickup across the North & South Islands!",
        links: [
          { label: "New Zealand Tours", href: "/nz-tours" },
          { label: "Request Custom NZ Quote", href: "/custom-trip" },
        ],
      });
    }

    if (/\b(tour|tours|activity|safari|cruise|package|holiday)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Explore multi-day adventures with TourRadar, curated city passes with Klook, or bundled flight + hotel holiday packages.",
        links: [
          { label: "Browse Tours", href: "/tours" },
          { label: "Holiday Packages", href: "/packages" },
        ],
      });
    }

    if (/\b(medical|dental|hair|ivf|hospital|surgery|doctor|clinic|visa)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Bhuraro Medical Tourism connects global patients with JCI & NABH accredited hospitals—saving 60–80% while bundling flights, stays, and airport pickups.",
        links: [
          { label: "Medical Tourism Hub", href: "/medical-tourism" },
          { label: "Verified Hospitals", href: "/medical-tourism/hospitals" },
        ],
      });
    }

    if (/\b(insurance|delay|compensation|claim|refund|safe)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Protect your journey with global travel insurance or check if your delayed flight qualifies for up to €600 compensation via Compensair.",
        links: [
          { label: "Travel Insurance", href: "/insurance" },
          { label: "Claim Flight Delay", href: "/services" },
        ],
      });
    }

    if (/\b(partner|affiliate|register|hospital signup|list)\b/.test(lower)) {
      return NextResponse.json({
        reply:
          "Interested in joining the Bhuraro Partner Network (BHU Partnership ID)? Register your hospital, clinic, or travel brand online.",
        links: [
          { label: "Partner Portal", href: "/partners" },
          { label: "Affiliate Program", href: "/affiliates" },
        ],
      });
    }

    return NextResponse.json({
      reply:
        "I can help route you to global flights, hotels, airport transfers, guided tours, travel insurance, or accredited medical travel. Pick a shortcut below:",
      links: [
        { label: "Flights", href: "/flights?origin=JFK&destination=LHR" },
        { label: "All Services Hub", href: "/services" },
        { label: "Help Center", href: "/help" },
      ],
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
