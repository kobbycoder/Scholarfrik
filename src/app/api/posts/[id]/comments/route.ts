// =====================================================
// GET /api/posts/[id]/comments - Get post comments
// POST /api/posts/[id]/comments - Add comment to post
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// =====================================================
// GET - Get Post Comments
// =====================================================

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: postId } = await params;
    const { searchParams } = new URL(request.url);

    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const sort = searchParams.get("sort") || "recent";

    const session = await auth();

    // Get top-level comments with proper parameterization
    const comments = await sql`
      SELECT 
        c.*,
        json_build_object(
          'id', u.id,
          'first_name', u.first_name,
          'last_name', u.last_name,
          'profile_picture_url', u.profile_picture_url
        ) as author,
        ${
          session?.user?.id
            ? sql`EXISTS(
            SELECT 1 FROM comment_likes 
            WHERE comment_id = c.id AND user_id = ${session.user.id}
          ) as is_liked_by_user`
            : sql`false as is_liked_by_user`
        }
      FROM post_comments c
      INNER JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ${postId}
        AND c.parent_comment_id IS NULL
        AND c.is_deleted = false
      ORDER BY ${
        sort === "top"
          ? sql`c.likes_count DESC, c.created_at DESC`
          : sort === "oldest"
            ? sql`c.created_at ASC`
            : sql`c.created_at DESC`
      }
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    // Get replies for each comment
    for (const comment of comments) {
      const replies = await sql`
        SELECT 
          c.*,
          json_build_object(
            'id', u.id,
            'first_name', u.first_name,
            'last_name', u.last_name,
            'profile_picture_url', u.profile_picture_url
          ) as author,
          ${
            session?.user?.id
              ? sql`EXISTS(
              SELECT 1 FROM comment_likes 
              WHERE comment_id = c.id AND user_id = ${session.user.id}
            ) as is_liked_by_user`
              : sql`false as is_liked_by_user`
          }
        FROM post_comments c
        INNER JOIN users u ON c.user_id = u.id
        WHERE c.parent_comment_id = ${comment.id}
          AND c.is_deleted = false
        ORDER BY c.created_at ASC
      `;

      comment.replies = replies;
    }

    // Get total count
    const countResult = await sql`
      SELECT COUNT(*) as total
      FROM post_comments
      WHERE post_id = ${postId}
        AND parent_comment_id IS NULL
        AND is_deleted = false
    `;

    const total = parseInt(countResult[0].total);

    return NextResponse.json({
      success: true,
      data: comments,
      pagination: {
        total,
        limit,
        offset,
        has_more: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch comments", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// POST - Add Comment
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

    const body = await request.json();
    const { content, parent_comment_id } = body;

    // Validate content
    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: { message: "Content is required", code: "MISSING_CONTENT" } },
        { status: 400 }
      );
    }

    if (content.length > 2000) {
      return NextResponse.json(
        {
          error: {
            message: "Comment must be 2000 characters or less",
            code: "CONTENT_TOO_LONG",
          },
        },
        { status: 400 }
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

    // If replying to a comment, verify it exists
    let parentComment = null;
    if (parent_comment_id) {
      const parentComments = await sql`
        SELECT id, user_id FROM post_comments 
        WHERE id = ${parent_comment_id} AND is_deleted = false
      `;

      if (parentComments.length === 0) {
        return NextResponse.json(
          {
            error: {
              message: "Parent comment not found",
              code: "PARENT_NOT_FOUND",
            },
          },
          { status: 404 }
        );
      }
      parentComment = parentComments[0];
    }

    // Create the comment
    const result = await sql`
      INSERT INTO post_comments (
        post_id,
        user_id,
        content,
        parent_comment_id
      )
      VALUES (
        ${postId},
        ${session.user.id},
        ${content.trim()},
        ${parent_comment_id || null}
      )
      RETURNING *
    `;

    const comment = result[0];

    // Create notification
    if (parent_comment_id && parentComment) {
      // Reply notification
      if (parentComment.user_id !== session.user.id) {
        await sql`
          INSERT INTO notifications (
            user_id,
            actor_id,
            notification_type,
            target_id,
            target_type
          )
          VALUES (
            ${parentComment.user_id},
            ${session.user.id},
            'reply',
            ${comment.id},
            'comment'
          )
        `;
      }
    } else {
      // Comment notification (to post author)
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
            'comment',
            ${postId},
            'post'
          )
        `;
      }
    }

    return NextResponse.json(
      {
        success: true,
        data: comment,
        message: "Comment added successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json(
      { error: { message: "Failed to create comment", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
