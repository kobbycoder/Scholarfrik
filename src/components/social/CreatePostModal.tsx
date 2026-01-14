"use client";

import { useState } from "react";
import { Link as LinkIcon } from "lucide-react";
import BaseModal from "@/components/modal/BaseModal";
import MediaUpload from "./MediaUpload";
import { createPost } from "@/actions/social";
import { PostType, PostVisibility } from "@/types/social";

interface CreatePostModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onPostCreated?: () => void;
}

export default function CreatePostModal({
  isOpen,
  onClose,
  onPostCreated,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<PostType>("text");
  const [visibility, setVisibility] = useState<PostVisibility>("public");
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const maxLength = 5000;
  const remainingChars = maxLength - content.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      alert("Please write something before posting");
      return;
    }

    if (content.length > maxLength) {
      alert(`Post is too long. Maximum ${maxLength} characters allowed.`);
      return;
    }

    setLoading(true);

    const result = await createPost({
      content: content.trim(),
      post_type: postType,
      visibility,
      media_urls: mediaUrls.length > 0 ? mediaUrls : undefined,
    });

    setLoading(false);

    if (result.success) {
      // Reset form
      setContent("");
      setPostType("text");
      setVisibility("public");
      setMediaUrls([]);
      onClose();
      onPostCreated?.();
    } else {
      alert(result.error || "Failed to create post");
    }
  };

  const postTypes: { value: PostType; label: string; emoji: string }[] = [
    { value: "text", label: "General Update", emoji: "💬" },
    { value: "achievement", label: "Achievement", emoji: "🏆" },
    { value: "resource", label: "Resource Share", emoji: "📚" },
    { value: "question", label: "Question", emoji: "❓" },
    { value: "milestone", label: "Milestone", emoji: "🎯" },
    { value: "event", label: "Event", emoji: "📅" },
  ];

  const visibilityOptions: {
    value: PostVisibility;
    label: string;
    icon: string;
    description: string;
  }[] = [
    {
      value: "public",
      label: "Public",
      icon: "🌍",
      description: "Everyone can see",
    },
    {
      value: "connections",
      label: "Followers Only",
      icon: "👥",
      description: "Only your followers",
    },
    { value: "private", label: "Private", icon: "🔒", description: "Only you" },
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Post"
      size="lg"
      showCloseButton={!loading}
      preventClose={loading}
      footer={
        <div className="flex items-center justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium text-sm sm:text-base"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="create-post-form"
            disabled={loading || !content.trim()}
            className={`px-6 py-2.5 rounded-lg bg-scholarfrik-accent text-white font-medium transition-all duration-300 ${
              loading || !content.trim()
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-scholarfrik-accent/90 hover:shadow-lg"
            }`}
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>
      }
    >
      <form id="create-post-form" onSubmit={handleSubmit}>
        <div className="space-y-5">
          {/* Text Area */}
          <div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full min-h-[150px] sm:min-h-[200px] p-3 sm:p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent resize-none outline-none text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 text-sm sm:text-base"
              maxLength={maxLength}
            />
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-2 space-y-1 sm:space-y-0">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Use #hashtags to categorize your post
              </span>
              <span
                className={`text-xs sm:text-sm ${
                  remainingChars < 100
                    ? "text-red-500 dark:text-red-400 font-semibold"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {remainingChars} characters left
              </span>
            </div>
          </div>

          {/* Post Type Selector */}
          <div>
            <label
              htmlFor="post-type-selector"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Post Type
            </label>
            <div
              id="post-type-selector"
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {postTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setPostType(type.value)}
                  className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 px-2 sm:px-4 py-2 sm:py-3 rounded-lg border-2 transition-all duration-200 ${
                    postType === type.value
                      ? "border-scholarfrik-accent bg-scholarfrik-accent/10 dark:bg-scholarfrik-accent/20 text-scholarfrik-accent"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800"
                  }`}
                >
                  <span className="text-lg sm:text-base">{type.emoji}</span>
                  <span className="text-xs sm:text-sm font-medium text-center">
                    {type.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Visibility Selector */}
          <div>
            <label
              htmlFor="visibility-selector"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Who can see this?
            </label>
            <div id="visibility-selector" className="space-y-2">
              {visibilityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setVisibility(option.value)}
                  className={`w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 transition-all duration-200 ${
                    visibility === option.value
                      ? "border-scholarfrik-accent bg-scholarfrik-accent/10 dark:bg-scholarfrik-accent/20"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-800"
                  }`}
                >
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <span className="text-lg sm:text-xl">{option.icon}</span>
                    <div className="text-left">
                      <div className="font-medium text-gray-900 dark:text-gray-200 text-sm sm:text-base">
                        {option.label}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {option.description}
                      </div>
                    </div>
                  </div>
                  {visibility === option.value && (
                    <div className="h-5 w-5 rounded-full bg-scholarfrik-accent flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Media Upload */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Add Media (Images or Videos)
              </label>
              <MediaUpload
                mediaUrls={mediaUrls}
                onChange={setMediaUrls}
                maxFiles={4}
                disabled={loading}
              />
            </div>

            {/* Link Option (Coming Soon) */}
            <div className="pt-2">
              <button
                type="button"
                className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                disabled
              >
                <LinkIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Add Link</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  (Soon)
                </span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </BaseModal>
  );
}
