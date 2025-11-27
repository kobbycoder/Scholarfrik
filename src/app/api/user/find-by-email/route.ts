import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const users = await sql`
      SELECT 
        id, 
        email, 
        password_hash, 
        first_name, 
        last_name,
        profile_completed,
        is_verified
      FROM users 
      WHERE email = ${email}
    `;

    if (users.length === 0) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user: users[0] });
  } catch (error) {
    console.error("Error finding user by email:", error);
    return NextResponse.json({ error: "Failed to find user" }, { status: 500 });
  }
}
