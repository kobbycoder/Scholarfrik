"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Search, Loader2, Users } from "lucide-react";
import BaseModal from "@/components/modal/BaseModal";
import StudentCard from "../social/StudentCard";

interface User {
  id: string;
  first_name: string;
  last_name: string;
  profile_picture_url: string | null;
  email: string;
  program_name?: string;
  university_name?: string;
  country_name?: string;
  city_name?: string;
  is_following_by_current_user?: boolean;
  username?: string | null;
}

interface FollowListModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly userId: string;
  readonly type: "following" | "followers";
}

export default function FollowListModal({
  isOpen,
  onClose,
  userId,
  type,
}: FollowListModalProps) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // Load users when modal opens
  useEffect(() => {
    if (isOpen && userId) {
      loadUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, userId, type]);

  // Filter users based on search
  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      setFilteredUsers(
        users.filter(
          (user) =>
            user.first_name.toLowerCase().includes(query) ||
            user.last_name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query)
        )
      );
    } else {
      setFilteredUsers(users);
    }
  }, [searchQuery, users]);

  const loadUsers = async () => {
    setLoading(true);
    setSearchQuery(""); // Reset search

    try {
      const response = await fetch(`/api/users/${userId}/${type}?limit=100`, {
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        setUsers(data.data || []);
      } else {
        console.error(`Failed to load ${type}`);
      }
    } catch (error) {
      console.error(`Error loading ${type}:`, error);
    }

    setLoading(false);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={type === "following" ? "Following" : "Followers"}
      size="lg"
      showCloseButton={true}
    >
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent outline-none text-sm sm:text-base"
          />
        </div>
        {!loading && (
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {users.length} {users.length === 1 ? "user" : "users"}
          </p>
        )}
      </div>

      {/* Users List */}
      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-scholarfrik-accent" />
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              {searchQuery ? "No users found" : `No ${type} yet`}
            </p>
          </div>
        ) : (
          <>
            {filteredUsers.map((user) => (
              <button
                key={user.id}
                onClick={onClose}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onClose();
                  }
                }}
                className="block w-full text-left"
                type="button"
              >
                <StudentCard
                  student={user}
                  currentUserId={currentUserId}
                  isFollowing={user.is_following_by_current_user || false}
                  onFollowChange={loadUsers}
                />
              </button>
            ))}
          </>
        )}
      </div>
    </BaseModal>
  );
}
