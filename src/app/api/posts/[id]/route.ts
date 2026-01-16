// =====================================================
// GET /api/posts/[id] - Get single post
// PATCH /api/posts/[id] - Update post
// DELETE /api/posts/[id] - Delete post
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// =====================================================
// GET - Get Single Post
// =====================================================

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const session = await auth();

    const posts = await sql`
      SELECT 
        p.*,
        json_build_object(
          'id', u.id,
          'first_name', u.first_name,
          'last_name', u.last_name,
          'username', u.username,
          'profile_picture_url', u.profile_picture_url,
          'email', u.email
        ) as author,
        ${
          session?.user?.id
            ? sql`
          EXISTS(
            SELECT 1 FROM post_likes 
            WHERE post_id = p.id AND user_id = ${session.user.id}
          ) as is_liked_by_user,
          EXISTS(
            SELECT 1 FROM saved_posts 
            WHERE post_id = p.id AND user_id = ${session.user.id}
          ) as is_saved_by_user,
          EXISTS(
            SELECT 1 FROM post_shares 
            WHERE post_id = p.id AND user_id = ${session.user.id}
          ) as is_shared_by_user
        `
            : sql`
          false as is_liked_by_user,
          false as is_saved_by_user,
          false as is_shared_by_user
        `
        }
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.id = ${id}
        AND p.is_hidden = false
    `;

    if (posts.length === 0) {
      return NextResponse.json(
        { error: { message: "Post not found", code: "POST_NOT_FOUND" } },
        { status: 404 }
      );
    }

    // Increment view count
    await sql`
      UPDATE posts
      SET views_count = views_count + 1
      WHERE id = ${id}
    `;

    return NextResponse.json({
      success: true,
      data: posts[0],
    });
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// PATCH - Update Post
// =====================================================

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { content, post_type, visibility, media_urls, link_url, is_pinned } =
      body;

    // Validate content length if provided
    if (content && content.length > 5000) {
      return NextResponse.json(
        {
          error: {
            message: "Content must be 5000 characters or less",
            code: "CONTENT_TOO_LONG",
          },
        },
        { status: 400 }
      );
    }

    // Handle updates - need at least one field to update
    if (
      content === undefined &&
      post_type === undefined &&
      visibility === undefined &&
      media_urls === undefined &&
      link_url === undefined &&
      is_pinned === undefined
    ) {
      return NextResponse.json(
        { error: { message: "No updates provided", code: "NO_UPDATES" } },
        { status: 400 }
      );
    }

    // Build update with all possible fields (set to current value if undefined)
    const result = await sql`
      UPDATE posts
      SET 
        content = COALESCE(${content !== undefined ? content.trim() : null}, content),
        post_type = COALESCE(${post_type !== undefined ? post_type : null}, post_type),
        visibility = COALESCE(${visibility !== undefined ? visibility : null}, visibility),
        media_urls = COALESCE(${media_urls !== undefined && Array.isArray(media_urls) ? media_urls : null}, media_urls),
        link_url = COALESCE(${link_url !== undefined ? link_url : null}, link_url),
        is_pinned = COALESCE(${is_pinned !== undefined ? is_pinned : null}, is_pinned),
        is_edited = true,
        edited_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
        AND user_id = ${session.user.id}
      RETURNING *
    `;

    if (result.length === 0) {
      return NextResponse.json(
        {
          error: {
            message: "Post not found or unauthorized",
            code: "POST_NOT_FOUND",
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    console.error("Error updating post:", error);
    return NextResponse.json(
      { error: { message: "Failed to update post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// DELETE - Delete Post
// =====================================================

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const result = await sql`
      DELETE FROM posts
      WHERE id = ${id}
        AND user_id = ${session.user.id}
      RETURNING id
    `;

    if (result.length === 0) {
      return NextResponse.json(
        {
          error: {
            message: "Post not found or unauthorized",
            code: "POST_NOT_FOUND",
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { error: { message: "Failed to delete post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
