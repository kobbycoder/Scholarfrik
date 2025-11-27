import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const cities = await sql`
      SELECT 
        ct.id, 
        ct.name,
        c.name as country_name,
        c.code as country_code
      FROM cities ct
      JOIN countries c ON ct.country_id = c.id
      WHERE ct.is_active = TRUE 
      ORDER BY c.name ASC, ct.name ASC
    `;

    return NextResponse.json({ cities });
  } catch (error) {
    console.error("Error fetching cities:", error);
    return NextResponse.json(
      { error: "Failed to fetch cities" },
      { status: 500 }
    );
  }
}
