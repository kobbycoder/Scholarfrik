// =====================================================
// GET /api/conversations/[id]/messages - Get messages for a conversation
// POST /api/conversations/[id]/messages - Send a message
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// =====================================================
// GET - Get Messages
// =====================================================

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: conversationId } = await params;
    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Verify user is part of the conversation
    const conversationCheck = await sql`
      SELECT id FROM conversations
      WHERE id = ${conversationId}
        AND (user1_id = ${userId} OR user2_id = ${userId})
    `;

    if (conversationCheck.length === 0) {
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

    // Get messages
    const messages = await sql`
      SELECT 
        m.id,
        m.conversation_id,
        m.sender_id,
        m.content,
        m.created_at,
        m.read_at,
        m.edited_at,
        json_build_object(
          'id', u.id,
          'first_name', u.first_name,
          'last_name', u.last_name,
          'username', u.username,
          'profile_picture_url', u.profile_picture_url
        ) as sender
      FROM messages m
      INNER JOIN users u ON m.sender_id = u.id
      WHERE m.conversation_id = ${conversationId}
        AND m.deleted_at IS NULL
      ORDER BY m.created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    // Get total count
    const countResult = await sql`
      SELECT COUNT(*) as total
      FROM messages
      WHERE conversation_id = ${conversationId}
        AND deleted_at IS NULL
    `;

    const total = parseInt(countResult[0].total);

    // Mark messages as read (only messages from other user)
    await sql`
      UPDATE messages
      SET read_at = NOW()
      WHERE conversation_id = ${conversationId}
        AND sender_id != ${userId}
        AND read_at IS NULL
        AND deleted_at IS NULL
    `;

    return NextResponse.json({
      success: true,
      data: messages.reverse(), // Reverse to show oldest first
      pagination: {
        total,
        limit,
        offset,
        has_more: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch messages", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// POST - Send Message
// =====================================================

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: conversationId } = await params;
    const userId = session.user.id;

    const body = await request.json();
    const { content } = body;

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        {
          error: {
            message: "Message content is required",
            code: "MISSING_CONTENT",
          },
        },
        { status: 400 }
      );
    }

    if (content.length > 5000) {
      return NextResponse.json(
        {
          error: {
            message: "Message must be 5000 characters or less",
            code: "CONTENT_TOO_LONG",
          },
        },
        { status: 400 }
      );
    }

    // Verify user is part of the conversation and get the other user
    const conversationCheck = await sql`
      SELECT 
        id,
        user1_id,
        user2_id,
        CASE 
          WHEN user1_id = ${userId} THEN user2_id
          ELSE user1_id
        END as other_user_id
      FROM conversations
      WHERE id = ${conversationId}
        AND (user1_id = ${userId} OR user2_id = ${userId})
    `;

    if (conversationCheck.length === 0) {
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

    const conversation = conversationCheck[0];
    const otherUserId = conversation.other_user_id;

    // Create message
    const messageResult = await sql`
      INSERT INTO messages (conversation_id, sender_id, content)
      VALUES (${conversationId}, ${userId}, ${content.trim()})
      RETURNING 
        id,
        conversation_id,
        sender_id,
        content,
        created_at,
        read_at,
        edited_at
    `;

    const message = messageResult[0];

    // Get sender info
    const senderInfo = await sql`
      SELECT 
        id,
        first_name,
        last_name,
        profile_picture_url
      FROM users
      WHERE id = ${userId}
    `;

    // Create notification for the other user
    // Only create notification if message is not from the recipient to themselves
    if (otherUserId && otherUserId !== userId) {
      // Truncate content for notification preview (max 100 chars)
      const contentPreview =
        content.trim().length > 100
          ? content.trim().substring(0, 100) + "..."
          : content.trim();

      await sql`
        INSERT INTO notifications (
          user_id,
          actor_id,
          notification_type,
          target_id,
          target_type,
          content
        )
        VALUES (
          ${otherUserId},
          ${userId},
          'message',
          ${conversationId},
          'conversation',
          ${contentPreview}
        )
      `;
    }

    return NextResponse.json({
      success: true,
      data: {
        ...message,
        sender: senderInfo[0],
      },
    });
  } catch (error) {
    console.error("Error sending message:", error);
    return NextResponse.json(
      { error: { message: "Failed to send message", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
