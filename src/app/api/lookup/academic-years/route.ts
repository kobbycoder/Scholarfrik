import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const academicYears = await sql`
      SELECT id, name, level 
      FROM academic_years 
      WHERE is_active = TRUE 
      ORDER BY order_sequence ASC
    `;

    return NextResponse.json({ academicYears });
  } catch (error) {
    console.error("Error fetching academic years:", error);
    return NextResponse.json(
      { error: "Failed to fetch academic years" },
      { status: 500 }
    );
  }
}
