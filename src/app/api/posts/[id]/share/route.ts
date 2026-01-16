// =====================================================
// POST /api/posts/[id]/share - Share a post
// DELETE /api/posts/[id]/share - Unshare a post
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: postId } = await params;
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    // Check if post exists
    const posts = await sql`SELECT id, user_id FROM posts WHERE id = ${postId}`;
    if (posts.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not found", code: "POST_NOT_FOUND" } },
        { status: 404 }
      );
    }

    // Prevent users from sharing their own posts (optional - can be removed if desired)
    const post = posts[0];
    if (post.user_id === session.user.id) {
      return NextResponse.json(
        {
          error: {
            message: "Cannot share your own post",
            code: "INVALID_OPERATION",
          },
        },
        { status: 400 }
      );
    }

    // Get request body for quote sharing (optional)
    let shareComment: string | null = null;
    try {
      const body = await request.json();
      shareComment = body.share_comment || null;
    } catch {
      // No body provided, using default repost
    }

    // Check if already shared
    const existingShare = await sql`
      SELECT id FROM post_shares 
      WHERE post_id = ${postId} AND user_id = ${session.user.id}
    `;

    if (existingShare.length > 0) {
      return NextResponse.json(
        { error: { message: "Post already shared", code: "ALREADY_SHARED" } },
        { status: 400 }
      );
    }

    // Insert share record
    await sql`
      INSERT INTO post_shares (post_id, user_id, share_type, share_comment)
      VALUES (
        ${postId}, 
        ${session.user.id},
        ${shareComment ? "quote" : "repost"},
        ${shareComment}
      )
    `;

    return NextResponse.json({
      success: true,
      message: shareComment
        ? "Post shared with comment"
        : "Post shared successfully",
    });
  } catch (error) {
    console.error("Error sharing post:", error);
    return NextResponse.json(
      { error: { message: "Failed to share post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: postId } = await params;
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const result = await sql`
      DELETE FROM post_shares
      WHERE post_id = ${postId} AND user_id = ${session.user.id}
      RETURNING id
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not shared", code: "NOT_SHARED" } },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Post unshared successfully",
    });
  } catch (error) {
    console.error("Error unsharing post:", error);
    return NextResponse.json(
      { error: { message: "Failed to unshare post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
