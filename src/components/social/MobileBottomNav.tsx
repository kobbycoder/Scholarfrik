"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Home, Sparkles, Users } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "feed";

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

  // Only show on mobile and when on discover page
  if (pathname !== "/discover") {
    return null;
  }

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors min-w-0 ${
                isActive
                  ? "text-scholarfrik-accent"
                  : "text-gray-500 dark:text-gray-400"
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
