"use client";

import { useState, useEffect } from "react";
import LeftSidebar from "@/components/social/LeftSidebar";
import StudentSearch from "@/components/social/StudentSearch";
import ColleaguesSidebar from "@/components/social/ColleaguesSidebar";
import SuggestedPagesSidebar from "@/components/social/SuggestedPagesSidebar";
import HashtagsSidebar from "@/components/social/HashtagsSidebar";
import MobileBottomNav from "@/components/social/MobileBottomNav";
import { PageWithFollowedAt } from "@/types/social";

export default function DiscoverSearchClient() {
  const [communities, setCommunities] = useState<PageWithFollowedAt[]>([]);

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const res = await fetch("/api/pages/user-following?limit=5");
        if (res.ok) {
          const data = await res.json();
          setCommunities(data.pages || []);
        }
      } catch (e) {
        console.error("Error fetching communities:", e);
      }
    };
    fetchCommunities();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 lg:py-6">
        <div className="flex gap-3 sm:gap-4 lg:gap-6">
          <LeftSidebar communities={communities} />
          <main className="flex-1 min-w-0 max-w-2xl mx-auto lg:mx-0 w-full">
            <StudentSearch initialType="suggested" />
          </main>
          <aside className="hidden xl:block w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-6">
              <ColleaguesSidebar />
              <HashtagsSidebar />
              <SuggestedPagesSidebar />
            </div>
          </aside>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
