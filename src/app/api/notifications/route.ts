// =====================================================
// GET /api/notifications - Get user notifications
// PATCH /api/notifications - Mark all as read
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
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const unread_only = searchParams.get("unread_only") === "true";

    const notifications = await sql`
      SELECT 
        n.*,
        CASE 
          WHEN n.actor_id IS NOT NULL THEN
            json_build_object(
              'id', u.id,
              'first_name', u.first_name,
              'last_name', u.last_name,
              'profile_picture_url', u.profile_picture_url
            )
          ELSE NULL
        END as actor
      FROM notifications n
      LEFT JOIN users u ON n.actor_id = u.id
      WHERE n.user_id = ${session.user.id}
        ${unread_only ? sql`AND n.is_read = false` : sql``}
      ORDER BY n.created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    const unreadCountResult = await sql`
      SELECT COUNT(*) as count
      FROM notifications
      WHERE user_id = ${session.user.id} AND is_read = false
    `;

    return NextResponse.json({
      success: true,
      data: notifications,
      unread_count: parseInt(unreadCountResult[0].count),
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to fetch notifications",
          code: "SERVER_ERROR",
        },
      },
      { status: 500 }
    );
  }
}

export async function PATCH() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const result = await sql`
      UPDATE notifications
      SET is_read = true, read_at = CURRENT_TIMESTAMP
      WHERE user_id = ${session.user.id} AND is_read = false
      RETURNING id
    `;

    return NextResponse.json({
      success: true,
      message: `${result.length} notification(s) marked as read`,
      count: result.length,
    });
  } catch (error) {
    console.error("Error marking notifications as read:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to mark notifications as read",
          code: "SERVER_ERROR",
        },
      },
      { status: 500 }
    );
  }
}
