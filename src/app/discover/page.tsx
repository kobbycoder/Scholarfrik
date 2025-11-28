import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import DiscoverClient from "@/components/social/DiscoverClient";
import { PostWithAuthor } from "@/types/social";

// Server Component - Pre-fetch trending posts
export default async function DiscoverPage() {
  // Check authentication
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/discover");
  }

  // Fetch initial trending posts on the server
  let initialPosts: PostWithAuthor[] = [];

  try {
    // Build user-specific fields conditionally
    const userFields = session.user.id
      ? sql`
        EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ${session.user.id}) as is_liked_by_user,
        EXISTS(SELECT 1 FROM saved_posts WHERE post_id = p.id AND user_id = ${session.user.id}) as is_saved_by_user
      `
      : sql`
        false as is_liked_by_user,
        false as is_saved_by_user
      `;

    const posts = await sql`
      SELECT 
        p.*,
        json_build_object(
          'id', u.id,
          'first_name', u.first_name,
          'last_name', u.last_name,
          'profile_picture_url', u.profile_picture_url,
          'email', u.email
        ) as author,
        ${userFields},
        (p.likes_count + p.comments_count * 3 + p.shares_count * 5) as trending_score
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.visibility = 'public'
        AND p.created_at > NOW() - INTERVAL '30 days'
      ORDER BY trending_score DESC, p.created_at DESC
      LIMIT 20
    `;

    initialPosts = posts as PostWithAuthor[];
  } catch (error) {
    console.error("Error fetching trending posts:", error);
    // Continue with empty posts - will show empty state
  }

  return (
    <DiscoverClient
      initialPosts={initialPosts}
      userName={session.user.name || session.user.email || undefined}
    />
  );
}
