"use client";

import { useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X, Image as ImageIcon, Link as LinkIcon } from "lucide-react";
import { createPost } from "@/actions/social";
import { PostType, PostVisibility } from "@/types/social";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated?: () => void;
}

export default function CreatePostModal({
  isOpen,
  onClose,
  onPostCreated,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<PostType>("text");
  const [visibility, setVisibility] = useState<PostVisibility>("public");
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
    });

    setLoading(false);

    if (result.success) {
      // Reset form
      setContent("");
      setPostType("text");
      setVisibility("public");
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
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                  <Dialog.Title className="text-xl font-bold text-scholarfrik-primary">
                    Create Post
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="p-6 space-y-4">
                    {/* Text Area */}
                    <div>
                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="What's on your mind?"
                        className="w-full min-h-[200px] p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent resize-none outline-none text-gray-800"
                        maxLength={maxLength}
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-gray-500">
                          Use #hashtags to categorize your post
                        </span>
                        <span
                          className={`text-sm ${
                            remainingChars < 100
                              ? "text-red-500 font-semibold"
                              : "text-gray-500"
                          }`}
                        >
                          {remainingChars} characters left
                        </span>
                      </div>
                    </div>

                    {/* Post Type Selector */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Post Type
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {postTypes.map((type) => (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setPostType(type.value)}
                            className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                              postType === type.value
                                ? "border-scholarfrik-accent bg-scholarfrik-accent/10 text-scholarfrik-accent"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                          >
                            <span>{type.emoji}</span>
                            <span className="text-sm font-medium">
                              {type.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Visibility Selector */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Who can see this?
                      </label>
                      <div className="space-y-2">
                        {visibilityOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setVisibility(option.value)}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                              visibility === option.value
                                ? "border-scholarfrik-accent bg-scholarfrik-accent/10"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-xl">{option.icon}</span>
                              <div className="text-left">
                                <div className="font-medium text-gray-900">
                                  {option.label}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {option.description}
                                </div>
                              </div>
                            </div>
                            {visibility === option.value && (
                              <div className="h-5 w-5 rounded-full bg-scholarfrik-accent flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Media/Link Options (Coming Soon) */}
                    <div className="flex items-center space-x-3 pt-2">
                      <button
                        type="button"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        disabled
                      >
                        <ImageIcon className="h-4 w-4" />
                        <span>Add Image</span>
                        <span className="text-xs text-gray-400">(Soon)</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        disabled
                      >
                        <LinkIcon className="h-4 w-4" />
                        <span>Add Link</span>
                        <span className="text-xs text-gray-400">(Soon)</span>
                      </button>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading || !content.trim()}
                      className={`px-6 py-2 rounded-lg bg-scholarfrik-accent text-white font-medium transition-all duration-300 ${
                        loading || !content.trim()
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:bg-scholarfrik-accent/90 hover:shadow-lg"
                      }`}
                    >
                      {loading ? "Posting..." : "Post"}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
