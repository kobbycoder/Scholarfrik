"use client";

import { useState } from "react";
import Container from "@/components/shared/Container";
import FeedList from "@/components/social/FeedList";
import StudentSearch from "@/components/social/StudentSearch";
import CreatePostModal from "@/components/social/CreatePostModal";
import { Sparkles, Users, TrendingUp, Search, Plus } from "lucide-react";
import { PostWithAuthor } from "@/types/social";

type FeedTab = "trending" | "for_you" | "following" | "search";

interface DiscoverClientProps {
  initialPosts: PostWithAuthor[];
  userName?: string;
}

export default function DiscoverClient({
  initialPosts,
}: DiscoverClientProps) {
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
                  <Icon className={`h-5 w-5 ${isActive ? "animate-pulse" : ""}`} />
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
            {/* Trending Topics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-scholarfrik-primary mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-scholarfrik-accent" />
                Trending Topics
              </h3>
              <div className="space-y-3">
                {[
                  "#StudyAbroad",
                  "#MachineLearning",
                  "#ResearchTips",
                  "#Scholarships",
                  "#AcademicLife",
                ].map((tag, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <span className="text-scholarfrik-accent font-medium">
                      {tag}
                    </span>
                    <span className="text-xs text-gray-500">
                      {Math.floor(Math.random() * 100 + 20)} posts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Connections */}
            {activeTab !== "search" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-scholarfrik-primary mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-scholarfrik-accent" />
                  Suggested Connections
                </h3>
                <div className="space-y-4">
                  <div className="text-center py-8 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Suggestions coming soon</p>
                  </div>
                </div>
              </div>
            )}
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

