// =====================================================
// POST /api/posts/[id]/save - Save a post
// DELETE /api/posts/[id]/save - Unsave a post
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
    const posts = await sql`SELECT id FROM posts WHERE id = ${postId}`;
    if (posts.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not found", code: "POST_NOT_FOUND" } },
        { status: 404 }
      );
    }

    await sql`
      INSERT INTO saved_posts (post_id, user_id)
      VALUES (${postId}, ${session.user.id})
      ON CONFLICT (user_id, post_id) DO NOTHING
    `;

    return NextResponse.json({
      success: true,
      message: "Post saved successfully",
    });
  } catch (error) {
    console.error("Error saving post:", error);
    return NextResponse.json(
      { error: { message: "Failed to save post", code: "SERVER_ERROR" } },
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
      DELETE FROM saved_posts
      WHERE post_id = ${postId} AND user_id = ${session.user.id}
      RETURNING id
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not saved", code: "NOT_SAVED" } },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Post unsaved successfully",
    });
  } catch (error) {
    console.error("Error unsaving post:", error);
    return NextResponse.json(
      { error: { message: "Failed to unsave post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
