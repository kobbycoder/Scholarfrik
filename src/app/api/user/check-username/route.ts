// =====================================================
// GET /api/user/check-username - Check username availability
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { validateUsernameFormat } from "@/lib/username-utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");

    if (!username) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    // Validate format
    const trimmed = username.trim();
    const formatValidation = validateUsernameFormat(trimmed);

    if (!formatValidation.valid) {
      return NextResponse.json(
        {
          available: false,
          valid: false,
          error: formatValidation.error,
        },
        { status: 200 }
      );
    }

    // Check if username exists (case-insensitive)
    const existing = await sql`
      SELECT id FROM users 
      WHERE LOWER(username) = LOWER(${trimmed}) 
      LIMIT 1
    `;

    return NextResponse.json({
      available: existing.length === 0,
      valid: true,
      username: trimmed,
    });
  } catch (error) {
    console.error("Error checking username:", error);
    return NextResponse.json(
      { error: "Failed to check username availability" },
      { status: 500 }
    );
  }
}


