import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { sql } from "@/lib/db";
import PostsClient from "@/components/social/PostsClient";
import { PostWithAuthor } from "@/types/social";

export default async function PostsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/posts");
  }

  let initialPosts: PostWithAuthor[] = [];

  try {
    const userFields = session.user.id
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
        ${userFields}
      FROM posts p
      INNER JOIN users u ON p.user_id = u.id
      WHERE p.visibility = 'public'
      ORDER BY p.created_at DESC
      LIMIT 20
    `;

    initialPosts = posts as PostWithAuthor[];
  } catch (error) {
    console.error("Error fetching posts:", error);
  }

  return (
    <PostsClient
      initialPosts={initialPosts}
      userName={session.user.name || session.user.email || undefined}
    />
  );
}
