import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getPost } from "@/actions/social";
import { PostWithAuthor } from "@/types/social";
import PostCard from "@/components/social/PostCard";
import Container from "@/components/shared/Container";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const session = await auth();
  const { id: postId } = await params;

  if (!session?.user) {
    redirect(`/login?callbackUrl=/posts/${postId}`);
  }

  // Fetch the post
  const result = await getPost(postId);

  if (!result.success || !result.data) {
    redirect("/discover");
  }

  const post: PostWithAuthor = result.data;

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <div className="max-w-2xl mx-auto py-4 sm:py-6">
          {/* Back Button */}
          <Link
            href="/discover"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Feed</span>
          </Link>

          {/* Post Card */}
          <PostCard post={post} currentUserId={session.user.id} />
        </div>
      </Container>
    </div>
  );
}
