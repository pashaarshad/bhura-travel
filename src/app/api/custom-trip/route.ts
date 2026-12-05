import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const CUSTOM_TRIPS_FILE = path.join(process.cwd(), "data", "custom_trips.json");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const fullName = String(body.full_name || "").trim();
    const email = String(body.email || "").trim();
    const whatsapp = String(body.whatsapp || "").trim();
    const country = String(body.country || "").trim();

    if (!fullName || !email || !country) {
      return NextResponse.json(
        { success: false, error: "Full name, email, and country are required." },
        { status: 400 }
      );
    }

    let existing: unknown[] = [];
    if (fs.existsSync(CUSTOM_TRIPS_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(CUSTOM_TRIPS_FILE, "utf8").replace(/^\uFEFF/, "")) || [];
      } catch {
        existing = [];
      }
    }

    const requestRecord = {
      id: `NZ-${Date.now().toString().slice(-6)}`,
      package_interest: String(body.package_interest || "Custom New Zealand Trip"),
      full_name: fullName,
      email,
      whatsapp,
      country,
      travel_dates: String(body.travel_dates || "Flexible"),
      flexible_dates: Boolean(body.flexible_dates),
      adults: Number(body.adults || 2),
      children: Number(body.children || 0),
      children_ages: String(body.children_ages || ""),
      tour_style: String(body.tour_style || "Private"),
      hotel_level: String(body.hotel_level || "Mid-range"),
      interests: Array.isArray(body.interests) ? body.interests : [],
      dietary_needs: String(body.dietary_needs || "None specified"),
      notes: String(body.notes || ""),
      created_at: new Date().toISOString(),
    };

    existing.push(requestRecord);
    fs.writeFileSync(CUSTOM_TRIPS_FILE, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      quoteId: requestRecord.id,
      message: "Thank you! Your New Zealand trip request has been received. We reply within 24 hours with a personalized plan and price.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to submit trip request. Please try again." },
      { status: 500 }
    );
  }
}
