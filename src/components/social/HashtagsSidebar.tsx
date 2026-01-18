"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Hash } from "lucide-react";
import { SidebarCardSkeleton } from "@/components/ui/skeleton";

interface Hashtag {
  tag: string;
  post_count: number;
}

export default function HashtagsSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [loading, setLoading] = useState(true);
  const currentHashtag = searchParams.get("hashtag");

  useEffect(() => {
    fetchHashtags();
  }, []);

  const fetchHashtags = async () => {
    try {
      const response = await fetch("/api/hashtags/trending?limit=10");
      if (!response.ok) {
        console.error("Failed to fetch hashtags:", await response.text());
        return;
      }

      const data = await response.json();
      if (data.success) {
        setHashtags(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching hashtags:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleHashtagClick = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (currentHashtag === tag) {
      // If clicking the same hashtag, remove the filter
      params.delete("hashtag");
    } else {
      // Set the hashtag filter
      params.set("hashtag", tag);
    }
    router.push(`/discover?${params.toString()}`);
  };

  if (loading) {
    return <SidebarCardSkeleton title items={5} />;
  }

  if (hashtags.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Hash className="h-5 w-5 text-scholarfrik-accent" />
          <h3 className="font-semibold text-gray-900">Trending Hashtags</h3>
        </div>
        <p className="text-sm text-gray-500">
          No trending hashtags yet. Start using hashtags in your posts!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Hash className="h-5 w-5 text-scholarfrik-accent" />
          <h3 className="font-semibold text-gray-900">Trending Hashtags</h3>
        </div>
      </div>
      <ul className="p-2 space-y-1">
        {hashtags.map((hashtag) => {
          const isActive = currentHashtag === hashtag.tag;
          return (
            <li key={hashtag.tag}>
              <button
                onClick={() => handleHashtagClick(hashtag.tag)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors text-left ${
                  isActive
                    ? "bg-scholarfrik-accent/10 text-scholarfrik-accent font-semibold"
                    : "hover:bg-gray-100 text-gray-700"
                } cursor-pointer`}
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <Hash className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm truncate">#{hashtag.tag}</span>
                </div>
                <span
                  className={`text-xs flex-shrink-0 ml-2 ${
                    isActive ? "text-scholarfrik-accent" : "text-gray-500"
                  }`}
                >
                  {hashtag.post_count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
