import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(Number.parseInt(searchParams.get("limit") || "50", 10), 100);
    const offset = Number.parseInt(searchParams.get("offset") || "0", 10);

    const events = await sql`
      SELECT id, title, slug, city, venue, event_date, start_time, end_time,
             audience_tags, banner_image_url, flyer_image_url, is_online,
             registration_opens_at, registration_closes_at, max_attendees,
             created_at
      FROM events
      WHERE is_published = TRUE
      ORDER BY event_date DESC NULLS LAST, created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch events", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
