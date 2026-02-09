"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { FileText, Calendar, MessageCircle, LogOut } from "lucide-react";
import { PageWithFollowedAt } from "@/types/social";
import { generateUsername } from "@/lib/username-utils";

interface LeftSidebarProps {
  readonly communities?: PageWithFollowedAt[];
}

export default function LeftSidebar({ communities = [] }: LeftSidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const user = session?.user;
  const [username, setUsername] = useState<string | null>(null);

  // Fetch username from database
  useEffect(() => {
    const fetchUsername = async () => {
      if (!session?.user?.id) return;

      try {
        const response = await fetch("/api/user/profile");
        if (response.ok) {
          const data = await response.json();
          setUsername(data.user?.username || null);
        }
      } catch (error) {
        console.error("Error fetching username:", error);
      }
    };

    fetchUsername();
  }, [session?.user?.id]);

  // Get display username with fallback
  const getDisplayUsername = () => {
    // Use database username if available
    if (username) return `@${username}`;

    // Fallback to generated username from name
    if (!user?.name) return "@Schola";

    // Extract first name from full name
    const firstName = user.name.trim().split(/\s+/)[0];
    if (!firstName) return "@Schola";

    // Use generateUsername utility
    return `@${generateUsername(firstName)}`;
  };

  const navItems = [
    {
      id: "posts",
      label: "Posts",
      icon: FileText,
      href: "/posts",
    },
    {
      id: "events",
      label: "Events",
      icon: Calendar,
      href: "/posts?tab=events",
    },
    {
      id: "messages",
      label: "Messages",
      icon: MessageCircle,
      href: "/messages",
      isExternal: true,
    },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-20 space-y-4 lg:space-y-6">
        {/* Profile Tile */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <Link
            href={`/profile/${user?.id || ""}`}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <div className="h-12 w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden">
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user?.name || "User"}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
              ) : (
                <span className="text-lg">
                  {user?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2) || "U"}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">
                {user?.name || "User"}
              </p>
              <p className="text-sm text-gray-500 truncate">
                {getDisplayUsername()}
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <ul className="space-y-1 p-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              let isActive: boolean;
              if (item.isExternal) {
                isActive = pathname === "/messages" || pathname?.startsWith("/messages/");
              } else if (item.id === "events") {
                isActive = pathname === "/posts" && searchParams.get("tab") === "events";
              } else if (item.id === "posts") {
                isActive = pathname === "/posts" && searchParams.get("tab") !== "events";
              } else {
                isActive = pathname === item.href;
              }
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-scholarfrik-accent/10 text-scholarfrik-accent font-semibold"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Communities You Join */}
        {communities.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">
                Communities You Join
              </h3>
            </div>
            <ul className="p-2 space-y-1">
              {communities.slice(0, 5).map((community) => (
                <li key={community.id}>
                  <Link
                    href={`/pages/${community.id}`}
                    className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="h-8 w-8 rounded-full bg-scholarfrik-secondary flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden">
                      {community.profile_picture_url ? (
                        <Image
                          src={community.profile_picture_url}
                          alt={community.name}
                          width={32}
                          height={32}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-xs">
                          {community.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()
                            .slice(0, 2)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {community.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {community.followers_count} members
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
