// =====================================================
// POST /api/users/[id]/follow - Follow a user
// DELETE /api/users/[id]/follow - Unfollow a user
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: followingId } = await params;
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    if (session.user.id === followingId) {
      return NextResponse.json(
        { error: { message: "Cannot follow yourself", code: "SELF_FOLLOW" } },
        { status: 400 }
      );
    }

    try {
      const result = await sql`
        INSERT INTO user_connections (
          follower_id,
          following_id,
          status,
          accepted_at
        )
        VALUES (
          ${session.user.id},
          ${followingId},
          'accepted',
          CURRENT_TIMESTAMP
        )
        RETURNING *
      `;

      // Check if mutual and update both connections
      const mutualCheck = await sql`
        SELECT 1 FROM user_connections
        WHERE follower_id = ${followingId}
          AND following_id = ${session.user.id}
          AND status = 'accepted'
      `;

      if (mutualCheck.length > 0) {
        await sql`
          UPDATE user_connections
          SET is_mutual = true
          WHERE (follower_id = ${session.user.id} AND following_id = ${followingId})
            OR (follower_id = ${followingId} AND following_id = ${session.user.id})
        `;
      }

      // Create notification
      await sql`
        INSERT INTO notifications (user_id, actor_id, notification_type, target_id, target_type)
        VALUES (${followingId}, ${session.user.id}, 'follow', ${session.user.id}, 'user')
      `;

      return NextResponse.json({
        success: true,
        message: "User followed successfully",
        data: result[0],
      });
    } catch (error: unknown) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "23505"
      ) {
        return NextResponse.json(
          {
            error: {
              message: "Already following this user",
              code: "ALREADY_FOLLOWING",
            },
          },
          { status: 400 }
        );
      }
      throw error;
    }
  } catch (error) {
    console.error("Error following user:", error);
    return NextResponse.json(
      { error: { message: "Failed to follow user", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: followingId } = await params;
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const result = await sql`
      DELETE FROM user_connections
      WHERE follower_id = ${session.user.id}
        AND following_id = ${followingId}
      RETURNING id
    `;

    if (result.length > 0) {
      // Update mutual status if the other connection still exists
      await sql`
        UPDATE user_connections
        SET is_mutual = false
        WHERE follower_id = ${followingId}
          AND following_id = ${session.user.id}
      `;
    }

    if (result.length === 0) {
      return NextResponse.json(
        {
          error: { message: "Not following this user", code: "NOT_FOLLOWING" },
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User unfollowed successfully",
    });
  } catch (error) {
    console.error("Error unfollowing user:", error);
    return NextResponse.json(
      { error: { message: "Failed to unfollow user", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
