"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home, Sparkles, Users } from "lucide-react";
import { PageWithFollowedAt } from "@/types/social";

interface LeftSidebarProps {
  communities?: PageWithFollowedAt[];
}

export default function LeftSidebar({ communities = [] }: LeftSidebarProps) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const user = session?.user;

  // Get current tab from URL
  const currentTab = searchParams.get("tab") || "feed";

  // Generate username from name
  const getUsername = (name: string | null | undefined) => {
    if (!name) return "@user";
    return `@${name.toLowerCase().replace(/\s+/g, "")}`;
  };

  const navItems = [
    {
      id: "feed",
      label: "Feed",
      icon: Home,
      href: "/discover?tab=feed",
    },
    {
      id: "for_you",
      label: "For You",
      icon: Sparkles,
      href: "/discover?tab=for_you",
    },
    {
      id: "following",
      label: "Following",
      icon: Users,
      href: "/discover?tab=following",
    },
  ];

  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-20 space-y-4 lg:space-y-6">
        {/* Profile Tile */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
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
              <p className="font-semibold text-gray-900 dark:text-white truncate">
                {user?.name || "User"}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {getUsername(user?.name)}
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <ul className="space-y-1 p-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-scholarfrik-accent/10 text-scholarfrik-accent font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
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

        {/* Communities You Join */}
        {communities.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Communities You Join
              </h3>
            </div>
            <ul className="p-2 space-y-1">
              {communities.slice(0, 5).map((community) => (
                <li key={community.id}>
                  <Link
                    href={`/pages/${community.id}`}
                    className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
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
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {community.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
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
