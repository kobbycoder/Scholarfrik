import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { error: { message: "Event ID required", code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const rows = await sql`
      SELECT *
      FROM events
      WHERE id = ${id} AND is_published = TRUE
    `;

    if (rows.length === 0) {
      return NextResponse.json(
        { error: { message: "Event not found", code: "NOT_FOUND" } },
        { status: 404 }
      );
    }

    const event = rows[0];

    const formFields = await sql`
      SELECT id, sort_order, field_key, label, field_type, placeholder,
             is_required, options, validation_pattern, help_text
      FROM event_registration_form_fields
      WHERE event_id = ${id}
      ORDER BY sort_order ASC, created_at ASC
    `;

    return NextResponse.json({
      success: true,
      data: { ...event, form_fields: formFields },
    });
  } catch (error) {
    console.error("Error fetching event:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch event", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
