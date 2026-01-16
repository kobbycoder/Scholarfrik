"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/shared/Container";
import ProfileHeader from "./ProfileHeader";
import FollowListModal from "./FollowListModal";
import PostCard from "../social/PostCard";
import AboutTab from "../dashboard/AboutTab";
import ActivityTab from "../dashboard/ActivityTab";
import EditProfileModal from "../dashboard/EditProfileModal";
import { PostWithAuthor } from "@/types/social";
import { FileText, User, Grid3x3, Trophy } from "lucide-react";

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
  username?: string;
  cover_picture_url?: string | null;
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

type ProfileTab = "posts" | "about" | "activity" | "gallery" | "awards";

export default function ProfileClient({
  user,
  stats: initialStats,
  isOwnProfile,
  isFollowing: initialFollowing,
  initialPosts,
  currentUserId,
}: ProfileClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileTab>("about");
  const [followingModalOpen, setFollowingModalOpen] = useState(false);
  const [followersModalOpen, setFollowersModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [stats, setStats] = useState(initialStats);
  const [isFollowing, setIsFollowing] = useState(initialFollowing);

  const handleProfileUpdate = () => {
    // Refresh the page to show updated profile
    router.refresh();
  };

  const tabs = [
    {
      id: "about" as ProfileTab,
      label: "About",
      icon: User,
    },
    {
      id: "posts" as ProfileTab,
      label: "Posts",
      icon: FileText,
    },
    {
      id: "gallery" as ProfileTab | "gallery",
      label: "",
      icon: Grid3x3,
      iconOnly: true,
    },
    {
      id: "awards" as ProfileTab | "awards",
      label: "",
      icon: Trophy,
      iconOnly: true,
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
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header - Full Width on Mobile, Constrained on Desktop */}
      <div className="w-full">
        <div className="sm:mx-auto sm:w-[90vw] lg:w-[85vw] 2xl:w-[80vw]">
          <ProfileHeader
            user={user}
            stats={stats}
            isOwnProfile={isOwnProfile}
            isFollowing={isFollowing}
            onFollowingClick={() => setFollowingModalOpen(true)}
            onFollowersClick={() => setFollowersModalOpen(true)}
            onFollowChange={handleFollowChange}
            onEditClick={() => setIsEditModalOpen(true)}
            onProfileUpdate={handleProfileUpdate}
            onMessageClick={handleMessageClick}
          />
        </div>
      </div>

      {/* Tab Navigation - Full Width on Mobile, Constrained on Desktop */}
      <div className="w-full bg-white border-b border-gray-200">
        <div className="sm:mx-auto sm:w-[90vw] lg:w-[85vw] 2xl:w-[80vw]">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              const isIconOnly = "iconOnly" in tab && tab.iconOnly;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-2 sm:px-6 py-3 sm:py-4 font-medium transition-all duration-300 flex items-center justify-center space-x-1 sm:space-x-2 cursor-pointer ${
                    isActive
                      ? "text-gray-900 border-b-2 border-gray-900 font-semibold"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {isIconOnly ? (
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  ) : (
                    <>
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 hidden sm:block" />
                      <span className="text-sm sm:text-base">{tab.label}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <Container>
        <div className="w-full bg-white">
          <div className="px-2 sm:px-4 pt-2 sm:pt-6 pb-2 sm:pb-6">
            {activeTab === "about" && (
              <AboutTab
                user={{
                  program: user.program_name || undefined,
                  university: user.university_name || undefined,
                  location:
                    user.city_name && user.country_name
                      ? `${user.city_name}, ${user.country_name}`
                      : user.city_name || user.country_name || undefined,
                  year: user.academic_year || undefined,
                  bio: user.bio || undefined,
                }}
                isOwnProfile={isOwnProfile}
              />
            )}

            {activeTab === "posts" && (
              <div className="space-y-2 sm:space-y-4">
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
                        className="mt-4 px-6 py-2 bg-scholarfrik-accent text-white rounded-full font-medium hover:bg-scholarfrik-accent/90 transition-colors cursor-pointer"
                      >
                        Go to Discover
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

            {activeTab === "gallery" && (
              <div className="text-center py-12">
                <Grid3x3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium mb-2">
                  Gallery coming soon
                </p>
                <p className="text-sm text-gray-500">
                  View photos and media shared by{" "}
                  {isOwnProfile ? "you" : user.first_name}
                </p>
              </div>
            )}

            {activeTab === "awards" && (
              <div className="text-center py-12">
                <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium mb-2">
                  Awards & Achievements
                </p>
                <p className="text-sm text-gray-500">
                  {isOwnProfile
                    ? "Your achievements will appear here"
                    : `${user.first_name}'s achievements will appear here`}
                </p>
              </div>
            )}

            {activeTab === "activity" && <ActivityTab />}
          </div>
        </div>
      </Container>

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

      {/* Edit Profile Modal - Only for own profile */}
      {isOwnProfile && (
        <EditProfileModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          initialData={{
            bio: user.bio,
            websiteUrl: user.website,
            profilePicture: user.profile_picture_url || undefined,
            coverPicture: user.cover_picture_url || undefined,
            username: user.username || undefined,
          }}
          onSuccess={() => {
            setIsEditModalOpen(false);
            handleProfileUpdate();
          }}
        />
      )}
    </div>
  );
}
