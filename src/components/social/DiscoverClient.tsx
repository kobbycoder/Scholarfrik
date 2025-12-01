"use client";

import { useState } from "react";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import FeedList from "@/components/social/FeedList";
import StudentSearch from "@/components/social/StudentSearch";
import CreatePostModal from "@/components/social/CreatePostModal";
import TrendingTopics from "@/components/social/TrendingTopics";
import SuggestedConnections from "@/components/social/SuggestedConnections";
import { Sparkles, Users, Search, Plus, TrendingUp } from "lucide-react";
import { PostWithAuthor } from "@/types/social";

type FeedTab = "trending" | "for_you" | "following" | "search";

interface DiscoverClientProps {
  initialPosts: PostWithAuthor[];
  userName?: string;
}

export default function DiscoverClient({ initialPosts }: DiscoverClientProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>("trending");
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const tabs = [
    {
      id: "trending" as FeedTab,
      label: "Trending",
      icon: TrendingUp,
      description: "Popular posts",
    },
    {
      id: "for_you" as FeedTab,
      label: "For You",
      icon: Sparkles,
      description: "Personalized feed",
    },
    {
      id: "following" as FeedTab,
      label: "Following",
      icon: Users,
      description: "Posts from people you follow",
    },
    {
      id: "search" as FeedTab,
      label: "Search Students",
      icon: Search,
      description: "Find and connect with students",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        {/* Breadcrumbs */}
        <div className="mb-4">
          <Breadcrumbs items={[{ label: "Discover", href: "/discover" }]} />
        </div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-scholarfrik-primary">
                Discover
              </h1>
              <p className="text-gray-600 mt-1">
                Connect with students and explore content
              </p>
            </div>

            {/* Create Post Button */}
            <button
              className="flex items-center space-x-2 bg-scholarfrik-accent text-white px-6 py-3 rounded-lg hover:bg-scholarfrik-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => setCreateModalOpen(true)}
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">Create Post</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 overflow-hidden">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[200px] px-6 py-4 flex items-center justify-center space-x-3 transition-all duration-300 border-b-2 ${
                    isActive
                      ? "border-scholarfrik-accent bg-scholarfrik-accent/5 text-scholarfrik-accent"
                      : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-scholarfrik-primary"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${isActive ? "animate-pulse" : ""}`}
                  />
                  <div className="text-left">
                    <div className="font-semibold">{tab.label}</div>
                    <div className="text-xs opacity-75">{tab.description}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-8">
            {/* Tab Panels */}
            {activeTab === "trending" && (
              <FeedList feedType="trending" initialPosts={initialPosts} />
            )}

            {activeTab === "for_you" && <FeedList feedType="for_you" />}

            {activeTab === "following" && <FeedList feedType="following" />}

            {activeTab === "search" && <StudentSearch />}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Trending Topics - Real Data */}
            <TrendingTopics />

            {/* Suggested Connections - Real Data */}
            {activeTab !== "search" && <SuggestedConnections />}
          </div>
        </div>
      </Container>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onPostCreated={() => {
          // Refresh feed after creating post
          window.location.reload();
        }}
      />
    </div>
  );
}
