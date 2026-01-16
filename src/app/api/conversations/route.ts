// =====================================================
// GET /api/conversations - Get all conversations for current user
// POST /api/conversations - Create or get existing conversation
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

// =====================================================
// GET - Get All Conversations
// =====================================================

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // Get all conversations where user is either user1 or user2
    const conversations = await sql`
      SELECT 
        c.id,
        c.created_at,
        c.updated_at,
        c.last_message_at,
        -- Get the other user's info
        CASE 
          WHEN c.user1_id = ${userId} THEN c.user2_id
          ELSE c.user1_id
        END as other_user_id,
        json_build_object(
          'id', CASE WHEN c.user1_id = ${userId} THEN u2.id ELSE u1.id END,
          'first_name', CASE WHEN c.user1_id = ${userId} THEN u2.first_name ELSE u1.first_name END,
          'last_name', CASE WHEN c.user1_id = ${userId} THEN u2.last_name ELSE u1.last_name END,
          'username', CASE WHEN c.user1_id = ${userId} THEN u2.username ELSE u1.username END,
          'profile_picture_url', CASE WHEN c.user1_id = ${userId} THEN u2.profile_picture_url ELSE u1.profile_picture_url END,
          'email', CASE WHEN c.user1_id = ${userId} THEN u2.email ELSE u1.email END
        ) as other_user,
        -- Get last message preview
        (
          SELECT json_build_object(
            'id', m.id,
            'content', m.content,
            'sender_id', m.sender_id,
            'created_at', m.created_at,
            'read_at', m.read_at
          )
          FROM messages m
          WHERE m.conversation_id = c.id
            AND m.deleted_at IS NULL
          ORDER BY m.created_at DESC
          LIMIT 1
        ) as last_message,
        -- Get unread count
        (
          SELECT COUNT(*)
          FROM messages m
          WHERE m.conversation_id = c.id
            AND m.sender_id != ${userId}
            AND m.read_at IS NULL
            AND m.deleted_at IS NULL
        ) as unread_count
      FROM conversations c
      LEFT JOIN users u1 ON c.user1_id = u1.id
      LEFT JOIN users u2 ON c.user2_id = u2.id
      WHERE c.user1_id = ${userId} OR c.user2_id = ${userId}
      ORDER BY COALESCE(c.last_message_at, c.updated_at) DESC
    `;

    return NextResponse.json({
      success: true,
      data: conversations,
    });
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to fetch conversations",
          code: "SERVER_ERROR",
        },
      },
      { status: 500 }
    );
  }
}

// =====================================================
// POST - Create or Get Conversation
// =====================================================

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { other_user_id } = body;

    if (!other_user_id) {
      return NextResponse.json(
        {
          error: {
            message: "other_user_id is required",
            code: "MISSING_USER_ID",
          },
        },
        { status: 400 }
      );
    }

    if (other_user_id === session.user.id) {
      return NextResponse.json(
        {
          error: {
            message: "Cannot create conversation with yourself",
            code: "INVALID_USER",
          },
        },
        { status: 400 }
      );
    }

    // Check if other user exists
    const userCheck = await sql`
      SELECT id FROM users WHERE id = ${other_user_id}
    `;

    if (userCheck.length === 0) {
      return NextResponse.json(
        { error: { message: "User not found", code: "USER_NOT_FOUND" } },
        { status: 404 }
      );
    }

    // Use the database function to get or create conversation
    const result = await sql`
      SELECT get_or_create_conversation(${session.user.id}, ${other_user_id}) as conversation_id
    `;

    const conversationId = result[0].conversation_id;

    // Fetch the full conversation with user info
    const conversation = await sql`
      SELECT 
        c.id,
        c.created_at,
        c.updated_at,
        c.last_message_at,
        json_build_object(
          'id', CASE WHEN c.user1_id = ${session.user.id} THEN u2.id ELSE u1.id END,
          'first_name', CASE WHEN c.user1_id = ${session.user.id} THEN u2.first_name ELSE u1.first_name END,
          'last_name', CASE WHEN c.user1_id = ${session.user.id} THEN u2.last_name ELSE u1.last_name END,
          'profile_picture_url', CASE WHEN c.user1_id = ${session.user.id} THEN u2.profile_picture_url ELSE u1.profile_picture_url END,
          'email', CASE WHEN c.user1_id = ${session.user.id} THEN u2.email ELSE u1.email END
        ) as other_user
      FROM conversations c
      LEFT JOIN users u1 ON c.user1_id = u1.id
      LEFT JOIN users u2 ON c.user2_id = u2.id
      WHERE c.id = ${conversationId}
    `;

    return NextResponse.json({
      success: true,
      data: conversation[0],
    });
  } catch (error) {
    console.error("Error creating/getting conversation:", error);
    return NextResponse.json(
      {
        error: {
          message: "Failed to create conversation",
          code: "SERVER_ERROR",
        },
      },
      { status: 500 }
    );
  }
}
