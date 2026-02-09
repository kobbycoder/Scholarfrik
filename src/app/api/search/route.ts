// =====================================================
// GET /api/search - Unified search across users, pages, and posts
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
    const query = searchParams.get("q") || "";
    const limit = Number.parseInt(searchParams.get("limit") || "10", 10);

    if (!query.trim()) {
      return NextResponse.json({
        success: true,
        data: {
          individuals: [],
          pages: [],
          posts: [],
        },
      });
    }

    // Case-insensitive search pattern
    const searchPattern = `%${query.trim()}%`;

    // Search Users (Individuals / Profiles) - name, username, email, user city, university city, program, university
    const individuals = await sql`
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.username,
        u.email,
        u.profile_picture_url,
        prog.name as program_name,
        univ.name as university_name,
        COALESCE(cty.name, univ_city.name) as city_name
      FROM users u
      LEFT JOIN academic_info ai ON u.id = ai.user_id
      LEFT JOIN programs prog ON ai.program_id = prog.id
      LEFT JOIN universities univ ON ai.university_id = univ.id
      LEFT JOIN cities cty ON u.city_id = cty.id
      LEFT JOIN cities univ_city ON univ.city_id = univ_city.id
      WHERE u.is_active = true
        AND u.id != ${session.user.id}
        AND (
          LOWER(u.first_name) LIKE LOWER(${searchPattern}) OR
          LOWER(u.last_name) LIKE LOWER(${searchPattern}) OR
          LOWER(u.username) LIKE LOWER(${searchPattern}) OR
          LOWER(u.email) LIKE LOWER(${searchPattern}) OR
          LOWER(CONCAT(u.first_name, ' ', u.last_name)) LIKE LOWER(${searchPattern}) OR
          LOWER(prog.name) LIKE LOWER(${searchPattern}) OR
          LOWER(univ.name) LIKE LOWER(${searchPattern}) OR
          LOWER(cty.name) LIKE LOWER(${searchPattern}) OR
          LOWER(univ_city.name) LIKE LOWER(${searchPattern})
        )
      ORDER BY 
        CASE 
          WHEN LOWER(u.username) LIKE LOWER(${searchPattern}) THEN 1
          WHEN LOWER(u.first_name) LIKE LOWER(${searchPattern}) THEN 2
          WHEN LOWER(u.last_name) LIKE LOWER(${searchPattern}) THEN 3
          WHEN LOWER(prog.name) LIKE LOWER(${searchPattern}) OR LOWER(univ.name) LIKE LOWER(${searchPattern}) OR LOWER(cty.name) LIKE LOWER(${searchPattern}) OR LOWER(univ_city.name) LIKE LOWER(${searchPattern}) THEN 4
          ELSE 5
        END,
        u.created_at DESC
      LIMIT ${limit}
    `;

    // Search Pages
    const pages = await sql`
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.description,
        p.profile_picture_url,
        p.category,
        p.followers_count,
        p.is_verified
      FROM pages p
      WHERE p.is_active = TRUE
        AND p.is_public = TRUE
        AND (
          LOWER(p.name) LIKE LOWER(${searchPattern}) OR
          LOWER(p.description) LIKE LOWER(${searchPattern}) OR
          LOWER(p.slug) LIKE LOWER(${searchPattern})
        )
      ORDER BY 
        CASE 
          WHEN LOWER(p.name) LIKE LOWER(${searchPattern}) THEN 1
          WHEN LOWER(p.slug) LIKE LOWER(${searchPattern}) THEN 2
          ELSE 3
        END,
        p.followers_count DESC,
        p.created_at DESC
      LIMIT ${limit}
    `;

    // Search Posts
    const posts = await sql`
      SELECT 
        p.id,
        p.content,
        p.created_at,
        json_build_object(
          'id', u.id,
          'first_name', u.first_name,
          'last_name', u.last_name,
          'username', u.username,
          'profile_picture_url', u.profile_picture_url
        ) as author
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.visibility = 'public'
        AND (
          LOWER(p.content) LIKE LOWER(${searchPattern}) OR
          LOWER(u.first_name) LIKE LOWER(${searchPattern}) OR
          LOWER(u.last_name) LIKE LOWER(${searchPattern}) OR
          LOWER(u.username) LIKE LOWER(${searchPattern})
        )
      ORDER BY p.created_at DESC
      LIMIT ${limit}
    `;

    return NextResponse.json({
      success: true,
      data: {
        individuals: individuals || [],
        pages: pages || [],
        posts: posts || [],
      },
    });
  } catch (error) {
    console.error("Error in unified search:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to perform search",
          code: "SEARCH_ERROR",
        },
      },
      { status: 500 }
    );
  }
}

