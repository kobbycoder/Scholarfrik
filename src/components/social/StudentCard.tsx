"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { followUser, unfollowUser } from "@/actions/social";
import {
  MapPin,
  GraduationCap,
  Building2,
  UserPlus,
  UserCheck,
} from "lucide-react";

interface StudentCardProps {
  student: {
    id: string;
    first_name: string;
    last_name: string;
    username?: string | null;
    profile_picture_url: string | null;
    email: string;
    program_name?: string;
    university_name?: string;
    country_name?: string;
    city_name?: string;
    mutual_connections_count?: number;
    match_reason?: string;
  };
  currentUserId?: string;
  isFollowing?: boolean;
  onFollowChange?: () => void;
}

export default function StudentCard({
  student,
  currentUserId,
  isFollowing: initialFollowing = false,
  onFollowChange,
}: StudentCardProps) {
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);

  const handleFollow = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    if (loading) return;

    setLoading(true);

    // Optimistic update
    const newFollowState = !isFollowing;
    setIsFollowing(newFollowState);

    const result = newFollowState
      ? await followUser(student.id)
      : await unfollowUser(student.id);

    if (!result.success) {
      // Revert on error
      setIsFollowing(!newFollowState);
      alert(result.error);
    } else {
      onFollowChange?.();
    }

    setLoading(false);
  };

  // Get match reason badge
  const getMatchReasonBadge = () => {
    if (!student.match_reason) return null;

    const badges: Record<string, { label: string; color: string }> = {
      same_program: {
        label: "Same Program",
        color: "bg-blue-100 text-blue-700",
      },
      same_university: {
        label: "Same University",
        color: "bg-purple-100 text-purple-700",
      },
      same_location: {
        label: "Same Location",
        color: "bg-green-100 text-green-700",
      },
    };

    const badge = badges[student.match_reason];
    if (!badge) return null;

    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}
      >
        {badge.label}
      </span>
    );
  };

  return (
    <Link href={`/profile/${student.id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-scholarfrik-accent/50 transition-all duration-300 cursor-pointer">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="h-16 w-16 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold text-xl ring-2 ring-scholarfrik-accent/20 overflow-hidden">
              {student.profile_picture_url ? (
                <Image
                  src={student.profile_picture_url}
                  alt={`${student.first_name} ${student.last_name}`}
                  width={64}
                  height={64}
                  className="rounded-full w-full h-full object-cover"
                />
              ) : (
                <span>
                  {student.first_name[0]}
                  {student.last_name[0]}
                </span>
              )}
            </div>
          </div>

          {/* Student Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-scholarfrik-primary truncate">
                  {student.first_name} {student.last_name}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {student.username || student.first_name + "Schola"}
                </p>
              </div>

              {/* Follow Button - Don't show for own profile */}
              {currentUserId && currentUserId !== student.id && (
                <button
                  onClick={handleFollow}
                  disabled={loading}
                  className={`ml-3 flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    isFollowing
                      ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      : "bg-scholarfrik-accent text-white hover:bg-scholarfrik-accent/90"
                  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isFollowing ? (
                    <>
                      <UserCheck className="h-4 w-4" />
                      <span>Unfollow</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>Follow</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Match Reason Badge */}
            {getMatchReasonBadge() && (
              <div className="mb-3">{getMatchReasonBadge()}</div>
            )}

            {/* Academic Info */}
            <div className="space-y-2">
              {student.program_name && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <GraduationCap className="h-4 w-4 text-scholarfrik-accent flex-shrink-0" />
                  <span className="truncate">{student.program_name}</span>
                </div>
              )}

              {student.university_name && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Building2 className="h-4 w-4 text-scholarfrik-accent flex-shrink-0" />
                  <span className="truncate">{student.university_name}</span>
                </div>
              )}

              {(student.city_name || student.country_name) && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 text-scholarfrik-accent flex-shrink-0" />
                  <span className="truncate">
                    {[student.city_name, student.country_name]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>
              )}
            </div>

            {/* Mutual Connections */}
            {student.mutual_connections_count !== undefined &&
              student.mutual_connections_count > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    {student.mutual_connections_count} mutual{" "}
                    {student.mutual_connections_count === 1
                      ? "connection"
                      : "connections"}
                  </p>
                </div>
              )}
          </div>
        </div>
      </div>
    </Link>
  );
}
