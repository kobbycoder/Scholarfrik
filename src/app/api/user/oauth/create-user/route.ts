import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { email, firstName, lastName, provider } = await request.json();

    if (!email || !firstName || !provider) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newUsers = await sql`
      INSERT INTO users (
        email,
        first_name,
        last_name,
        is_verified,
        profile_completed,
        oauth_provider
      ) VALUES (
        ${email},
        ${firstName},
        ${lastName || ""},
        true,
        false,
        ${provider}
      )
      RETURNING id, email, first_name, last_name, profile_completed, is_verified
    `;

    if (newUsers.length === 0) {
      return NextResponse.json(
        { error: "Failed to create user" },
        { status: 500 }
      );
    }

    return NextResponse.json({ user: newUsers[0] });
  } catch (error) {
    console.error("Error creating OAuth user:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
