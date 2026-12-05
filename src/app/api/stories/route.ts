import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getUserStories } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ stories: getUserStories() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const destination = String(body.destination || "").trim();
    const title = String(body.title || "").trim();
    const story = String(body.story || "").trim();
    const tripType = String(body.trip_type || "Solo");
    const rating = Math.min(5, Math.max(1, Number(body.rating || 5)));

    if (!name || !destination || !title || story.length < 30) {
      return NextResponse.json(
        { success: false, error: "Please fill all fields (story must be at least 30 characters)." },
        { status: 400 }
      );
    }

    const filePath = path.join(process.cwd(), "data", "user_stories.json");
    const existing = getUserStories();
    const newStory = {
      id: `story-${Date.now()}`,
      name,
      destination,
      trip_type: tripType,
      title,
      story,
      rating,
      created_at: new Date().toISOString(),
    };

    existing.unshift(newStory);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({ success: true, story: newStory });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to save story." }, { status: 500 });
  }
}
