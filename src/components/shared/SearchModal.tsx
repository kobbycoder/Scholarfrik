"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, X, ArrowUp, ArrowDown, Users, Check } from "lucide-react";
import { generateUsername } from "@/lib/username-utils";

interface SearchResult {
  individuals: IndividualResult[];
  pages: PageResult[];
  posts: PostResult[];
}

interface IndividualResult {
  id: string;
  first_name: string;
  last_name: string;
  username?: string | null;
  email: string;
  profile_picture_url?: string | null;
  program_name?: string | null;
  university_name?: string | null;
  city_name?: string | null;
}

interface PageResult {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  profile_picture_url?: string | null;
  category?: string | null;
  followers_count: number;
  is_verified: boolean;
}

interface PostResult {
  id: string;
  content: string;
  created_at: string;
  author: {
    id: string;
    first_name: string;
    last_name: string;
    username?: string | null;
    profile_picture_url?: string | null;
  };
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult>({
    individuals: [],
    pages: [],
    posts: [],
  });
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Get all results as a flat array for navigation
  const allResults = [
    ...results.individuals.map((item) => ({
      type: "individual" as const,
      data: item,
    })),
    ...results.pages.map((item) => ({ type: "page" as const, data: item })),
    ...results.posts.map((item) => ({ type: "post" as const, data: item })),
  ];

  // Fetch search results with debouncing
  const fetchResults = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults({ individuals: [], pages: [], posts: [] });
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(searchQuery)}&limit=6`
      );
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setResults(data.data);
          setSelectedIndex(0);
        }
      }
    } catch (error) {
      console.error("Error searching:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchResults(query);
    }, 300);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query, fetchResults]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      setQuery("");
      setResults({ individuals: [], pages: [], posts: [] });
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < allResults.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "Enter" && allResults[selectedIndex]) {
        e.preventDefault();
        handleSelect(allResults[selectedIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, allResults, selectedIndex, onClose]);

  // Scroll selected item into view
  useEffect(() => {
    if (resultsRef.current && allResults.length > 0) {
      const selectedElement = resultsRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      );
      if (selectedElement) {
        selectedElement.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }
  }, [selectedIndex, allResults.length]);

  const handleSelect = (item: {
    type: string;
    data: IndividualResult | PageResult | PostResult;
  }) => {
    if (item.type === "individual") {
      router.push(`/profile/${item.data.id}`);
    } else if (item.type === "page") {
      router.push(`/pages/${item.data.id}`);
    } else if (item.type === "post") {
      router.push(`/posts/${item.data.id}`);
    }
    onClose();
  };

  const formatResultCount = (count: number) => {
    return count > 9 ? "9+" : count.toString();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[5vh] sm:pt-[10vh] md:pt-[15vh] px-2 sm:px-4 pointer-events-none">
        <div
          className="w-full max-w-2xl bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-gray-200 overflow-hidden pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="border-b border-gray-200 p-3 sm:p-4">
            <div className="relative mb-3 sm:mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search profiles, posts, pages..."
                className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 border border-scholarfrik-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent text-sm sm:text-base bg-white"
              />
            </div>

            {/* Navigation Hints */}
            <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500">
              <div className="flex items-center space-x-4 sm:space-x-6">
                <div className="flex items-center space-x-1.5">
                  <div className="flex items-center space-x-1">
                    <ArrowUp className="h-3 w-3 sm:h-4 sm:w-4" />
                    <ArrowDown className="h-3 w-3 sm:h-4 sm:w-4" />
                  </div>
                  <span className="hidden sm:inline">Navigate</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="hidden sm:inline">Select</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px] sm:text-xs">
                    ↵
                  </kbd>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex items-center space-x-1.5 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Close</span>
                <kbd className="hidden sm:inline px-1.5 py-0.5 bg-gray-100 rounded text-[10px] sm:text-xs">
                  esc
                </kbd>
              </button>
            </div>
          </div>

          {/* Results */}
          <div
            ref={resultsRef}
            className="max-h-[50vh] sm:max-h-[60vh] overflow-y-auto"
          >
            {loading ? (
              <div className="p-8 text-center text-gray-500">
                <div className="inline-block h-6 w-6 sm:h-8 sm:w-8 animate-spin rounded-full border-2 border-scholarfrik-accent border-t-transparent"></div>
                <p className="mt-2 text-sm sm:text-base">Searching...</p>
              </div>
            ) : query.trim() && allResults.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p className="text-sm sm:text-base">No results found</p>
              </div>
            ) : !query.trim() ? (
              <div className="p-8 text-center text-gray-500">
                <p className="text-sm sm:text-base">
                  Start typing to search...
                </p>
              </div>
            ) : (
              <div className="p-2 sm:p-4 space-y-4 sm:space-y-6">
                {/* Profiles (individuals) */}
                {results.individuals.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3 px-2 sm:px-3">
                      <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                        Profiles{" "}
                        {formatResultCount(results.individuals.length)}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {results.individuals.map((individual, idx) => {
                        const globalIndex = idx;
                        const isSelected = selectedIndex === globalIndex;
                        return (
                          <div
                            key={individual.id}
                            data-index={globalIndex}
                            onClick={() =>
                              handleSelect({
                                type: "individual",
                                data: individual,
                              })
                            }
                            className={`flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-scholarfrik-accent/10 border border-scholarfrik-accent"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="flex-shrink-0">
                              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                                {individual.profile_picture_url ? (
                                  <Image
                                    src={individual.profile_picture_url}
                                    alt={`${individual.first_name} ${individual.last_name}`}
                                    width={40}
                                    height={40}
                                    className="rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-xs sm:text-sm">
                                    {individual.first_name[0]}
                                    {individual.last_name[0]}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-1.5 sm:space-x-2">
                                <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                                  {individual.first_name} {individual.last_name}
                                </p>
                              </div>
                              <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                                @
                                {individual.username ||
                                  generateUsername(individual.first_name)}
                              </p>
                              {(individual.program_name ||
                                individual.university_name ||
                                individual.city_name) && (
                                <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                                  {[
                                    individual.program_name,
                                    individual.university_name,
                                    individual.city_name,
                                  ]
                                    .filter(Boolean)
                                    .join(" • ")}
                                </p>
                              )}
                            </div>
                            {isSelected && (
                              <Check className="h-4 w-4 sm:h-5 sm:w-5 text-scholarfrik-accent flex-shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pages */}
                {results.pages.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3 px-2 sm:px-3">
                      <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                        Page {formatResultCount(results.pages.length)}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {results.pages.map((page, idx) => {
                        const globalIndex = results.individuals.length + idx;
                        const isSelected = selectedIndex === globalIndex;
                        return (
                          <div
                            key={page.id}
                            data-index={globalIndex}
                            onClick={() =>
                              handleSelect({ type: "page", data: page })
                            }
                            className={`flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-scholarfrik-accent/10 border border-scholarfrik-accent"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="flex-shrink-0">
                              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-secondary flex items-center justify-center text-white font-semibold overflow-hidden">
                                {page.profile_picture_url ? (
                                  <Image
                                    src={page.profile_picture_url}
                                    alt={page.name}
                                    width={40}
                                    height={40}
                                    className="rounded-full object-cover"
                                  />
                                ) : (
                                  <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-1.5 sm:space-x-2">
                                <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                                  {page.name}
                                </p>
                                {page.is_verified && (
                                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 flex-shrink-0" />
                                )}
                              </div>
                              {page.description && (
                                <p className="text-[10px] sm:text-xs text-gray-500 truncate mt-0.5">
                                  {page.description}
                                </p>
                              )}
                              <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                                {page.followers_count} followers
                              </p>
                            </div>
                            {isSelected && (
                              <Check className="h-4 w-4 sm:h-5 sm:w-5 text-scholarfrik-accent flex-shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Posts */}
                {results.posts.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3 px-2 sm:px-3">
                      <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                        Post {formatResultCount(results.posts.length)}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {results.posts.map((post, idx) => {
                        const globalIndex =
                          results.individuals.length +
                          results.pages.length +
                          idx;
                        const isSelected = selectedIndex === globalIndex;
                        return (
                          <div
                            key={post.id}
                            data-index={globalIndex}
                            onClick={() =>
                              handleSelect({ type: "post", data: post })
                            }
                            className={`flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-scholarfrik-accent/10 border border-scholarfrik-accent"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="flex-shrink-0">
                              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                                {post.author.profile_picture_url ? (
                                  <Image
                                    src={post.author.profile_picture_url}
                                    alt={`${post.author.first_name} ${post.author.last_name}`}
                                    width={40}
                                    height={40}
                                    className="rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-xs sm:text-sm">
                                    {post.author.first_name[0]}
                                    {post.author.last_name[0]}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-1.5 sm:space-x-2 mb-1">
                                <p className="text-xs sm:text-sm font-semibold text-gray-900">
                                  {post.author.first_name}{" "}
                                  {post.author.last_name}
                                </p>
                                <p className="text-[10px] sm:text-xs text-gray-500">
                                  @
                                  {post.author.username ||
                                    generateUsername(post.author.first_name)}
                                </p>
                              </div>
                              <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">
                                {post.content}
                              </p>
                            </div>
                            {isSelected && (
                              <Check className="h-4 w-4 sm:h-5 sm:w-5 text-scholarfrik-accent flex-shrink-0 mt-1" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
