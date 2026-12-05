import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const patientName = String(body.patient_name || "").trim();
    const patientEmail = String(body.patient_email || "").trim();
    const patientCountry = String(body.patient_country || "").trim();
    const treatmentSlug = String(body.treatment_slug || "").trim();

    if (!patientName || !patientEmail || !patientCountry || !treatmentSlug) {
      return NextResponse.json(
        { success: false, error: "Name, email, country, and treatment are required." },
        { status: 400 }
      );
    }

    const filePath = path.join(process.cwd(), "data", "medical_inquiries.json");
    let existing: unknown[] = [];
    if (fs.existsSync(filePath)) {
      try {
        existing = JSON.parse(fs.readFileSync(filePath, "utf8")) || [];
      } catch {
        existing = [];
      }
    }

    const inquiry = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      hospital_id: body.hospital_id || "general-pool",
      patient_name: patientName,
      patient_email: patientEmail,
      patient_whatsapp: String(body.patient_whatsapp || ""),
      patient_country: patientCountry,
      age: body.age ? Number(body.age) : null,
      gender: String(body.gender || "other"),
      treatment_slug: treatmentSlug,
      budget_range: String(body.budget_range || ""),
      travel_date: String(body.travel_date || ""),
      urgency: String(body.urgency || "flexible"),
      preferred_language: String(body.preferred_language || "English"),
      medical_history: String(body.medical_history || ""),
      status: "new",
      created_at: new Date().toISOString(),
    };

    existing.push(inquiry);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      inquiryId: inquiry.id,
      message: "Inquiry submitted! A verified medical coordinator will reach out within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to process inquiry." },
      { status: 500 }
    );
  }
}
