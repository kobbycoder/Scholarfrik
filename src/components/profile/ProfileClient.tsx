"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/shared/Container";
import ProfileHeader from "./ProfileHeader";
import FollowListModal from "./FollowListModal";
import PostCard from "../social/PostCard";
import AboutTab from "../dashboard/AboutTab";
import ActivityTab from "../dashboard/ActivityTab";
import { PostWithAuthor } from "@/types/social";
import { FileText, User, Clock } from "lucide-react";

interface ProfileUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  profile_picture_url: string | null;
  bio?: string;
  program_name?: string;
  university_name?: string;
  country_name?: string;
  city_name?: string;
  academic_year?: string;
  created_at: Date;
  website?: string;
}

interface ProfileStats {
  posts_count: number;
  following_count: number;
  followers_count: number;
  mutual_connections: number;
}

interface ProfileClientProps {
  user: ProfileUser;
  stats: ProfileStats;
  isOwnProfile: boolean;
  isFollowing: boolean;
  initialPosts: PostWithAuthor[];
  currentUserId: string;
}

type ProfileTab = "posts" | "about" | "activity";

export default function ProfileClient({
  user,
  stats: initialStats,
  isOwnProfile,
  isFollowing: initialFollowing,
  initialPosts,
  currentUserId,
}: ProfileClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [followingModalOpen, setFollowingModalOpen] = useState(false);
  const [followersModalOpen, setFollowersModalOpen] = useState(false);
  const [stats, setStats] = useState(initialStats);
  const [isFollowing, setIsFollowing] = useState(initialFollowing);

  const handleProfileUpdate = () => {
    // Refresh the page to show updated profile
    router.refresh();
  };

  const tabs = [
    {
      id: "posts" as ProfileTab,
      label: "Posts",
      icon: FileText,
    },
    {
      id: "about" as ProfileTab,
      label: "About",
      icon: User,
    },
    {
      id: "activity" as ProfileTab,
      label: "Activity",
      icon: Clock,
    },
  ];

  const handleFollowChange = () => {
    // Update stats when follow status changes
    setStats((prev) => ({
      ...prev,
      followers_count: isFollowing
        ? prev.followers_count - 1
        : prev.followers_count + 1,
    }));
    setIsFollowing(!isFollowing);
  };

  const handleMessageClick = async () => {
    try {
      // Create or get conversation
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ other_user_id: user.id }),
      });

      if (!response.ok) throw new Error("Failed to create conversation");

      const data = await response.json();
      if (data.success) {
        // Navigate to the conversation
        router.push(`/messages/${data.data.id}`);
      }
    } catch (error) {
      console.error("Error creating conversation:", error);
      alert("Failed to start conversation. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Header */}
          <ProfileHeader
            user={user}
            stats={stats}
            isOwnProfile={isOwnProfile}
            isFollowing={isFollowing}
            onFollowingClick={() => setFollowingModalOpen(true)}
            onFollowersClick={() => setFollowersModalOpen(true)}
            onFollowChange={handleFollowChange}
            onProfileUpdate={handleProfileUpdate}
            onMessageClick={handleMessageClick}
          />

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-medium transition-all duration-300 ${
                      isActive
                        ? "text-scholarfrik-accent border-b-2 border-scholarfrik-accent font-semibold"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-4 sm:p-6">
              {activeTab === "posts" && (
                <div className="space-y-4">
                  {initialPosts.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-2">
                        {isOwnProfile
                          ? "You haven't posted anything yet"
                          : "No posts yet"}
                      </p>
                      {isOwnProfile && (
                        <button
                          onClick={() => (window.location.href = "/dashboard")}
                          className="mt-4 px-6 py-2 bg-scholarfrik-accent text-white rounded-full font-medium hover:bg-scholarfrik-accent/90 transition-colors"
                        >
                          Create Your First Post
                        </button>
                      )}
                    </div>
                  ) : (
                    initialPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        currentUserId={currentUserId}
                      />
                    ))
                  )}
                </div>
              )}

              {activeTab === "about" && (
                <AboutTab
                  user={{
                    program: user.program_name,
                    university: user.university_name,
                    location:
                      user.country_name && user.city_name
                        ? `${user.city_name}, ${user.country_name}`
                        : user.country_name || user.city_name,
                    year: user.academic_year,
                    bio: user.bio,
                  }}
                />
              )}

              {activeTab === "activity" && <ActivityTab />}
            </div>
          </div>

          {/* Modals */}
          <FollowListModal
            isOpen={followingModalOpen}
            onClose={() => setFollowingModalOpen(false)}
            userId={user.id}
            type="following"
          />

          <FollowListModal
            isOpen={followersModalOpen}
            onClose={() => setFollowersModalOpen(false)}
            userId={user.id}
            type="followers"
          />
        </div>
      </Container>
    </div>
  );
}
