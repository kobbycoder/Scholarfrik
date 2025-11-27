import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const programs = await sql`
      SELECT id, name, category 
      FROM programs 
      WHERE is_active = TRUE 
      ORDER BY name ASC
    `;

    return NextResponse.json({ programs });
  } catch (error) {
    console.error("Error fetching programs:", error);
    return NextResponse.json(
      { error: "Failed to fetch programs" },
      { status: 500 }
    );
  }
}
