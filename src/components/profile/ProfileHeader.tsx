"use client";

import { useState } from "react";
import Image from "next/image";
import { followUser, unfollowUser } from "@/actions/social";
import {
  MapPin,
  Calendar,
  GraduationCap,
  Building2,
  Award,
  Link as LinkIcon,
  Edit,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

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
  profile_picture_url: string | null;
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
}

export default function ProfileHeader({
  user,
  stats,
  isOwnProfile,
  isFollowing: initialFollowing = false,
  onFollowingClick,
  onFollowersClick,
  onFollowChange,
}: Readonly<ProfileHeaderProps>) {
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Cover Photo - Optional future feature */}
      <div className="h-32 bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary"></div>

      {/* Profile Content */}
      <div className="px-6 pb-6">
        {/* Avatar & Action Button */}
        <div className="flex items-end justify-between -mt-16 mb-4">
          {/* Avatar */}
          <div className="relative">
            <div className="h-32 w-32 rounded-full bg-white p-1 shadow-lg">
              <div className="h-full w-full rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-bold text-3xl overflow-hidden">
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
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mb-4">
            {isOwnProfile ? (
              <button className="flex items-center space-x-2 px-6 py-2 border-2 border-scholarfrik-accent text-scholarfrik-accent rounded-full font-semibold hover:bg-scholarfrik-accent/10 transition-all duration-300">
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                onClick={handleFollow}
                disabled={loading}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  isFollowing
                    ? "bg-gray-200 text-gray-800 hover:bg-red-50 hover:text-red-600 hover:border-red-200 border border-gray-300"
                    : "bg-scholarfrik-accent text-white hover:bg-scholarfrik-accent/90"
                } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {(() => {
                  if (loading) return "Loading...";
                  if (isFollowing) return "Following";
                  return "Follow";
                })()}
              </button>
            )}
          </div>
        </div>

        {/* Name & Username */}
        <div className="mb-3">
          <h1 className="text-2xl font-bold text-scholarfrik-primary">
            {user.first_name} {user.last_name}
          </h1>
          <p className="text-gray-600">@{user.email.split("@")[0]}</p>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="text-gray-800 mb-3 leading-relaxed">{user.bio}</p>
        )}

        {/* Academic Info */}
        <div className="space-y-2 mb-3">
          {user.program_name && (
            <div className="flex items-center text-gray-600 text-sm">
              <GraduationCap className="h-4 w-4 mr-2 text-scholarfrik-accent" />
              <span>{user.program_name}</span>
              {user.academic_year && (
                <span className="ml-2 text-gray-500">
                  • Year {user.academic_year}
                </span>
              )}
            </div>
          )}

          {user.university_name && (
            <div className="flex items-center text-gray-600 text-sm">
              <Building2 className="h-4 w-4 mr-2 text-scholarfrik-accent" />
              <span>{user.university_name}</span>
            </div>
          )}

          {(user.city_name || user.country_name) && (
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="h-4 w-4 mr-2 text-scholarfrik-accent" />
              <span>
                {[user.city_name, user.country_name].filter(Boolean).join(", ")}
              </span>
            </div>
          )}

          {user.website && (
            <div className="flex items-center text-gray-600 text-sm">
              <LinkIcon className="h-4 w-4 mr-2 text-scholarfrik-accent" />
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-scholarfrik-accent hover:underline"
              >
                {user.website}
              </a>
            </div>
          )}

          <div className="flex items-center text-gray-600 text-sm">
            <Calendar className="h-4 w-4 mr-2 text-scholarfrik-accent" />
            <span>
              Joined{" "}
              {formatDistanceToNow(new Date(user.created_at), {
                addSuffix: true,
              })}
            </span>
          </div>
        </div>

        {/* Achievements */}
        {user.achievements && user.achievements.length > 0 && (
          <div className="mb-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
            <div className="flex items-center mb-2">
              <Award className="h-5 w-5 text-yellow-600 mr-2" />
              <h3 className="font-semibold text-gray-800">
                Academic Achievements
              </h3>
            </div>
            <div className="space-y-1">
              {user.achievements.slice(0, 3).map((achievement) => (
                <div
                  key={achievement.title}
                  className="flex items-start space-x-2"
                >
                  <span className="text-yellow-600 mt-0.5">
                    {achievement.icon || "🏆"}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">
                      {achievement.title}
                    </p>
                    {achievement.description && (
                      <p className="text-xs text-gray-600">
                        {achievement.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {user.achievements.length > 3 && (
              <button className="text-xs text-scholarfrik-accent hover:underline mt-2">
                View all {user.achievements.length} achievements →
              </button>
            )}
          </div>
        )}

        {/* Mutual Connections */}
        {!isOwnProfile &&
          stats.mutual_connections &&
          stats.mutual_connections > 0 && (
            <div className="mb-4 text-sm text-gray-600">
              <span className="font-medium text-gray-800">
                {stats.mutual_connections}
              </span>{" "}
              mutual{" "}
              {stats.mutual_connections === 1 ? "connection" : "connections"}
            </div>
          )}

        {/* Stats */}
        <div className="flex items-center space-x-6 pt-3 border-t border-gray-200">
          <div className="text-center">
            <div className="font-bold text-lg text-scholarfrik-primary">
              {stats.posts_count}
            </div>
            <div className="text-xs text-gray-600">Posts</div>
          </div>

          <button
            onClick={onFollowingClick}
            className="text-center hover:bg-gray-50 px-3 py-1 rounded transition-colors"
          >
            <div className="font-bold text-lg text-scholarfrik-primary">
              {stats.following_count}
            </div>
            <div className="text-xs text-gray-600">Following</div>
          </button>

          <button
            onClick={onFollowersClick}
            className="text-center hover:bg-gray-50 px-3 py-1 rounded transition-colors"
          >
            <div className="font-bold text-lg text-scholarfrik-primary">
              {stats.followers_count}
            </div>
            <div className="text-xs text-gray-600">Followers</div>
          </button>
        </div>
      </div>
    </div>
  );
}
