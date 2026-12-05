import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { PARTNER_TYPES } from "@/lib/constants";

const PARTNERS_FILE = path.join(process.cwd(), "data", "partners.json");

function loadPartners(): Array<Record<string, unknown>> {
  if (!fs.existsSync(PARTNERS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(PARTNERS_FILE, "utf8")) || [];
  } catch {
    return [];
  }
}

export async function GET() {
  const list = loadPartners().map(({ password: _pw, ...safe }) => safe);
  return NextResponse.json({ partners: list });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action = body.action || "register";
    const partners = loadPartners();

    if (action === "login") {
      const identifier = String(body.identifier || "").trim().toLowerCase();
      const password = String(body.password || "");
      const found = partners.find(
        (p) =>
          (String(p.email || "").toLowerCase() === identifier ||
            String(p.partnerId || "").toLowerCase() === identifier) &&
          String(p.password || "") === password
      );
      if (!found) {
        return NextResponse.json(
          { success: false, error: "Invalid Partnership ID / Email or password." },
          { status: 401 }
        );
      }
      const { password: _pw, ...safe } = found;
      return NextResponse.json({ success: true, partner: safe });
    }

    // Register
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const city = String(body.city || "").trim();
    const country = String(body.country || "Global").trim();
    const password = String(body.password || "");
    const partnerType = PARTNER_TYPES[body.partner_type] ? body.partner_type : "HOSP";

    if (!name || !email || !city || !password || !body.consent_agreed) {
      return NextResponse.json(
        { success: false, error: "Required fields and Partnership Terms acceptance are mandatory." },
        { status: 400 }
      );
    }

    const typeCount = partners.filter((p) => p.partnerType === partnerType).length + 1;
    const partnerId = `BHU-${partnerType}-${String(typeCount + 10).padStart(5, "0")}`;

    const newPartner = {
      id: `ptr-${Date.now()}`,
      partnerId,
      partnerType,
      name,
      email,
      phone: String(body.phone || ""),
      whatsapp: String(body.whatsapp || ""),
      password,
      city,
      country,
      accreditation: String(body.accreditation || "Verified Partner"),
      treatments: Array.isArray(body.treatments) ? body.treatments : [],
      listingPlan: "free",
      status: "approved",
      createdAt: new Date().toISOString(),
    };

    partners.push(newPartner);
    fs.writeFileSync(PARTNERS_FILE, JSON.stringify(partners, null, 2), "utf8");

    const { password: _pw, ...safe } = newPartner;
    return NextResponse.json({ success: true, partner: safe });
  } catch {
    return NextResponse.json({ success: false, error: "Partner request failed." }, { status: 500 });
  }
}
