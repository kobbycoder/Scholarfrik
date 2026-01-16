import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await sql`
      SELECT 
        u.id,
        u.email,
        u.first_name,
        u.last_name,
        u.username,
        u.profile_picture_url,
        u.cover_picture_url,
        u.bio,
        u.website_url,
        u.program_of_study,
        u.university,
        u.location,
        u.academic_year,
        u.city_id,
        u.country_id,
        c.name as country_name,
        ct.name as city_name,
        u.created_at,
        (SELECT COUNT(*) FROM posts WHERE user_id = u.id AND is_hidden = false) as posts_count,
        (SELECT COUNT(*) FROM user_connections WHERE follower_id = u.id AND status = 'accepted') as following_count,
        (SELECT COUNT(*) FROM user_connections WHERE following_id = u.id AND status = 'accepted') as followers_count
      FROM users u
      LEFT JOIN countries c ON u.country_id = c.id
      LEFT JOIN cities ct ON u.city_id = ct.id
      WHERE u.id = ${session.user.id}
      LIMIT 1
    `;

    if (result.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const user = result[0];

    // Format for response
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        fullName: `${user.first_name} ${user.last_name}`,
        profilePicture: user.profile_picture_url,
        coverPicture: user.cover_picture_url,
        bio: user.bio,
        websiteUrl: user.website_url,
        username: user.username,
        program: user.program_of_study,
        university: user.university,
        location: user.location,
        year: user.academic_year,
        cityId: user.city_id,
        countryId: user.country_id,
        cityName: user.city_name,
        countryName: user.country_name,
        createdAt: user.created_at,
        postsCount: Number.parseInt(user.posts_count) || 0,
        followingCount: Number.parseInt(user.following_count) || 0,
        followersCount: Number.parseInt(user.followers_count) || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { bio, websiteUrl, profilePicture, coverPicture } = body;

    // Validate bio (required, max 500 chars)
    if (bio !== undefined) {
      if (typeof bio !== "string" || bio.trim().length === 0) {
        return NextResponse.json({ error: "Bio is required" }, { status: 400 });
      }
      if (bio.length > 500) {
        return NextResponse.json(
          { error: "Bio must be 500 characters or less" },
          { status: 400 }
        );
      }
    }

    // Validate website URL
    if (websiteUrl?.trim()) {
      try {
        new URL(websiteUrl);
      } catch {
        return NextResponse.json(
          { error: "Invalid website URL" },
          { status: 400 }
        );
      }
    }

    // Update fields dynamically using COALESCE
    try {
      // Get current values first
      const current = await sql`
        SELECT bio, website_url, profile_picture_url, cover_picture_url, username
        FROM users
        WHERE id = ${session.user.id}
      `;

      if (current.length === 0) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      // Validate username if provided
      const usernameFromBody = body.username;
      if (usernameFromBody !== undefined) {
        const trimmed = usernameFromBody?.trim() || null;

        if (trimmed) {
          // Validate format
          if (trimmed.length < 3 || trimmed.length > 30) {
            return NextResponse.json(
              { error: "Username must be between 3 and 30 characters" },
              { status: 400 }
            );
          }
          if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(trimmed)) {
            return NextResponse.json(
              {
                error:
                  "Username must start with a letter and contain only letters, numbers, and underscores",
              },
              { status: 400 }
            );
          }

          // Check if username is already taken (if changed)
          const currentUsername = current[0].username;
          if (trimmed.toLowerCase() !== currentUsername?.toLowerCase()) {
            const existing = await sql`
              SELECT id FROM users 
              WHERE LOWER(username) = LOWER(${trimmed}) 
              AND id != ${session.user.id}
              LIMIT 1
            `;
            if (existing.length > 0) {
              return NextResponse.json(
                { error: "Username is already taken" },
                { status: 400 }
              );
            }
          }
        }
      }

      // Update with provided values, keeping existing ones for undefined fields
      await sql`
        UPDATE users
        SET 
          bio = ${bio !== undefined ? bio.trim() : current[0].bio},
          website_url = ${websiteUrl !== undefined ? websiteUrl?.trim() || null : current[0].website_url},
          profile_picture_url = ${profilePicture !== undefined ? profilePicture?.trim() || null : current[0].profile_picture_url},
          cover_picture_url = ${coverPicture !== undefined ? coverPicture?.trim() || null : current[0].cover_picture_url},
          username = ${usernameFromBody !== undefined ? usernameFromBody?.trim() || null : current[0].username},
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ${session.user.id}
      `;
    } catch (error) {
      console.error("Error updating profile:", error);
      return NextResponse.json(
        { error: "Failed to update profile" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
