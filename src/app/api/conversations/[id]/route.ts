// =====================================================
// GET /api/conversations/[id] - Get single conversation
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id } = await params;
    const userId = session.user.id;

    // Get conversation and verify user is part of it
    const conversation = await sql`
      SELECT 
        c.id,
        c.created_at,
        c.updated_at,
        c.last_message_at,
        json_build_object(
          'id', CASE WHEN c.user1_id = ${userId} THEN u2.id ELSE u1.id END,
          'first_name', CASE WHEN c.user1_id = ${userId} THEN u2.first_name ELSE u1.first_name END,
          'last_name', CASE WHEN c.user1_id = ${userId} THEN u2.last_name ELSE u1.last_name END,
          'username', CASE WHEN c.user1_id = ${userId} THEN u2.username ELSE u1.username END,
          'profile_picture_url', CASE WHEN c.user1_id = ${userId} THEN u2.profile_picture_url ELSE u1.profile_picture_url END,
          'email', CASE WHEN c.user1_id = ${userId} THEN u2.email ELSE u1.email END
        ) as other_user
      FROM conversations c
      LEFT JOIN users u1 ON c.user1_id = u1.id
      LEFT JOIN users u2 ON c.user2_id = u2.id
      WHERE c.id = ${id}
        AND (c.user1_id = ${userId} OR c.user2_id = ${userId})
    `;

    if (conversation.length === 0) {
      return NextResponse.json(
        {
          error: {
            message: "Conversation not found",
            code: "CONVERSATION_NOT_FOUND",
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: conversation[0],
    });
  } catch (error) {
    console.error("Error fetching conversation:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to fetch conversation",
          code: "SERVER_ERROR",
        },
      },
      { status: 500 }
    );
  }
}
