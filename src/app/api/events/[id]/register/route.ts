import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    const { id: eventId } = await params;
    if (!eventId) {
      return NextResponse.json(
        { error: { message: "Event ID required", code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const body = await request.json();
    const formData = body.form_data ?? body;
    const email = body.email ?? session?.user?.email ?? formData?.email;

    if (!formData || typeof formData !== "object") {
      return NextResponse.json(
        { error: { message: "form_data required", code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const userId = session?.user?.id ?? null;

    if (userId) {
      const existing = await sql`
        SELECT id FROM event_registrations
        WHERE event_id = ${eventId} AND user_id = ${userId}
      `;
      if (existing.length > 0) {
        return NextResponse.json(
          { error: { message: "Already registered for this event", code: "ALREADY_REGISTERED" } },
          { status: 409 }
        );
      }
    }

    await sql`
      INSERT INTO event_registrations (event_id, user_id, email, form_data, status)
      VALUES (${eventId}, ${userId}, ${email ?? null}, ${JSON.stringify(formData)}::jsonb, 'registered')
    `;

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully",
    });
  } catch (error) {
    console.error("Error submitting registration:", error);
    return NextResponse.json(
      { error: { message: "Failed to submit registration", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
