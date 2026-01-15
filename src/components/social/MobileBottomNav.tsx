"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Home, Users, MessageCircle, User } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const currentTab = searchParams.get("tab") || "feed";
  const userId = session?.user?.id;

  const navItems = [
    {
      id: "feed",
      label: "Feed",
      icon: Home,
      href: "/discover?tab=feed",
      isActive: pathname === "/discover" && currentTab === "feed",
    },
    {
      id: "following",
      label: "Following",
      icon: Users,
      href: "/discover?tab=following",
      isActive: pathname === "/discover" && currentTab === "following",
    },
    {
      id: "messages",
      label: "Messages",
      icon: MessageCircle,
      href: "/messages",
      isActive: pathname === "/messages" || pathname?.startsWith("/messages/"),
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
      href: userId ? `/profile/${userId}` : "/dashboard",
      isActive:
        pathname === `/profile/${userId}` ||
        pathname === "/dashboard" ||
        pathname === "/profile",
    },
  ];

  // Show on mobile for authenticated users on relevant pages
  if (!session || pathname === "/" || pathname?.startsWith("/login") || pathname?.startsWith("/signup")) {
    return null;
  }

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors min-w-0 ${
                item.isActive
                  ? "text-scholarfrik-accent"
                  : "text-gray-500"
              }`}
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1" />
              <span className="text-[10px] sm:text-xs font-medium truncate w-full text-center">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
