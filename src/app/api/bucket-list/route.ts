import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const BUCKET_FILE = path.join(process.cwd(), "data", "bucket_list.json");

function loadBucketList(): Array<Record<string, unknown>> {
  if (!fs.existsSync(BUCKET_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(BUCKET_FILE, "utf8")) || [];
  } catch {
    return [];
  }
}

export async function GET() {
  return NextResponse.json({ items: loadBucketList().reverse() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const destinations = String(body.destinations || "").trim();
    const email = String(body.email || "").trim();
    if (!destinations) {
      return NextResponse.json(
        { success: false, error: "Please enter at least one dream destination." },
        { status: 400 }
      );
    }

    const items = loadBucketList();
    const entry = {
      id: `bl-${Date.now()}`,
      name: String(body.name || "Global Traveller"),
      email,
      mobile: String(body.mobile || ""),
      destinations,
      dates: String(body.dates || "Flexible"),
      preferences: String(body.preferences || ""),
      status: "Planned",
      submitted_at: new Date().toISOString(),
    };

    items.push(entry);
    fs.writeFileSync(BUCKET_FILE, JSON.stringify(items, null, 2), "utf8");
    return NextResponse.json({ success: true, item: entry });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to save bucket list." }, { status: 500 });
  }
}
