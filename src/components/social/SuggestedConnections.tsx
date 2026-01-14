"use client";

import { useState, useEffect } from "react";
import { Users, UserPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { followUser, searchStudents } from "@/actions/social";
import { SidebarCardSkeleton, Skeleton } from "@/components/ui/skeleton";

interface SuggestedUser {
  id: string;
  first_name: string;
  last_name: string;
  profile_picture_url: string | null;
  email: string;
  program_name?: string;
  university_name?: string;
  match_reason?: string;
}

export default function SuggestedConnections() {
  const [users, setUsers] = useState<SuggestedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [followingStates, setFollowingStates] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    setLoading(true);

    try {
      const result = await searchStudents({
        type: "suggested",
        limit: 5,
      });

      if (result.success && result.data && result.data.data) {
        setUsers(result.data.data);
      } else {
        console.error("Error loading suggestions:", result.error);
        setUsers([]); // Set empty array on error
      }
    } catch (error) {
      console.error("Error loading suggestions:", error);
      setUsers([]); // Set empty array on error
    }

    setLoading(false);
  };

  const handleFollow = async (userId: string) => {
    // Optimistic update
    setFollowingStates((prev) => ({ ...prev, [userId]: true }));

    const result = await followUser(userId);

    if (!result.success) {
      // Revert on error
      setFollowingStates((prev) => ({ ...prev, [userId]: false }));
      alert(result.error);
    } else {
      // Remove from suggestions after following
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <div className="mb-4">
          <Skeleton height={20} width="60%" />
        </div>
        <SidebarCardSkeleton title={false} items={5} />
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <h3 className="text-lg font-bold text-scholarfrik-primary dark:text-scholarfrik-accent mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Suggested Connections
        </h3>
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-2 opacity-50" />
          <p className="text-sm text-gray-600 dark:text-gray-400">No suggestions yet</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            We&apos;ll show you personalized recommendations
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-scholarfrik-primary dark:text-scholarfrik-accent flex items-center">
          <Users className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Suggested for You
        </h3>
        <button
          onClick={loadSuggestions}
          className="text-xs text-scholarfrik-accent hover:underline"
        >
          Refresh
        </button>
      </div>

      <div className="space-y-4">
        {users &&
          users.map((user) => (
            <div
              key={user.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {/* Avatar - Clickable */}
              <Link href={`/profile/${user.id}`} className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold cursor-pointer hover:ring-2 hover:ring-scholarfrik-accent/30 transition-all">
                  {user.profile_picture_url ? (
                    <Image
                      src={user.profile_picture_url}
                      alt={`${user.first_name} ${user.last_name}`}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  ) : (
                    <span>
                      {user.first_name[0]}
                      {user.last_name[0]}
                    </span>
                  )}
                </div>
              </Link>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <Link href={`/profile/${user.id}`} className="block group">
                  <p className="font-semibold text-sm text-scholarfrik-primary dark:text-scholarfrik-accent group-hover:text-scholarfrik-accent transition-colors truncate">
                    {user.first_name} {user.last_name}
                  </p>
                  {user.program_name && (
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                      {user.program_name}
                    </p>
                  )}
                  {user.match_reason && user.match_reason !== "other" && (
                    <p className="text-xs text-scholarfrik-accent mt-1">
                      {user.match_reason === "same_program" && "Same program"}
                      {user.match_reason === "same_university" &&
                        "Same university"}
                      {user.match_reason === "same_location" && "Same location"}
                    </p>
                  )}
                </Link>

                {/* Follow Button */}
                <button
                  onClick={() => handleFollow(user.id)}
                  disabled={followingStates[user.id]}
                  className={`mt-2 w-full px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                    followingStates[user.id]
                      ? "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      : "bg-scholarfrik-accent text-white hover:bg-scholarfrik-accent/90"
                  }`}
                >
                  {followingStates[user.id] ? (
                    "Following"
                  ) : (
                    <>
                      <UserPlus className="h-3 w-3 inline mr-1" />
                      Follow
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* View All Link */}
      <Link
        href="/discover?tab=search"
        className="block mt-4 py-2 text-sm text-center text-scholarfrik-accent hover:bg-scholarfrik-accent/5 rounded-lg transition-colors font-medium"
      >
        Show more suggestions
      </Link>
    </div>
  );
}
