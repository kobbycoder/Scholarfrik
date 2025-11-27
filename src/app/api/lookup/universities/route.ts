import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const universities = await sql`
      SELECT 
        u.id, 
        u.name, 
        u.abbreviation,
        c.name as country_name,
        ct.name as city_name
      FROM universities u
      JOIN countries c ON u.country_id = c.id
      LEFT JOIN cities ct ON u.city_id = ct.id
      WHERE u.is_active = TRUE 
      ORDER BY u.name ASC
    `;

    return NextResponse.json({ universities });
  } catch (error) {
    console.error("Error fetching universities:", error);
    return NextResponse.json(
      { error: "Failed to fetch universities" },
      { status: 500 }
    );
  }
}
