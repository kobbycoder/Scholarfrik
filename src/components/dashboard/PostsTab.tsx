"use client";

import { useState, useEffect } from "react";
import { PostWithAuthor } from "@/types/social";
import PostCard from "@/components/social/PostCard";
import { MessageSquare } from "lucide-react";
import { PostFeedSkeleton } from "@/components/ui/skeleton";

interface PostsTabProps {
  readonly userId: string;
  readonly onCreatePost: () => void;
  readonly refreshTrigger?: number; // Force refresh when this changes
}

export default function PostsTab({
  userId,
  onCreatePost,
  refreshTrigger,
}: PostsTabProps) {
  const [posts, setPosts] = useState<PostWithAuthor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [userId, refreshTrigger]);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`/api/posts?user_id=${userId}`);
      if (!response.ok) throw new Error("Failed to fetch posts");

      const data = await response.json();
      setPosts(data.data || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostDelete = () => {
    fetchPosts(); // Refresh posts after delete
  };

  if (loading) {
    return <PostFeedSkeleton count={3} />;
  }

  if (posts.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-8 sm:p-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No posts yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base mb-6">
            Start sharing your academic journey with the community!
          </p>
          <button
            onClick={onCreatePost}
            className="px-6 py-2.5 bg-scholarfrik-accent text-white rounded-full font-medium hover:bg-scholarfrik-accent/90 transition-colors"
          >
            Create Your First Post
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={userId}
          onDelete={handlePostDelete}
        />
      ))}
    </div>
  );
}
