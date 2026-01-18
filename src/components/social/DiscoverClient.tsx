"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import FeedList from "@/components/social/FeedList";
import CreatePostModal from "@/components/social/CreatePostModal";
import LeftSidebar from "@/components/social/LeftSidebar";
import PostSomethingCard from "@/components/social/PostSomethingCard";
import ColleaguesSidebar from "@/components/social/ColleaguesSidebar";
import SuggestedPagesSidebar from "@/components/social/SuggestedPagesSidebar";
import HashtagsSidebar from "@/components/social/HashtagsSidebar";
import MobileBottomNav from "@/components/social/MobileBottomNav";
import { PostWithAuthor, PageWithFollowedAt } from "@/types/social";

type FeedTab = "feed" | "for_you" | "following";

interface DiscoverClientProps {
  initialPosts: PostWithAuthor[];
  userName?: string;
}

export default function DiscoverClient({ initialPosts }: DiscoverClientProps) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<FeedTab>("feed");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [communities, setCommunities] = useState<PageWithFollowedAt[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [newPost, setNewPost] = useState<PostWithAuthor | null>(null);

  // Get active tab from URL params
  useEffect(() => {
    const tab = searchParams.get("tab") as FeedTab;
    if (tab && ["feed", "for_you", "following"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  // Fetch user's communities (pages they follow)
  useEffect(() => {
    fetchUserCommunities();
  }, []);

  const fetchUserCommunities = async () => {
    try {
      const response = await fetch("/api/pages/user-following?limit=5");
      if (response.ok) {
        const data = await response.json();
        setCommunities(data.pages || []);
      }
    } catch (error) {
      console.error("Error fetching communities:", error);
    }
  };

  // Map tab to feed type
  const getFeedType = () => {
    switch (activeTab) {
      case "feed":
        return "all";
      case "for_you":
        return "for_you";
      case "following":
        return "following";
      default:
        return "all";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 lg:py-6">
        <div className="flex gap-3 sm:gap-4 lg:gap-6">
          {/* Left Sidebar - Hidden on mobile */}
          <LeftSidebar communities={communities} />

          {/* Center Column */}
          <main className="flex-1 min-w-0 max-w-2xl mx-auto lg:mx-0 w-full">
            {/* Post Something Card */}
            <PostSomethingCard onPostClick={() => setCreateModalOpen(true)} />

            {/* Feed */}
            <FeedList
              feedType={getFeedType()}
              initialPosts={activeTab === "feed" ? initialPosts : []}
              refreshTrigger={refreshTrigger}
              newPost={newPost || undefined}
            />
          </main>

          {/* Right Sidebar - Hidden on mobile and tablet */}
          <aside className="hidden xl:block w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-6">
              <ColleaguesSidebar />
              <HashtagsSidebar />
              <SuggestedPagesSidebar />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onPostCreated={(post) => {
          setCreateModalOpen(false);
          if (post) {
            // Add new post optimistically
            setNewPost(post);
            // Also trigger refresh as fallback
            setRefreshTrigger((prev) => prev + 1);
            // Clear newPost after a short delay to allow refresh
            setTimeout(() => setNewPost(null), 1000);
          } else {
            // If no post data, just refresh
            setRefreshTrigger((prev) => prev + 1);
          }
        }}
      />
    </div>
  );
}
