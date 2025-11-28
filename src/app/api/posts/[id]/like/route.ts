// =====================================================
// POST /api/posts/[id]/like - Like a post
// DELETE /api/posts/[id]/like - Unlike a post
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// =====================================================
// POST - Like Post
// =====================================================

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: postId } = await params;

    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    // Check if post exists
    const posts = await sql`
      SELECT id, user_id FROM posts WHERE id = ${postId}
    `;

    if (posts.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not found", code: "POST_NOT_FOUND" } },
        { status: 404 }
      );
    }

    const post = posts[0];

    // Try to like the post
    try {
      const result = await sql`
        INSERT INTO post_likes (post_id, user_id)
        VALUES (${postId}, ${session.user.id})
        RETURNING *
      `;

      // Create notification if not liking own post
      if (post.user_id !== session.user.id) {
        await sql`
          INSERT INTO notifications (
            user_id,
            actor_id,
            notification_type,
            target_id,
            target_type
          )
          VALUES (
            ${post.user_id},
            ${session.user.id},
            'like',
            ${postId},
            'post'
          )
        `;
      }

      return NextResponse.json({
        success: true,
        message: "Post liked successfully",
        data: result[0],
      });
    } catch (error: unknown) {
      // Check if it's a duplicate key error
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "23505"
      ) {
        return NextResponse.json(
          { error: { message: "Post already liked", code: "ALREADY_LIKED" } },
          { status: 400 }
        );
      }
      throw error;
    }
  } catch (error) {
    console.error("Error liking post:", error);
    return NextResponse.json(
      { error: { message: "Failed to like post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// DELETE - Unlike Post
// =====================================================

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: postId } = await params;

    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const result = await sql`
      DELETE FROM post_likes
      WHERE post_id = ${postId}
        AND user_id = ${session.user.id}
      RETURNING id
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not liked", code: "NOT_LIKED" } },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Post unliked successfully",
    });
  } catch (error) {
    console.error("Error unliking post:", error);
    return NextResponse.json(
      { error: { message: "Failed to unlike post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
