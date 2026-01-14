"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface PostSomethingCardProps {
  onPostClick: () => void;
}

export default function PostSomethingCard({
  onPostClick,
}: PostSomethingCardProps) {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4 mb-4 sm:mb-6">
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* User Avatar */}
        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden">
          {user?.image ? (
            <Image
              src={user.image}
              alt={user?.name || "User"}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          ) : (
            <span className="text-xs sm:text-sm">
              {user?.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2) || "U"}
            </span>
          )}
        </div>

        {/* Input Field */}
        <button
          onClick={onPostClick}
          className="flex-1 text-left px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer text-sm sm:text-base"
        >
          What&apos;s on your mind?
        </button>

        {/* Image Icon */}
        <button
          onClick={onPostClick}
          className="p-2 text-gray-500 dark:text-gray-400 hover:text-scholarfrik-accent hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors cursor-pointer flex-shrink-0"
          aria-label="Add image"
        >
          <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </div>
  );
}
