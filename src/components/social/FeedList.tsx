"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import PostCard from "./PostCard";
import CreatePostModal from "./CreatePostModal";
import { getFeed } from "@/actions/social";
import { PostWithAuthor, PostType } from "@/types/social";
import { RefreshCw } from "lucide-react";
import { PostFeedSkeleton } from "@/components/ui/skeleton";

interface FeedListProps {
  feedType: "for_you" | "following" | "trending" | "saved" | "all";
  postTypeFilter?: PostType;
  timeRange?: string;
  initialPosts?: PostWithAuthor[];
  refreshTrigger?: number;
  newPost?: PostWithAuthor;
}

export default function FeedList({
  feedType,
  postTypeFilter,
  timeRange,
  initialPosts = [],
  refreshTrigger,
  newPost,
}: FeedListProps) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const hasInitialPosts = initialPosts.length > 0;
  const [posts, setPosts] = useState<PostWithAuthor[]>(initialPosts);
  const [loading, setLoading] = useState(!hasInitialPosts);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Load feed
  const loadFeed = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    // Get hashtag from URL if present
    const hashtag = searchParams.get("hashtag");

    const result = await getFeed(feedType, {
      limit: 20,
      post_type: postTypeFilter,
      time_range: timeRange,
      hashtag: hashtag || undefined,
    });

    if (result.success && result.data) {
      setPosts(result.data);
    } else {
      setError(result.error?.message || "Failed to load feed");
    }

    setLoading(false);
    setRefreshing(false);
  };

  // Load feed on mount and when feedType changes (skip if initialPosts provided)
  useEffect(() => {
    // Only load if we don't have initial posts
    if (!hasInitialPosts) {
      loadFeed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedType, postTypeFilter, timeRange, searchParams.get("hashtag")]);

  // Refresh when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      loadFeed(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  // Add new post optimistically when it's created
  useEffect(() => {
    if (newPost) {
      // Only add if it matches the current feed type
      // For "all" and "for_you" feeds, add public posts
      // For "following" feed, only add if user is following the author
      if (feedType === "all" || feedType === "for_you") {
        if (newPost.visibility === "public") {
          setPosts((prev) => [newPost, ...prev]);
        }
      } else if (feedType === "following") {
        // For following feed, we'll refresh to get accurate following status
        loadFeed(true);
      } else {
        // For other feed types, just refresh
        loadFeed(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newPost]);

  // Refresh handler
  const handleRefresh = () => {
    loadFeed(true);
  };

  // Handle post created
  const handlePostCreated = () => {
    loadFeed(true);
  };

  // Handle post deleted
  const handlePostDeleted = () => {
    loadFeed(true);
  };

  if (loading) {
    return <PostFeedSkeleton count={5} showMedia />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={handleRefresh}
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-bold text-scholarfrik-primary mb-2">
            No posts yet
          </h3>
          <p className="text-gray-600 mb-6">
            {feedType === "all" &&
              "Be the first to share something with the community!"}
            {feedType === "for_you" &&
              "Be the first to share something with the community!"}
            {feedType === "following" &&
              "Start following students to see their posts here"}
            {feedType === "trending" && "No trending posts in this time range"}
            {feedType === "saved" && "You haven't saved any posts yet"}
          </p>
          {(feedType === "all" || feedType === "for_you") && (
            <button
              onClick={() => setCreateModalOpen(true)}
              className="px-6 py-3 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors font-medium"
            >
              Create Your First Post
            </button>
          )}
          {feedType === "following" && (
            <button
              onClick={() => (window.location.href = "/discover?tab=search")}
              className="px-6 py-3 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors font-medium"
            >
              Find Students to Follow
            </button>
          )}
        </div>

        <CreatePostModal
          isOpen={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          onPostCreated={handlePostCreated}
        />
      </div>
    );
  }

  return (
    <>
      {/* Refresh Button */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <p className="text-sm text-gray-600">
          Showing {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors ${
            refreshing ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          <span className="text-sm font-medium hidden sm:inline">
            {refreshing ? "Refreshing..." : "Refresh"}
          </span>
        </button>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={session?.user?.id}
            onDelete={handlePostDeleted}
          />
        ))}
      </div>

      {/* Load More (Future Enhancement) */}
      <div className="mt-8 text-center">
        <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium">
          Load More Posts
        </button>
      </div>
    </>
  );
}
