"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Hash, Loader2 } from "lucide-react";
import { PostWithAuthor } from "@/types/social";

interface TrendingTopic {
  tag: string;
  count: number;
}

export default function TrendingTopics() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrendingTopics();
  }, []);

  const loadTrendingTopics = async () => {
    setLoading(true);

    try {
      // TODO: Create API endpoint for trending tags
      // For now, fetch from posts and extract hashtags client-side
      const response = await fetch("/api/feed?type=trending&limit=100", {
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        const posts = data.data || [];

        // Extract hashtags from posts
        const tagCounts: Record<string, number> = {};

        posts.forEach((post: PostWithAuthor) => {
          const hashtags = post.content.match(/#\w+/g) || [];
          hashtags.forEach((tag: string) => {
            const normalizedTag = tag.toLowerCase();
            tagCounts[normalizedTag] = (tagCounts[normalizedTag] || 0) + 1;
          });
        });

        // Convert to array and sort by count
        const sortedTopics = Object.entries(tagCounts)
          .map(([tag, count]) => ({ tag, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        setTopics(sortedTopics);
      }
    } catch (error) {
      console.error("Error loading trending topics:", error);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-scholarfrik-primary mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Trending Topics
        </h3>
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-scholarfrik-accent" />
        </div>
      </div>
    );
  }

  if (topics.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-scholarfrik-primary mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Trending Topics
        </h3>
        <div className="text-center py-8">
          <Hash className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">No trending topics yet</p>
          <p className="text-xs text-gray-500 mt-1">
            Use #hashtags in your posts!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-scholarfrik-primary mb-4 flex items-center">
        <TrendingUp className="h-5 w-5 mr-2 text-scholarfrik-accent" />
        Trending Topics
      </h3>
      <div className="space-y-3">
        {topics.map((topic, index) => (
          <button
            key={topic.tag}
            onClick={() => {
              // TODO: Filter posts by hashtag
              console.log("Filter by:", topic.tag);
            }}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <span className="text-gray-400 group-hover:text-scholarfrik-accent transition-colors">
                {index + 1}
              </span>
              <span className="text-scholarfrik-accent font-medium group-hover:underline">
                {topic.tag}
              </span>
            </div>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full group-hover:bg-scholarfrik-accent/10">
              {topic.count} {topic.count === 1 ? "post" : "posts"}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={loadTrendingTopics}
        className="w-full mt-4 py-2 text-sm text-scholarfrik-accent hover:bg-scholarfrik-accent/5 rounded-lg transition-colors"
      >
        Refresh
      </button>
    </div>
  );
}
