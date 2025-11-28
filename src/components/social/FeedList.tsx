"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import PostCard from "./PostCard";
import CreatePostModal from "./CreatePostModal";
import { getFeed } from "@/actions/social";
import { PostWithAuthor, PostType } from "@/types/social";
import { Loader2, RefreshCw } from "lucide-react";

interface FeedListProps {
  feedType: "for_you" | "following" | "trending" | "saved";
  postTypeFilter?: PostType;
  timeRange?: string;
  initialPosts?: PostWithAuthor[];
}

export default function FeedList({
  feedType,
  postTypeFilter,
  timeRange,
  initialPosts = [],
}: FeedListProps) {
  const { data: session } = useSession();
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

    const result = await getFeed(feedType, {
      limit: 20,
      post_type: postTypeFilter,
      time_range: timeRange,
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
  }, [feedType, postTypeFilter, timeRange]);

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
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-scholarfrik-accent mx-auto mb-4" />
          <p className="text-gray-600">Loading your feed...</p>
        </div>
      </div>
    );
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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-bold text-scholarfrik-primary mb-2">
            No posts yet
          </h3>
          <p className="text-gray-600 mb-6">
            {feedType === "for_you" &&
              "Be the first to share something with the community!"}
            {feedType === "following" &&
              "Start following students to see their posts here"}
            {feedType === "trending" && "No trending posts in this time range"}
            {feedType === "saved" && "You haven't saved any posts yet"}
          </p>
          {feedType === "for_you" && (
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
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-600">
          Showing {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors ${
            refreshing ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          <span className="text-sm font-medium">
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
