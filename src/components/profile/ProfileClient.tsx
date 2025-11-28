"use client";

import { useState } from "react";
import Container from "@/components/shared/Container";
import ProfileHeader from "./ProfileHeader";
import FollowListModal from "./FollowListModal";
import PostCard from "../social/PostCard";
import { PostWithAuthor } from "@/types/social";
import { FileText, MessageSquare, Heart, User } from "lucide-react";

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

type ProfileTab = "posts" | "replies" | "likes" | "about";

export default function ProfileClient({
  user,
  stats: initialStats,
  isOwnProfile,
  isFollowing: initialFollowing,
  initialPosts,
  currentUserId,
}: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [followingModalOpen, setFollowingModalOpen] = useState(false);
  const [followersModalOpen, setFollowersModalOpen] = useState(false);
  const [stats, setStats] = useState(initialStats);
  const [isFollowing, setIsFollowing] = useState(initialFollowing);

  const tabs = [
    {
      id: "posts" as ProfileTab,
      label: "Posts",
      icon: FileText,
      count: stats.posts_count,
    },
    {
      id: "replies" as ProfileTab,
      label: "Replies",
      icon: MessageSquare,
      count: 0,
    },
    {
      id: "likes" as ProfileTab,
      label: "Likes",
      icon: Heart,
      count: 0,
    },
    {
      id: "about" as ProfileTab,
      label: "About",
      icon: User,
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
          />

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-6 py-4 flex items-center justify-center space-x-2 transition-all duration-300 border-b-2 ${
                      isActive
                        ? "border-scholarfrik-accent text-scholarfrik-accent bg-scholarfrik-accent/5"
                        : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-scholarfrik-primary"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-semibold">{tab.label}</span>
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === "posts" && (
                <div className="space-y-6">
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
                          onClick={() => (window.location.href = "/discover")}
                          className="mt-4 px-6 py-2 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors"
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

              {activeTab === "replies" && (
                <div className="text-center py-12">
                  <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Replies coming soon</p>
                </div>
              )}

              {activeTab === "likes" && (
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Liked posts coming soon</p>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-scholarfrik-primary mb-3">
                      About
                    </h3>
                    <div className="space-y-3 text-gray-700">
                      {user.bio && (
                        <p className="leading-relaxed">{user.bio}</p>
                      )}

                      <div className="grid grid-cols-2 gap-4 pt-4">
                        {user.program_name && (
                          <div>
                            <p className="text-xs text-gray-500 mb-1">
                              Program
                            </p>
                            <p className="font-medium">{user.program_name}</p>
                          </div>
                        )}
                        {user.university_name && (
                          <div>
                            <p className="text-xs text-gray-500 mb-1">
                              University
                            </p>
                            <p className="font-medium">
                              {user.university_name}
                            </p>
                          </div>
                        )}
                        {user.academic_year && (
                          <div>
                            <p className="text-xs text-gray-500 mb-1">
                              Academic Year
                            </p>
                            <p className="font-medium">
                              Year {user.academic_year}
                            </p>
                          </div>
                        )}
                        {(user.city_name || user.country_name) && (
                          <div>
                            <p className="text-xs text-gray-500 mb-1">
                              Location
                            </p>
                            <p className="font-medium">
                              {[user.city_name, user.country_name]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Academic Background - Future */}
                  <div>
                    <h3 className="text-lg font-bold text-scholarfrik-primary mb-3">
                      Academic Background
                    </h3>
                    <p className="text-sm text-gray-600">
                      Full academic history coming soon
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Following Modal */}
      <FollowListModal
        isOpen={followingModalOpen}
        onClose={() => setFollowingModalOpen(false)}
        userId={user.id}
        type="following"
      />

      {/* Followers Modal */}
      <FollowListModal
        isOpen={followersModalOpen}
        onClose={() => setFollowersModalOpen(false)}
        userId={user.id}
        type="followers"
      />
    </div>
  );
}
