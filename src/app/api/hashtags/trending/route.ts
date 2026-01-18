// =====================================================
// GET /api/hashtags/trending - Get trending hashtags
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
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // Get trending hashtags (most used in the last 7 days)
    const hashtags = await sql`
      SELECT 
        pt.tag,
        COUNT(DISTINCT pt.post_id) as post_count
      FROM post_tags pt
      INNER JOIN posts p ON pt.post_id = p.id
      WHERE p.visibility = 'public'
        AND p.created_at >= NOW() - INTERVAL '7 days'
        AND p.is_hidden = FALSE
      GROUP BY pt.tag
      ORDER BY post_count DESC, pt.tag ASC
      LIMIT ${limit}
    `;

    return NextResponse.json({
      success: true,
      data: hashtags || [],
    });
  } catch (error) {
    console.error("Error fetching trending hashtags:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to fetch trending hashtags",
          code: "FETCH_ERROR",
        },
      },
      { status: 500 }
    );
  }
}


