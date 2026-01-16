// =====================================================
// GET /api/users/[id]/following - Get users that a user is following
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: userId } = await params;
    const { searchParams } = new URL(request.url);
    const limit = Number.parseInt(searchParams.get("limit") || "100");

    // Get users that userId is following
    const users = await sql`
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.username,
        u.email,
        u.profile_picture_url,
        p.name as program_name,
        uni.name as university_name,
        c.name as country_name,
        city.name as city_name,
        EXISTS(
          SELECT 1 FROM user_connections 
          WHERE follower_id = ${session.user.id} 
            AND following_id = u.id 
            AND status = 'accepted'
        ) as is_following_by_current_user
      FROM user_connections uc
      INNER JOIN users u ON uc.following_id = u.id
      LEFT JOIN academic_info ai ON u.id = ai.user_id
      LEFT JOIN programs p ON ai.program_id = p.id
      LEFT JOIN universities uni ON ai.university_id = uni.id
      LEFT JOIN countries c ON u.country_id = c.id
      LEFT JOIN cities city ON u.city_id = city.id
      WHERE uc.follower_id = ${userId}
        AND uc.status = 'accepted'
        AND u.is_active = true
      ORDER BY uc.created_at DESC
      LIMIT ${limit}
    `;

    return NextResponse.json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching following:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch following", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
