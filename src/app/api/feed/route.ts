// =====================================================
// GET /api/feed - Get feed (for_you, following, trending, saved)
// =====================================================

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import { PostType } from "@/types/social";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const feedType = searchParams.get("type") || "for_you";
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const post_type = searchParams.get("post_type") as PostType | null;
    const time_range = searchParams.get("time_range") || "all";
    const hashtag = searchParams.get("hashtag");

    const session = await auth();

    if (feedType === "for_you") {
      if (!session?.user?.id) {
        return NextResponse.json(
          { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
          { status: 401 }
        );
      }

      // Build time filter conditionally
      let timeFilter = sql``;
      if (time_range === "week") {
        timeFilter = sql`AND p.created_at > NOW() - INTERVAL '7 days'`;
      } else if (time_range === "month") {
        timeFilter = sql`AND p.created_at > NOW() - INTERVAL '30 days'`;
      }

      // Build post type filter
      const postTypeFilter = post_type
        ? sql`AND p.post_type = ${post_type}`
        : sql``;

      // Build hashtag filter
      const hashtagFilter = hashtag
        ? sql`AND EXISTS(
          SELECT 1 FROM post_tags pt 
          WHERE pt.post_id = p.id 
          AND LOWER(pt.tag) = LOWER(${hashtag})
        )`
        : sql``;

      // Simplified personalized feed - posts from followed users + public posts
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
          EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
          EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user,
          EXISTS(SELECT 1 FROM post_shares WHERE post_id = p.id AND user_id = ${session.user.id}) as is_shared_by_user
        FROM posts p
        INNER JOIN users u ON p.user_id = u.id
        WHERE p.user_id != ${session.user.id}
          AND (p.visibility = 'public' OR 
               (p.visibility = 'connections' AND EXISTS(
                 SELECT 1 FROM user_connections 
                 WHERE follower_id = ${session.user.id} AND following_id = p.user_id AND status = 'accepted'
               )))
          ${timeFilter}
          ${postTypeFilter}
          ${hashtagFilter}
        ORDER BY p.created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;

      return NextResponse.json({
        success: true,
        data: posts,
        feed_type: "for_you",
      });
    }

    if (feedType === "following") {
      if (!session?.user?.id) {
        return NextResponse.json(
          { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
          { status: 401 }
        );
      }

      // Build hashtag filter
      const hashtagFilter = hashtag
        ? sql`AND EXISTS(
          SELECT 1 FROM post_tags pt 
          WHERE pt.post_id = p.id 
          AND LOWER(pt.tag) = LOWER(${hashtag})
        )`
        : sql``;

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
          EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
          EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user,
          EXISTS(SELECT 1 FROM post_shares WHERE post_id = p.id AND user_id = ${session.user.id}) as is_shared_by_user
        FROM posts p
        INNER JOIN users u ON p.user_id = u.id
        INNER JOIN user_connections uc ON p.user_id = uc.following_id
        WHERE uc.follower_id = ${session.user.id}
          AND uc.status = 'accepted'
          AND p.is_hidden = false
          ${hashtagFilter}
        ORDER BY p.created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;

      return NextResponse.json({
        success: true,
        data: posts,
        feed_type: "following",
      });
    }

    if (feedType === "all") {
      // Build user-specific fields conditionally
      const userFields = session?.user?.id
        ? sql`
          EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
          EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user,
          EXISTS(SELECT 1 FROM post_shares WHERE post_id = p.id AND user_id = ${session.user.id}) as is_shared_by_user
        `
        : sql`
          false as is_liked_by_user,
          false as is_saved_by_user,
          false as is_shared_by_user
        `;

      // Build time filter conditionally
      let timeFilter = sql``;
      if (time_range === "week") {
        timeFilter = sql`AND p.created_at > NOW() - INTERVAL '7 days'`;
      } else if (time_range === "month") {
        timeFilter = sql`AND p.created_at > NOW() - INTERVAL '30 days'`;
      }

      // Build post type filter
      const postTypeFilter = post_type
        ? sql`AND p.post_type = ${post_type}`
        : sql``;

      // Build hashtag filter
      const hashtagFilter = hashtag
        ? sql`AND EXISTS(
          SELECT 1 FROM post_tags pt 
          WHERE pt.post_id = p.id 
          AND LOWER(pt.tag) = LOWER(${hashtag})
        )`
        : sql``;

      // Show all public posts (or all posts if authenticated and visibility allows)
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
          ${userFields}
        FROM posts p
        INNER JOIN users u ON p.user_id = u.id
        WHERE p.visibility = 'public'
          ${timeFilter}
          ${postTypeFilter}
          ${hashtagFilter}
        ORDER BY p.created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;

      return NextResponse.json({
        success: true,
        data: posts,
        feed_type: "all",
      });
    }

    if (feedType === "trending") {
      // Build interval filter
      let intervalFilter = sql`AND p.created_at > NOW() - INTERVAL '30 days'`;
      if (time_range === "24h") {
        intervalFilter = sql`AND p.created_at > NOW() - INTERVAL '24 hours'`;
      } else if (time_range === "7d") {
        intervalFilter = sql`AND p.created_at > NOW() - INTERVAL '7 days'`;
      }

      // Build hashtag filter
      const hashtagFilter = hashtag
        ? sql`AND EXISTS(
          SELECT 1 FROM post_tags pt 
          WHERE pt.post_id = p.id 
          AND LOWER(pt.tag) = LOWER(${hashtag})
        )`
        : sql``;

      // Build user-specific fields conditionally
      const userFields = session?.user?.id
        ? sql`
          EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
          EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user,
          EXISTS(SELECT 1 FROM post_shares WHERE post_id = p.id AND user_id = ${session.user.id}) as is_shared_by_user
        `
        : sql`
          false as is_liked_by_user,
          false as is_saved_by_user,
          false as is_shared_by_user
        `;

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
          ${userFields},
          (p.likes_count + p.comments_count * 3 + p.shares_count * 5) as trending_score
        FROM posts p
        INNER JOIN users u ON p.user_id = u.id
        WHERE p.visibility = 'public'
          ${intervalFilter}
          ${hashtagFilter}
        ORDER BY trending_score DESC, p.created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;

      return NextResponse.json({
        success: true,
        data: posts,
        feed_type: "trending",
      });
    }

    if (feedType === "saved") {
      if (!session?.user?.id) {
        return NextResponse.json(
          { error: { message: "Unauthorized", code: "UNAUTHORIZED" } },
          { status: 401 }
        );
      }

      // Build hashtag filter
      const hashtagFilter = hashtag
        ? sql`AND EXISTS(
          SELECT 1 FROM post_tags pt 
          WHERE pt.post_id = p.id 
          AND LOWER(pt.tag) = LOWER(${hashtag})
        )`
        : sql``;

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
          true as is_saved_by_user,
          EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
          EXISTS(SELECT 1 FROM post_shares WHERE post_id = p.id AND user_id = ${session.user.id}) as is_shared_by_user
        FROM posts p
        INNER JOIN users u ON p.user_id = u.id
        INNER JOIN saved_posts sp ON p.id = sp.post_id
        WHERE sp.user_id = ${session.user.id}
          AND p.is_hidden = false
          ${hashtagFilter}
        ORDER BY sp.created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;

      return NextResponse.json({
        success: true,
        data: posts,
        feed_type: "saved",
      });
    }

    return NextResponse.json(
      { error: { message: "Invalid feed type", code: "INVALID_FEED_TYPE" } },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error fetching feed:", error);
    return NextResponse.json(
      { error: { message: "Failed to fetch feed", code: "SERVER_ERROR" } },
      { status: 500 }
    );
  }
}
