"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import PostCard from "./PostCard";
import CreatePostModal from "./CreatePostModal";
import { getFeed } from "@/actions/social";
import { PostWithAuthor, PostType } from "@/types/social";
import { RefreshCw } from "lucide-react";
import { PostFeedSkeleton } from "@/components/ui/skeleton";

function sortPostsByLatest<T extends { created_at: Date | string }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const tA = new Date(a.created_at).getTime();
    const tB = new Date(b.created_at).getTime();
    return tB - tA;
  });
}

const PAGE_SIZE = 20;
const NEW_POSTS_POLL_INTERVAL_MS = 60_000;

interface FeedListProps {
  feedType: "for_you" | "following" | "trending" | "saved" | "all";
  postTypeFilter?: PostType;
  timeRange?: string;
  initialPosts?: PostWithAuthor[];
  refreshTrigger?: number;
  newPost?: PostWithAuthor;
  /** When true, use infinite scroll and show new-posts indicator */
  infiniteScroll?: boolean;
}

export default function FeedList({
  feedType,
  postTypeFilter,
  timeRange,
  initialPosts = [],
  refreshTrigger,
  newPost,
  infiniteScroll = false,
}: Readonly<FeedListProps>) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const hasInitialPosts = initialPosts.length > 0;
  const [posts, setPosts] = useState<PostWithAuthor[]>(initialPosts);
  const [loading, setLoading] = useState(!hasInitialPosts);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [newPostsCount, setNewPostsCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const topPostIdRef = useRef<string | null>(hasInitialPosts ? initialPosts[0]?.id ?? null : null);

  const getFeedParams = useCallback(
    () => ({
      limit: PAGE_SIZE,
      post_type: postTypeFilter,
      time_range: timeRange,
      hashtag: searchParams.get("hashtag") || undefined,
    }),
    [postTypeFilter, timeRange, searchParams]
  );

  // Load feed (initial or refresh)
  const loadFeed = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const result = await getFeed(feedType, {
        ...getFeedParams(),
        offset: 0,
      });

      if (result.success && result.data) {
        const sorted = sortPostsByLatest(result.data);
        setPosts(sorted);
        setHasMore((result.data?.length ?? 0) === PAGE_SIZE);
        if (sorted[0]) {
          topPostIdRef.current = sorted[0].id;
        }
        if (infiniteScroll) {
          setNewPostsCount(0);
        }
      } else {
        setError(result.error?.message || "Failed to load feed");
      }

      setLoading(false);
      setRefreshing(false);
    },
    [feedType, getFeedParams, infiniteScroll]
  );

  // Load more (infinite scroll)
  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore || posts.length === 0) return;
    setLoadingMore(true);
    setError(null);

    const result = await getFeed(feedType, {
      ...getFeedParams(),
      offset: posts.length,
    });

    if (result.success && result.data) {
      const newItems = result.data;
      setPosts((prev) => sortPostsByLatest([...prev, ...newItems]));
      setHasMore(newItems.length === PAGE_SIZE);
    }
    setLoadingMore(false);
  }, [feedType, getFeedParams, loadingMore, hasMore, posts.length]);

  // Check for new posts (polling when infiniteScroll)
  useEffect(() => {
    if (!infiniteScroll || posts.length === 0) return;
    const currentTopId = topPostIdRef.current ?? posts[0]?.id;
    const poll = async () => {
      const result = await getFeed(feedType, { ...getFeedParams(), offset: 0, limit: 10 });
      if (!result.success || !result.data?.length) return;
      const latestId = result.data[0].id;
      if (latestId !== currentTopId && result.data) {
        const data = result.data;
        const idx = data.findIndex((p: PostWithAuthor) => p.id === currentTopId);
        const count = idx === -1 ? data.length : idx;
        setNewPostsCount((prev) => (count > 0 ? prev + count : prev + data.length));
      }
    };
    const interval = setInterval(poll, NEW_POSTS_POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [infiniteScroll, feedType, getFeedParams, posts.length]);

  // Initial load and when feedType/filters change
  useEffect(() => {
    if (!hasInitialPosts) {
      loadFeed();
    }
  }, [feedType, postTypeFilter, timeRange, searchParams.get("hashtag")]);

  // Infinite scroll: observe sentinel
  useEffect(() => {
    if (!infiniteScroll || !hasMore || loadingMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "200px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [infiniteScroll, hasMore, loadingMore, loadMore]);

  // Refresh when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      loadFeed(true);
    }
  }, [refreshTrigger, loadFeed]);

  // Add new post optimistically when it's created
  useEffect(() => {
    if (newPost) {
      if (feedType === "all" || feedType === "for_you") {
        if (newPost.visibility === "public") {
          setPosts((prev) => sortPostsByLatest([newPost, ...prev]));
          if (infiniteScroll) topPostIdRef.current = newPost.id;
        }
      } else if (feedType === "following") {
        loadFeed(true);
      } else {
        loadFeed(true);
      }
    }
  }, [newPost, feedType, infiniteScroll, loadFeed]);

  const handleRefresh = () => loadFeed(true);

  const handleShowNewPosts = () => {
    loadFeed(true);
    setNewPostsCount(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePostCreated = () => loadFeed(true);
  const handlePostDeleted = () => loadFeed(true);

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
              onClick={() => (window.location.href = "/discover/search")}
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
      {/* New posts indicator (infinite scroll mode) */}
      {infiniteScroll && newPostsCount > 0 && (
        <button
          type="button"
          onClick={handleShowNewPosts}
          className="sticky top-20 z-10 w-full mb-4 py-2.5 px-4 rounded-xl bg-scholarfrik-accent text-white text-sm font-medium shadow-lg hover:bg-scholarfrik-accent/90 transition-colors"
        >
          {newPostsCount === 1 ? "1 new post" : `${newPostsCount} new posts`} — Click to refresh
        </button>
      )}

      {/* Refresh (when not using infinite scroll) */}
      {!infiniteScroll && (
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
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            <span className="text-sm font-medium hidden sm:inline">
              {refreshing ? "Refreshing..." : "Refresh"}
            </span>
          </button>
        </div>
      )}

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

      {/* Infinite scroll sentinel + loading more */}
      {infiniteScroll && (
        <>
          <div ref={sentinelRef} className="h-4" aria-hidden />
          {loadingMore && (
            <div className="flex justify-center py-8" aria-label="Loading more posts">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-scholarfrik-accent" />
            </div>
          )}
        </>
      )}
    </>
  );
}
