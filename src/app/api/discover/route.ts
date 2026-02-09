// =====================================================
// GET /api/discover - Search/discover students
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "search";
    const search_text = searchParams.get("search_text") || "";
    const program = searchParams.get("program") || "";
    const university = searchParams.get("university") || "";
    const country = searchParams.get("country") || "";
    const city = searchParams.get("city") || "";
    const limit = Number.parseInt(searchParams.get("limit") || "20");
    const offset = Number.parseInt(searchParams.get("offset") || "0");

    if (type === "suggested") {
      // Suggested connections based on same program/university
      const students = await sql`
        WITH user_info AS (
          SELECT ai.program_id, ai.university_id, u.country_id
          FROM users u
          LEFT JOIN academic_info ai ON u.id = ai.user_id
          WHERE u.id = ${session.user.id}
        )
        SELECT
          u.id,
          u.first_name,
          u.last_name,
          u.username,
          u.profile_picture_url,
          u.email,
          prog.name as program_name,
          univ.name as university_name,
          ctry.name as country_name,
          CASE
            WHEN ai.program_id = (SELECT program_id FROM user_info) THEN 'same_program'
            WHEN ai.university_id = (SELECT university_id FROM user_info) THEN 'same_university'
            WHEN u.country_id = (SELECT country_id FROM user_info) THEN 'same_location'
            ELSE 'other'
          END as match_reason,
          CASE 
            WHEN ai.program_id = (SELECT program_id FROM user_info) THEN 1
            WHEN ai.university_id = (SELECT university_id FROM user_info) THEN 2
            WHEN u.country_id = (SELECT country_id FROM user_info) THEN 3
            ELSE 4
          END as priority
        FROM users u
        LEFT JOIN academic_info ai ON u.id = ai.user_id
        LEFT JOIN programs prog ON ai.program_id = prog.id
        LEFT JOIN universities univ ON ai.university_id = univ.id
        LEFT JOIN countries ctry ON u.country_id = ctry.id
        CROSS JOIN user_info ui
        WHERE u.id != ${session.user.id}
          AND u.is_active = true
          AND NOT EXISTS(
            SELECT 1 FROM user_connections
            WHERE follower_id = ${session.user.id} AND following_id = u.id
          )
          AND (
            ai.program_id = ui.program_id OR
            ai.university_id = ui.university_id OR
            u.country_id = ui.country_id
          )
        ORDER BY priority, u.created_at DESC
        LIMIT ${limit}
      `;

      return NextResponse.json({
        success: true,
        data: students,
        type: "suggested",
      });
    }

    // Search students with proper parameterization
    let textSearchCondition = sql``;
    if (search_text) {
      const searchPattern = `%${search_text}%`;
      textSearchCondition = sql`
        AND (
          u.first_name ILIKE ${searchPattern} OR 
          u.last_name ILIKE ${searchPattern} OR
          prog.name ILIKE ${searchPattern} OR
          univ.name ILIKE ${searchPattern} OR
          cty.name ILIKE ${searchPattern}
        )
      `;
    }

    let programCondition = sql``;
    if (program) {
      const programPattern = `%${program}%`;
      programCondition = sql`AND prog.name ILIKE ${programPattern}`;
    }

    let universityCondition = sql``;
    if (university) {
      const universityPattern = `%${university}%`;
      universityCondition = sql`AND univ.name ILIKE ${universityPattern}`;
    }

    let countryCondition = sql``;
    if (country) {
      const countryPattern = `%${country}%`;
      countryCondition = sql`AND ctry.name ILIKE ${countryPattern}`;
    }

    let cityCondition = sql``;
    if (city) {
      const cityPattern = `%${city}%`;
      cityCondition = sql`AND cty.name ILIKE ${cityPattern}`;
    }

    const students = await sql`
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.username,
        u.email,
        u.profile_picture_url,
        prog.name as program_name,
        univ.name as university_name,
        ctry.name as country_name,
        cty.name as city_name
      FROM users u
      LEFT JOIN academic_info ai ON u.id = ai.user_id
      LEFT JOIN programs prog ON ai.program_id = prog.id
      LEFT JOIN universities univ ON ai.university_id = univ.id
      LEFT JOIN countries ctry ON u.country_id = ctry.id
      LEFT JOIN cities cty ON u.city_id = cty.id
      WHERE u.is_active = true
        AND u.id != ${session.user.id}
        ${textSearchCondition}
        ${programCondition}
        ${universityCondition}
        ${countryCondition}
        ${cityCondition}
      ORDER BY u.created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    return NextResponse.json({ success: true, data: students, type: "search" });
  } catch (error) {
    console.error("Error searching students:", error);
    return NextResponse.json(
      { error: { message: "Failed to search students", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
