import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import ProfileClient from "@/components/profile/ProfileClient";
import type { PostWithAuthor } from "@/types/social";

interface ProfileUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  profile_picture_url: string | null;
  cover_picture_url?: string | null;
  bio?: string;
  program_name?: string;
  university_name?: string;
  country_name?: string;
  city_name?: string;
  academic_year?: string;
  created_at: Date;
  website?: string;
}

interface ProfileStats {
  posts_count: number;
  following_count: number;
  followers_count: number;
  mutual_connections: number;
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const session = await auth();
  const { userId } = await params;

  if (!session?.user) {
    redirect("/login?callbackUrl=/profile/" + userId);
  }

  // Fetch user profile data
  let profileUser: ProfileUser | null = null;
  let stats: ProfileStats = {
    posts_count: 0,
    following_count: 0,
    followers_count: 0,
    mutual_connections: 0,
  };
  let isFollowing = false;
  let userPosts: PostWithAuthor[] = [];

  try {
    // Fetch user basic info
    const userResult = await sql`
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.email,
        u.username,
        u.profile_picture_url,
        u.cover_picture_url,
        u.bio,
        u.website_url,
        u.created_at,
        p.name as program_name,
        uni.name as university_name,
        c.name as country_name,
        city.name as city_name,
        ay.name as academic_year
      FROM users u
      LEFT JOIN academic_info ai ON u.id = ai.user_id
      LEFT JOIN programs p ON ai.program_id = p.id
      LEFT JOIN universities uni ON ai.university_id = uni.id
      LEFT JOIN countries c ON u.country_id = c.id
      LEFT JOIN cities city ON u.city_id = city.id
      LEFT JOIN academic_years ay ON ai.academic_year_id = ay.id
      WHERE u.id = ${userId}
    `;

    if (userResult.length === 0) {
      redirect("/discover");
    }

    const userData = userResult[0];
    profileUser = {
      ...userData,
      website: userData.website_url,
    } as ProfileUser;

    // Fetch stats
    const statsResult = await sql`
      SELECT
        (SELECT COUNT(*) FROM posts WHERE user_id = ${userId}) as posts_count,
        (SELECT COUNT(*) FROM user_connections WHERE follower_id = ${userId} AND status = 'accepted') as following_count,
        (SELECT COUNT(*) FROM user_connections WHERE following_id = ${userId} AND status = 'accepted') as followers_count,
        (
          SELECT COUNT(*)
          FROM user_connections uc1
          JOIN user_connections uc2 ON uc1.following_id = uc2.following_id
          WHERE uc1.follower_id = ${session.user.id} 
            AND uc2.follower_id = ${userId}
            AND uc1.status = 'accepted' 
            AND uc2.status = 'accepted'
        ) as mutual_connections
    `;

    stats = {
      posts_count: Number(statsResult[0].posts_count),
      following_count: Number(statsResult[0].following_count),
      followers_count: Number(statsResult[0].followers_count),
      mutual_connections: Number(statsResult[0].mutual_connections),
    };

    // Check if current user is following this profile
    if (userId !== session.user.id) {
      const followResult = await sql`
        SELECT 1 
        FROM user_connections 
        WHERE follower_id = ${session.user.id} 
          AND following_id = ${userId}
          AND status = 'accepted'
      `;
      isFollowing = followResult.length > 0;
    }

    // Fetch user's posts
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
        EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.user_id = ${userId}
        AND (
          p.visibility = 'public' 
          OR p.user_id = ${session.user.id}
          OR (p.visibility = 'connections' AND EXISTS(
            SELECT 1 FROM user_connections 
            WHERE follower_id = ${session.user.id} 
              AND following_id = ${userId}
              AND status = 'accepted'
          ))
        )
      ORDER BY p.created_at DESC NULLS LAST
      LIMIT 20
    `;

    userPosts = posts as PostWithAuthor[];
  } catch (error) {
    console.error("Error fetching profile:", error);
    redirect("/discover");
  }

  if (!profileUser) {
    redirect("/discover");
  }

  const isOwnProfile = session.user.id === userId;

  return (
    <ProfileClient
      user={profileUser}
      stats={stats}
      isOwnProfile={isOwnProfile}
      isFollowing={isFollowing}
      initialPosts={userPosts}
      currentUserId={session.user.id}
    />
  );
}
