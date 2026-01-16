"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { followUser, unfollowUser } from "@/actions/social";
import { compressImage, validateFile, isImageFile } from "@/lib/image-utils";
import { generateUsername } from "@/lib/username-utils";
import {
  Edit,
  Camera,
  MessageCircle,
  Loader2,
  Share2,
  Settings,
  CheckCircle2,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";

interface Achievement {
  title: string;
  description?: string;
  icon?: string;
}

interface ProfileUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  username?: string | null;
  profile_picture_url: string | null;
  cover_picture_url?: string | null;
  bio?: string;
  program_name?: string;
  university_name?: string;
  country_name?: string;
  city_name?: string;
  academic_year?: string;
  created_at: Date;
  achievements?: Achievement[];
  website?: string;
}

interface ProfileStats {
  posts_count: number;
  following_count: number;
  followers_count: number;
  mutual_connections?: number;
}

interface ProfileHeaderProps {
  user: ProfileUser;
  stats: ProfileStats;
  isOwnProfile: boolean;
  isFollowing?: boolean;
  onFollowingClick: () => void;
  onFollowersClick: () => void;
  onFollowChange?: () => void;
  onEditClick?: () => void;
  onProfileUpdate?: () => void;
  onMessageClick?: () => void;
}

// Helper function to format numbers (1.5K, 1.2K, etc.)
function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num.toString();
}

export default function ProfileHeader({
  user,
  stats,
  isOwnProfile,
  isFollowing: initialFollowing = false,
  onFollowingClick,
  onFollowersClick,
  onFollowChange,
  onEditClick,
  onProfileUpdate,
  onMessageClick,
}: Readonly<ProfileHeaderProps>) {
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);
  const [uploadingProfilePic, setUploadingProfilePic] = useState(false);
  const [uploadingCoverPic, setUploadingCoverPic] = useState(false);
  const profilePictureInputRef = useRef<HTMLInputElement>(null);
  const coverPictureInputRef = useRef<HTMLInputElement>(null);

  const handleFollow = async () => {
    if (loading) return;
    setLoading(true);

    // Optimistic update
    const newFollowState = !isFollowing;
    setIsFollowing(newFollowState);

    const result = newFollowState
      ? await followUser(user.id)
      : await unfollowUser(user.id);

    if (result.success) {
      onFollowChange?.();
    } else {
      // Revert on error
      setIsFollowing(!newFollowState);
      alert(result.error);
    }

    setLoading(false);
  };

  const handleProfilePictureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      alert(validation.error || "Invalid file");
      return;
    }

    setUploadingProfilePic(true);

    try {
      let fileToUpload = file;
      if (isImageFile(file)) {
        try {
          const compressed = await compressImage(file, {
            maxWidth: 800,
            maxHeight: 800,
            quality: 0.85,
            maxSizeMB: 2,
          });
          fileToUpload = new File([compressed], file.name, {
            type: compressed.type,
          });
        } catch (err) {
          console.warn("Failed to compress image, uploading original:", err);
        }
      }

      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("type", "profile");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await response.json();

      const updateResponse = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profilePicture: data.url,
        }),
      });

      if (!updateResponse.ok) {
        throw new Error("Failed to update profile");
      }

      onProfileUpdate?.();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to upload");
    } finally {
      setUploadingProfilePic(false);
      if (profilePictureInputRef.current) {
        profilePictureInputRef.current.value = "";
      }
    }
  };

  const handleCoverPictureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      alert(validation.error || "Invalid file");
      return;
    }

    setUploadingCoverPic(true);

    try {
      let fileToUpload = file;
      if (isImageFile(file)) {
        try {
          const compressed = await compressImage(file, {
            maxWidth: 1920,
            maxHeight: 1080,
            quality: 0.85,
            maxSizeMB: 2,
          });
          fileToUpload = new File([compressed], file.name, {
            type: compressed.type,
          });
        } catch (err) {
          console.warn("Failed to compress image, uploading original:", err);
        }
      }

      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("type", "cover");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await response.json();

      const updateResponse = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          coverPicture: data.url,
        }),
      });

      if (!updateResponse.ok) {
        throw new Error("Failed to update profile");
      }

      onProfileUpdate?.();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to upload");
    } finally {
      setUploadingCoverPic(false);
      if (coverPictureInputRef.current) {
        coverPictureInputRef.current.value = "";
      }
    }
  };

  // Use username from database or generate fallback
  const displayUsername = user.username || generateUsername(user.first_name);

  return (
    <div className="w-full overflow-hidden">
      {/* Cover Photo */}
      <div className="relative w-full h-40 sm:h-48 bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary group">
        {user.cover_picture_url && (
          <Image
            src={user.cover_picture_url}
            alt="Cover"
            fill
            className="object-cover"
          />
        )}
        {/* Top Icons - Back on Left, Share and Settings on Right */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <button
            onClick={() => router.back()}
            className="p-2 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <div className="flex items-center space-x-2">
            <button
              className="p-2 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors"
              aria-label="Share profile"
            >
              <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            {isOwnProfile && (
              <button
                className="p-2 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors"
                aria-label="Settings"
              >
                <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            )}
          </div>
        </div>
        {/* Edit Cover Photo Overlay - Only for own profile */}
        {isOwnProfile && (
          <>
            <input
              ref={coverPictureInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverPictureUpload}
              className="hidden"
              disabled={uploadingCoverPic}
            />
            <button
              onClick={() => coverPictureInputRef.current?.click()}
              disabled={uploadingCoverPic}
              className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer disabled:opacity-50"
              aria-label="Edit cover photo"
            >
              <div className="flex flex-col items-center space-y-2 text-white">
                <div className="p-3 bg-black/50 rounded-full">
                  {uploadingCoverPic ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Camera className="h-5 w-5" />
                  )}
                </div>
                <span className="text-sm font-medium">
                  {uploadingCoverPic ? "Uploading..." : "Edit cover photo"}
                </span>
              </div>
            </button>
          </>
        )}
      </div>

      {/* Profile Content */}
      <div className="w-full px-4 sm:px-6 pb-4 sm:pb-6 bg-white">
        {/* Avatar & Action Button */}
        <div className="flex items-end justify-between -mt-16 sm:-mt-20 mb-3 sm:mb-4">
          {/* Avatar */}
          <div className="relative group/avatar">
            <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-white p-1 shadow-lg">
              <div className="h-full w-full rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-bold text-xl sm:text-3xl overflow-hidden relative">
                {user.profile_picture_url ? (
                  <Image
                    src={user.profile_picture_url}
                    alt={`${user.first_name} ${user.last_name}`}
                    width={128}
                    height={128}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <span>
                    {user.first_name[0]}
                    {user.last_name[0]}
                  </span>
                )}
                {/* Edit Profile Picture Overlay - Only for own profile */}
                {isOwnProfile && (
                  <>
                    <input
                      ref={profilePictureInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePictureUpload}
                      className="hidden"
                      disabled={uploadingProfilePic}
                    />
                    <button
                      onClick={() => profilePictureInputRef.current?.click()}
                      disabled={uploadingProfilePic}
                      className="absolute inset-0 bg-black/0 group-hover/avatar:bg-black/50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 cursor-pointer rounded-full disabled:opacity-50"
                      aria-label="Edit profile picture"
                    >
                      <div className="p-2 bg-black/50 rounded-full">
                        {uploadingProfilePic ? (
                          <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 text-white animate-spin" />
                        ) : (
                          <Camera className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        )}
                      </div>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Name, Verification, & Username */}
        <div className="mb-3 sm:mb-4">
          <div className="flex items-center space-x-2 mb-1">
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900">
              {user.first_name} {user.last_name}
            </h1>
            {/* Verification Badge - You can add verification logic later */}
            <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-scholarfrik-accent fill-current" />
          </div>
          <p className="text-xs sm:text-sm text-gray-500">@{displayUsername}</p>
        </div>

        {/* Stats - 3 Columns */}
        <div className="flex items-center justify-around sm:justify-start sm:space-x-6 py-3 sm:py-4 border-y border-gray-200 mb-3 sm:mb-4">
          <div className="text-center flex-1 sm:flex-none">
            <div className="font-bold text-base sm:text-lg text-gray-900">
              {stats.posts_count || 0}
            </div>
            <div className="text-xs sm:text-xs text-gray-600 mt-0.5">
              Rating
            </div>
          </div>

          <button
            onClick={onFollowersClick}
            className="text-center flex-1 sm:flex-none hover:bg-gray-50 px-2 sm:px-3 py-1 rounded transition-colors"
          >
            <div className="font-bold text-base sm:text-lg text-gray-900">
              {formatNumber(stats.followers_count)}
            </div>
            <div className="text-xs sm:text-xs text-gray-600 mt-0.5">
              Followers
            </div>
          </button>

          <button
            onClick={onFollowingClick}
            className="text-center flex-1 sm:flex-none hover:bg-gray-50 px-2 sm:px-3 py-1 rounded transition-colors"
          >
            <div className="font-bold text-base sm:text-lg text-gray-900">
              {formatNumber(stats.following_count)}
            </div>
            <div className="text-xs sm:text-xs text-gray-600 mt-0.5">
              Following
            </div>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
          {isOwnProfile ? (
            <>
              <button
                onClick={onEditClick}
                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-scholarfrik-accent text-white rounded-lg sm:rounded-full font-semibold hover:bg-scholarfrik-accent/90 transition-all duration-300 cursor-pointer"
              >
                <Edit className="h-4 w-4 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">Edit profile</span>
              </button>
              <button
                className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white border-2 border-gray-300 text-scholarfrik-accent rounded-lg sm:rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 cursor-pointer"
                aria-label="Insights"
              >
                <TrendingUp className="h-4 w-4 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">Insights</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleFollow}
                disabled={loading}
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-full font-semibold transition-all duration-300 text-sm sm:text-base ${
                  isFollowing
                    ? "bg-gray-200 text-gray-800 cursor-pointer hover:bg-red-50 hover:text-red-600 hover:border-red-200 border border-gray-300"
                    : "bg-scholarfrik-accent text-white hover:bg-scholarfrik-accent/90"
                } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {(() => {
                  if (loading) return "Loading...";
                  if (isFollowing) return "Following";
                  return "Follow";
                })()}
              </button>
              <button
                onClick={onMessageClick}
                className="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 border-2 cursor-pointer border-gray-300 text-gray-700 rounded-lg sm:rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 text-sm sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Message</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
