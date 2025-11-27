import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { userId, program, university, location, year } =
      await request.json();

    if (!userId || !program || !university || !location || !year) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Extract city and country from location (format: "City, Country")
    const [cityName, countryName] = location
      .split(", ")
      .map((s: string) => s.trim());

    // Get country_id and city_id from the database
    let countryId = null;
    let cityId = null;

    if (countryName) {
      const countries = await sql`
        SELECT id FROM countries WHERE name = ${countryName} LIMIT 1
      `;
      if (countries.length > 0) {
        countryId = countries[0].id;

        // Get city_id if we have country_id
        if (cityName && countryId) {
          const cities = await sql`
            SELECT id FROM cities 
            WHERE name = ${cityName} AND country_id = ${countryId}
            LIMIT 1
          `;
          if (cities.length > 0) {
            cityId = cities[0].id;
          }
        }
      }
    }

    // Update user profile with both quick-access fields and proper foreign keys
    await sql`
      UPDATE users 
      SET 
        program_of_study = ${program},
        university = ${university},
        location = ${location},
        academic_year = ${year},
        country_id = ${countryId},
        city_id = ${cityId},
        profile_completed = true,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${userId}
    `;

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
