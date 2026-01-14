"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { PagePreview } from "@/types/social";
import { SidebarCardSkeleton } from "@/components/ui/skeleton";

export default function SuggestedPagesSidebar() {
  const [pages, setPages] = useState<PagePreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSuggestedPages();
  }, []);

  const fetchSuggestedPages = async () => {
    try {
      const response = await fetch("/api/pages/suggested?limit=5");
      if (response.ok) {
        const data = await response.json();
        setPages(data.pages || []);
      }
    } catch (error) {
      console.error("Error fetching suggested pages:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <SidebarCardSkeleton title items={5} />;
  }

  if (pages.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Suggested Pages
          </h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          No pages available yet
        </p>
        <Link
          href="/pages/create"
          className="flex items-center justify-center space-x-2 text-sm text-scholarfrik-accent hover:underline"
        >
          <Plus className="h-4 w-4" />
          <span>Create a page</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-scholarfrik-accent" />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Suggested Pages
            </h3>
          </div>
        </div>
      </div>
      <ul className="p-2 space-y-2">
        {pages.map((page) => {
          const initials = page.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

          return (
            <li key={page.id}>
              <Link
                href={`/pages/${page.id}`}
                className="flex items-start space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="h-10 w-10 rounded-full bg-scholarfrik-secondary flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden">
                  {page.profile_picture_url ? (
                    <Image
                      src={page.profile_picture_url}
                      alt={page.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-sm">{initials}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {page.name}
                  </p>
                  {page.description && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                      {page.description}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {page.followers_count} followers
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
        <Link
          href="/pages"
          className="text-sm text-scholarfrik-accent hover:underline"
        >
          See all pages
        </Link>
      </div>
    </div>
  );
}
