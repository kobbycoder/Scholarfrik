// =====================================================
// POST /api/posts - Create new post
// GET /api/posts - Get posts (with filters)
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import { PostType, PostVisibility } from "@/types/social";

// =====================================================
// POST - Create Post
// =====================================================

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      content,
      post_type,
      visibility,
      media_urls,
      link_url,
      link_title,
      link_description,
      link_image,
    } = body;

    // Validate required fields
    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: { message: "Content is required", code: "MISSING_CONTENT" } },
        { status: 400 }
      );
    }

    // Validate content length
    if (content.length > 5000) {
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

    // Validate post type
    const validPostTypes: PostType[] = [
      "text",
      "achievement",
      "resource",
      "question",
      "milestone",
      "event",
    ];
    if (post_type && !validPostTypes.includes(post_type)) {
      return NextResponse.json(
        { error: { message: "Invalid post type", code: "INVALID_POST_TYPE" } },
        { status: 400 }
      );
    }

    // Validate visibility
    const validVisibility: PostVisibility[] = [
      "public",
      "connections",
      "private",
    ];
    if (visibility && !validVisibility.includes(visibility)) {
      return NextResponse.json(
        {
          error: { message: "Invalid visibility", code: "INVALID_VISIBILITY" },
        },
        { status: 400 }
      );
    }

    // Validate media URLs array
    if (media_urls && (!Array.isArray(media_urls) || media_urls.length > 4)) {
      return NextResponse.json(
        {
          error: {
            message: "Maximum 4 media URLs allowed",
            code: "TOO_MANY_MEDIA",
          },
        },
        { status: 400 }
      );
    }

    // Create the post
    // For PostgreSQL TEXT[] arrays, pass the array directly (not JSON.stringify)
    const result = await sql`
      INSERT INTO posts (
        user_id,
        content,
        post_type,
        visibility,
        media_urls,
        link_url,
        link_title,
        link_description,
        link_image
      )
      VALUES (
        ${session.user.id},
        ${content.trim()},
        ${post_type || "text"},
        ${visibility || "public"},
        ${media_urls && media_urls.length > 0 ? media_urls : null},
        ${link_url || null},
        ${link_title || null},
        ${link_description || null},
        ${link_image || null}
      )
      RETURNING *
    `;

    const post = result[0];

    // Extract and add hashtags
    const hashtagRegex = /#[\w]+/g;
    const hashtags = content.match(hashtagRegex);
    if (hashtags && hashtags.length > 0) {
      const cleanTags = hashtags.map((tag: string) =>
        tag.replace(/^#/, "").toLowerCase().trim()
      );

      for (const tag of cleanTags) {
        await sql`
          INSERT INTO post_tags (post_id, tag)
          VALUES (${post.id}, ${tag})
          ON CONFLICT (post_id, tag) DO NOTHING
        `;
      }
    }

    // Fetch the post with author information
    const postWithAuthor = await sql`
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
        false as is_liked_by_user,
        false as is_saved_by_user,
        false as is_shared_by_user
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.id = ${post.id}
    `;

    return NextResponse.json(
      {
        success: true,
        data: postWithAuthor[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: { message: "Failed to create post", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}

// =====================================================
// GET - Get User Posts
// =====================================================

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("user_id");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const post_type = searchParams.get("post_type") as PostType | null;

    if (!userId) {
      return NextResponse.json(
        { error: { message: "user_id is required", code: "MISSING_USER_ID" } },
        { status: 400 }
      );
    }

    // Check if viewer is looking at their own profile
    const isOwnProfile = session?.user?.id === userId;
    const viewerId = session?.user?.id;

    // Build query with proper parameterization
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
          viewerId
            ? sql`EXISTS(
            SELECT 1 FROM post_likes 
            WHERE post_id = p.id AND user_id = ${viewerId}
          ) as is_liked_by_user,
          EXISTS(
            SELECT 1 FROM saved_posts 
            WHERE post_id = p.id AND user_id = ${viewerId}
          ) as is_saved_by_user,
          EXISTS(
            SELECT 1 FROM post_shares 
            WHERE post_id = p.id AND user_id = ${viewerId}
          ) as is_shared_by_user`
            : sql`false as is_liked_by_user,
          false as is_saved_by_user,
          false as is_shared_by_user`
        }
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.user_id = ${userId}
        AND p.is_hidden = false
        ${
          isOwnProfile
            ? sql``
            : viewerId
              ? sql`AND (p.visibility = 'public' OR p.visibility = 'connections')`
              : sql`AND p.visibility = 'public'`
        }
        ${post_type ? sql`AND p.post_type = ${post_type}` : sql``}
      ORDER BY p.created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `;

    // Get total count
    const countResult = await sql`
      SELECT COUNT(*) as total
      FROM posts p
      WHERE p.user_id = ${userId}
        AND p.is_hidden = false
        ${
          isOwnProfile
            ? sql``
            : viewerId
              ? sql`AND (p.visibility = 'public' OR p.visibility = 'connections')`
              : sql`AND p.visibility = 'public'`
        }
        ${post_type ? sql`AND p.post_type = ${post_type}` : sql``}
    `;

    const total = parseInt(countResult[0].total);

    return NextResponse.json({
      success: true,
      data: posts,
      pagination: {
        total,
        limit,
        offset,
        has_more: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch posts", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
