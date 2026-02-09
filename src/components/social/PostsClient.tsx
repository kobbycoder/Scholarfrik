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
import EventsListClient from "@/components/events/EventsListClient";
import { PostWithAuthor, PageWithFollowedAt } from "@/types/social";

type TabId = "posts" | "events";

interface PostsClientProps {
  initialPosts: PostWithAuthor[];
  userName?: string;
}

export default function PostsClient({ initialPosts }: Readonly<PostsClientProps>) {
  const searchParams = useSearchParams();
  const tab = (searchParams.get("tab") as TabId) || "posts";
  const activeTab: TabId = tab === "events" ? "events" : "posts";

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [communities, setCommunities] = useState<PageWithFollowedAt[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [newPost, setNewPost] = useState<PostWithAuthor | null>(null);

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const res = await fetch("/api/pages/user-following?limit=5");
        if (res.ok) {
          const data = await res.json();
          setCommunities(data.pages || []);
        }
      } catch (e) {
        console.error("Error fetching communities:", e);
      }
    };
    fetchCommunities();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 lg:py-6">
        <div className="flex gap-3 sm:gap-4 lg:gap-6">
          <LeftSidebar communities={communities} />

          <main className="flex-1 min-w-0 max-w-2xl mx-auto lg:mx-0 w-full">
            {activeTab === "posts" && (
              <>
                <PostSomethingCard onPostClick={() => setCreateModalOpen(true)} />
                <FeedList
                  feedType="all"
                  initialPosts={initialPosts}
                  refreshTrigger={refreshTrigger}
                  newPost={newPost ?? undefined}
                  infiniteScroll
                />
              </>
            )}

            {activeTab === "events" && <EventsListClient />}
          </main>

          <aside className="hidden xl:block w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-6">
              <ColleaguesSidebar />
              <HashtagsSidebar />
              <SuggestedPagesSidebar />
            </div>
          </aside>
        </div>
      </div>

      <MobileBottomNav />
      <CreatePostModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onPostCreated={(post) => {
          setCreateModalOpen(false);
          if (post) {
            setNewPost(post);
            setRefreshTrigger((prev) => prev + 1);
            setTimeout(() => setNewPost(null), 1000);
          } else {
            setRefreshTrigger((prev) => prev + 1);
          }
        }}
      />
    </div>
  );
}
